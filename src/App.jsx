import React, { useState, useEffect } from 'react';
import { GoogleMap, useJsApiLoader, Marker, InfoWindow } from '@react-google-maps/api';
import RestaurantList from './components/RestaurantList';
import './App.css';

const mapContainerStyle = {
  width: '100%',
  height: '400px'
};

const App = () => {
  const [userLocation, setUserLocation] = useState(null);
  const [selectedRestaurant, setSelectedRestaurant] = useState(null);
  const [loading, setLoading] = useState(true);

  const { isLoaded } = useJsApiLoader({
    googleMapsApiKey: process.env.REACT_APP_GOOGLE_MAPS_API_KEY
  });

  // Datos de restaurantes celíacos
  const restaurants = [
    {
      id: 1,
      nombre: 'La Casa Sin Gluten',
      latitude: -34.6037,
      longitude: -58.3816,
      direccion: 'Calle 1 #123, Buenos Aires',
      rating: 4.5,
      reviews: 120,
      horario: '12:00 - 23:00',
      telefono: '011-1234-5678'
    },
    {
      id: 2,
      nombre: 'Glutenfree Kitchen',
      latitude: -34.6080,
      longitude: -58.3888,
      direccion: 'Calle 2 #456, Buenos Aires',
      rating: 4.8,
      reviews: 95,
      horario: '11:30 - 22:30',
      telefono: '011-8765-4321'
    },
    {
      id: 3,
      nombre: 'El Trigo Limpio',
      latitude: -34.5973,
      longitude: -58.3757,
      direccion: 'Calle 3 #789, Buenos Aires',
      rating: 4.3,
      reviews: 87,
      horario: '13:00 - 23:30',
      telefono: '011-5555-6666'
    },
    {
      id: 4,
      nombre: 'Sin TACC Restaurante',
      latitude: -34.6125,
      longitude: -58.3885,
      direccion: 'Calle 4 #321, Buenos Aires',
      rating: 4.7,
      reviews: 110,
      horario: '12:30 - 23:00',
      telefono: '011-7777-8888'
    }
  ];

  // Obtener ubicación del usuario
  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setUserLocation({
            lat: position.coords.latitude,
            lng: position.coords.longitude
          });
          setLoading(false);
        },
        () => {
          // Si no obtiene ubicación, usar Buenos Aires por defecto
          setUserLocation({
            lat: -34.6037,
            lng: -58.3816
          });
          setLoading(false);
        }
      );
    }
  }, []);

  if (!isLoaded || loading) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
        <p>Cargando aplicación...</p>
      </div>
    );
  }

  return (
    <div className="app">
      <header className="header">
        <h1>🍽️ Restaurantes para Celíacos</h1>
        <p>Encuentra restaurantes aptos para celíacos cerca de ti</p>
      </header>

      <main className="main-content">
        <section className="map-section">
          <h2>Mapa Interactivo</h2>
          <GoogleMap
            mapContainerStyle={mapContainerStyle}
            center={userLocation}
            zoom={14}
          >
            {/* Marcador de ubicación del usuario */}
            <Marker
              position={userLocation}
              title="Tu ubicación"
              icon="http://maps.google.com/mapfiles/ms/icons/blue-dot.png"
            />

            {/* Marcadores de restaurantes */}
            {restaurants.map((restaurant) => (
              <Marker
                key={restaurant.id}
                position={{
                  lat: restaurant.latitude,
                  lng: restaurant.longitude
                }}
                title={restaurant.nombre}
                onClick={() => setSelectedRestaurant(restaurant)}
                icon="http://maps.google.com/mapfiles/ms/icons/red-dot.png"
              />
            ))}

            {/* InfoWindow del restaurante seleccionado */}
            {selectedRestaurant && (
              <InfoWindow
                position={{
                  lat: selectedRestaurant.latitude,
                  lng: selectedRestaurant.longitude
                }}
                onCloseClick={() => setSelectedRestaurant(null)}
              >
                <div className="info-window">
                  <h3>{selectedRestaurant.nombre}</h3>
                  <p>⭐ {selectedRestaurant.rating}</p>
                  <p>📍 {selectedRestaurant.direccion}</p>
                  <p>⏰ {selectedRestaurant.horario}</p>
                </div>
              </InfoWindow>
            )}
          </GoogleMap>
        </section>

        <section className="restaurants-section">
          <h2>Restaurantes Disponibles</h2>
          <RestaurantList
            restaurants={restaurants}
            onSelectRestaurant={setSelectedRestaurant}
            userLocation={userLocation}
          />
        </section>
      </main>
    </div>
  );
};

export default App;
