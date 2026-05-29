import { useState, useRef, useEffect } from 'react';
import './Map.css';
import { trashLocations } from '../../data/trashLocations';

export function Map() {
  const mapContainer = useRef(null);
  const map = useRef(null);
  const [selectedLocation, setSelectedLocation] = useState(null);
  const [filteredLocations, setFilteredLocations] = useState(trashLocations);
  const [searchTerm, setSearchTerm] = useState('');
  const [distanceFilter, setDistanceFilter] = useState('5 km');
  const [isMapLoaded, setIsMapLoaded] = useState(false);
  const markersRef = useRef([]);

  useEffect(() => {
  if (window.google && window.google.maps) {
    initMap();
    return;
  }

  // ✅ Verifica se o script JÁ existe na página antes de adicionar
  const existing = document.querySelector('script[src*="maps.googleapis.com"]');
  if (existing) {
    existing.addEventListener('load', initMap);
    return;
  }

  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY;
  const script = document.createElement('script');
  script.src = `https://maps.googleapis.com/maps/api/js?key=${apiKey}`;
  script.async = true;
  script.defer = true;
  script.onload = () => initMap();
  script.onerror = () => setMapError('Erro ao carregar o mapa.');
  document.head.appendChild(script);
}, []);

  function initMap() {
    if (!mapContainer.current) return;

    const centerLocation = { lat: -23.5505, lng: -46.6333 }; // São Paulo

    map.current = new window.google.maps.Map(mapContainer.current, {
      zoom: 13,
      center: centerLocation,
      styles: [
        {
          featureType: 'poi',
          elementType: 'labels',
          stylers: [{ visibility: 'off' }],
        },
      ],
    });

    setIsMapLoaded(true);
    addMarkers();
    setSelectedLocation(trashLocations[0]);
  }

  function addMarkers() {
    if (!map.current) return;

    // Limpar marcadores antigos
    markersRef.current.forEach((marker) => marker.setMap(null));
    markersRef.current = [];

    filteredLocations.forEach((location) => {
      const marker = new window.google.maps.Marker({
        position: { lat: location.lat, lng: location.lng },
        map: map.current,
        title: location.name,
        icon: {
          path: window.google.maps.SymbolPath.CIRCLE,
          scale: 10,
          fillColor: '#1d7354',
          fillOpacity: 1,
          strokeColor: '#fff',
          strokeWeight: 2,
        },
      });

      marker.addListener('click', () => {
        setSelectedLocation(location);
        if (map.current) {
          map.current.setCenter(marker.getPosition());
          map.current.setZoom(15);
        }
      });

      markersRef.current.push(marker);
    });
  }

  useEffect(() => {
    if (isMapLoaded && map.current) {
      addMarkers();
    }
  }, [filteredLocations, isMapLoaded]);

  const handleSearch = (value) => {
    setSearchTerm(value);
    const filtered = trashLocations.filter((location) =>
      location.name.toLowerCase().includes(value.toLowerCase()) ||
      location.address.toLowerCase().includes(value.toLowerCase())
    );
    setFilteredLocations(filtered);
  };

  const handleDistanceFilter = (distance) => {
    setDistanceFilter(distance);
  };

  return (
    <div className="map-page">
      <div className="map-sidebar">
        <div className="sidebar-header">
          <h2>Encontre lixeiras próximas</h2>
          <p>Recicle e faça a diferença!</p>
        </div>

        <div className="search-box">
          <input
            type="text"
            placeholder="Buscar endereços ou locais"
            value={searchTerm}
            onChange={(e) => handleSearch(e.target.value)}
            className="search-input"
          />
          <span className="search-icon">🔍</span>
        </div>

        <div className="filters">
          <h3>Filtros</h3>
          <div className="filter-group">
            <label>
              <input type="checkbox" defaultChecked /> Todos
            </label>
            <label>
              <input type="checkbox" /> Coleta de Latas
            </label>
            <label>
              <input type="checkbox" /> Vidro e Plástico
            </label>
            <label>
              <input type="checkbox" /> Metal
            </label>
          </div>

          <div className="distance-filter">
            <p>Distância</p>
            <div className="distance-options">
              {['1 km', '5 km', '10 km', '15 km'].map((dist) => (
                <button
                  key={dist}
                  className={`distance-btn ${distanceFilter === dist ? 'active' : ''}`}
                  onClick={() => handleDistanceFilter(dist)}
                >
                  {dist}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="locations-list">
          <h3>Pontos de Coleta ({filteredLocations.length})</h3>
          <div className="locations-scroll">
            {filteredLocations.map((location) => (
              <div
                key={location.id}
                className={`location-card ${selectedLocation?.id === location.id ? 'active' : ''}`}
                onClick={() => setSelectedLocation(location)}
              >
                <div className="location-header">
                  <img src={`/images/icon_Local.png`} alt="Localização" className="location-icon" />
                  <div className="location-info">
                    <h4>{location.name}</h4>
                    <p className="distance">{location.distance}</p>
                  </div>
                </div>
                <p className="location-address">{location.address}</p>
                <div className="location-details">
                  <span className="material-type">{location.materials}</span>
                  <span className="rating">⭐ {location.rating}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <button className="btn-see-more">Ver mais lixeiras</button>
      </div>

      <div className="map-container">
  <div ref={mapContainer} style={{ width: '100%', height: '100%' }} />
            </div>

      {selectedLocation && (
        <div className="location-detail-panel">
          <button className="close-btn" onClick={() => setSelectedLocation(null)}>✕</button>
          <div className="detail-content">
            <div className="detail-header">
              <img src="/images/Latadelixo.png" alt="Lixeira" className="detail-image" />
            </div>
            <div className="detail-body">
              <h3>{selectedLocation.name}</h3>
              <p className="distance-detail">📍 {selectedLocation.distance} de você</p>
              
              <div className="detail-section">
                <h4>Localização</h4>
                <p>{selectedLocation.address}</p>
                <p className="phone">{selectedLocation.phone}</p>
              </div>

              <div className="detail-section">
                <h4>Materiais Aceitos</h4>
                <div className="materials-list">
                  {selectedLocation.materialsDetail.map((material, idx) => (
                    <span key={idx} className="material-badge">
                      {material}
                    </span>
                  ))}
                </div>
              </div>

              <div className="detail-section">
                <h4>Horário de Funcionamento</h4>
                <p>{selectedLocation.hours}</p>
              </div>

              <div className="detail-stats">
                <div className="stat">
                  <div className="stat-number">{selectedLocation.reviews}</div>
                  <div className="stat-label">Avaliações</div>
                </div>
                <div className="stat">
                  <div className="stat-number">{selectedLocation.collected}</div>
                  <div className="stat-label">Coletado</div>
                </div>
              </div>

              <button className="btn-know-more">Saiba Mais</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
