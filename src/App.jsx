import { useState, useMemo, useEffect } from 'react'
import { GoogleMap, LoadScript, Marker, InfoWindow } from '@react-google-maps/api'
import { ramenShops, tokyoWards } from './data/ramenShops'
import './App.css'

const libraries = ['places']
const mapContainerStyle = {
  width: '100%',
  height: '100vh'
}

const center = {
  lat: 35.6762,
  lng: 139.6503
}

function App() {
  const [selectedWard, setSelectedWard] = useState('all')
  const [selectedShop, setSelectedShop] = useState(null)
  const [map, setMap] = useState(null)
  const [mapCenter, setMapCenter] = useState(center)
  const [mapZoom, setMapZoom] = useState(12)
  const [loadError, setLoadError] = useState(null)

  // 선택된 구에 따라 라멘집 필터링
  const filteredShops = useMemo(() => {
    if (selectedWard === 'all') {
      return ramenShops
    }
    return ramenShops.filter(shop => shop.ward === selectedWard)
  }, [selectedWard])

  // 구 선택 시 지도 중심점 조정
  useEffect(() => {
    if (selectedWard === 'all' || filteredShops.length === 0) {
      if (map) {
        map.panTo(center)
        map.setZoom(12)
      }
      setMapCenter(center)
      setMapZoom(12)
    } else {
      // 선택된 구의 라멘집들의 평균 좌표 계산
      const avgLat = filteredShops.reduce((sum, shop) => sum + shop.lat, 0) / filteredShops.length
      const avgLng = filteredShops.reduce((sum, shop) => sum + shop.lng, 0) / filteredShops.length
      const newCenter = { lat: avgLat, lng: avgLng }
      if (map) {
        map.panTo(newCenter)
        map.setZoom(14)
      }
      setMapCenter(newCenter)
      setMapZoom(14)
    }
  }, [selectedWard, filteredShops, map])

  const handleMarkerClick = (shop) => {
    setSelectedShop(shop)
    // 지도를 해당 위치로 부드럽게 이동
    if (map) {
      map.panTo({ lat: shop.lat, lng: shop.lng })
      map.setZoom(15)
    }
  }

  const handleShopItemClick = (shop) => {
    setSelectedShop(shop)
    // 지도를 해당 위치로 부드럽게 이동
    if (map) {
      map.panTo({ lat: shop.lat, lng: shop.lng })
      map.setZoom(15)
    }
  }

  const handleInfoWindowClose = () => {
    setSelectedShop(null)
  }

  // Google Maps API 키는 환경변수로 관리
  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY || 'YOUR_API_KEY_HERE'

  const handleLoadError = (error) => {
    console.error('Google Maps 로드 에러:', error)
    setLoadError('Google Maps를 불러올 수 없습니다. API 키를 확인해주세요.')
  }

  return (
    <div className="app">
      <div className="sidebar">
        <h1>🍜 도쿄 라멘집 가이드</h1>
        <div className="filter-section">
          <label htmlFor="ward-select">구 선택:</label>
          <select
            id="ward-select"
            value={selectedWard}
            onChange={(e) => {
              setSelectedWard(e.target.value)
              setSelectedShop(null)
            }}
            className="ward-select"
          >
            <option value="all">전체</option>
            {tokyoWards.map(ward => (
              <option key={ward.name} value={ward.name}>
                {ward.nameKo} ({ward.name})
              </option>
            ))}
          </select>
        </div>
        <div className="shop-list">
          <h2>라멘집 목록 ({filteredShops.length}개)</h2>
          <div className="shop-items">
            {filteredShops.map(shop => (
              <div
                key={shop.id}
                className={`shop-item ${selectedShop?.id === shop.id ? 'active' : ''}`}
                onClick={() => handleShopItemClick(shop)}
              >
                <h3>{shop.name}</h3>
                <p className="shop-ward">{shop.ward}</p>
                <p className="shop-description">{shop.description}</p>
                <div className="shop-info">
                  <span className="rating">⭐ {shop.rating}</span>
                  <span className="price">{shop.priceRange}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="map-container">
        {loadError ? (
          <div className="map-error">
            <h2>⚠️ 지도를 불러올 수 없습니다</h2>
            <p>{loadError}</p>
            <p className="error-instruction">
              Google Maps API 키를 설정하려면:<br />
              1. 프로젝트 루트에 <code>.env</code> 파일 생성<br />
              2. <code>VITE_GOOGLE_MAPS_API_KEY=your_api_key</code> 추가<br />
              3. 페이지 새로고침
            </p>
            <div className="shop-locations">
              <h3>라멘집 위치 정보</h3>
              {filteredShops.map(shop => (
                <div key={shop.id} className="location-item">
                  <strong>{shop.name}</strong> - {shop.address}
                </div>
              ))}
            </div>
          </div>
        ) : (
          <LoadScript 
            googleMapsApiKey={apiKey} 
            libraries={libraries}
            onLoad={() => setLoadError(null)}
            onError={handleLoadError}
          >
            <GoogleMap
              mapContainerStyle={mapContainerStyle}
              center={mapCenter}
              zoom={mapZoom}
              onLoad={setMap}
              onError={handleLoadError}
              options={{
                disableDefaultUI: false,
                zoomControl: true,
                streetViewControl: false,
                mapTypeControl: false,
                fullscreenControl: true,
              }}
            >
              {filteredShops.map(shop => (
                <Marker
                  key={shop.id}
                  position={{ lat: shop.lat, lng: shop.lng }}
                  onClick={() => handleMarkerClick(shop)}
                  animation={window.google?.maps?.Animation?.DROP}
                />
              ))}
              {selectedShop && (
                <InfoWindow
                  position={{ lat: selectedShop.lat, lng: selectedShop.lng }}
                  onCloseClick={handleInfoWindowClose}
                >
                  <div className="info-window">
                    <h3>{selectedShop.name}</h3>
                    <p className="info-ward">{selectedShop.ward}</p>
                    <p className="info-address">{selectedShop.address}</p>
                    <p className="info-description">{selectedShop.description}</p>
                    <div className="info-rating">
                      <span>⭐ {selectedShop.rating}</span>
                      <span>{selectedShop.priceRange}</span>
                    </div>
                  </div>
                </InfoWindow>
              )}
            </GoogleMap>
          </LoadScript>
        )}
      </div>
    </div>
  )
}

export default App

