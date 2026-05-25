import React from 'react';
import '../styles/RestaurantCard.css';

const RestaurantCard = ({ restaurant, onSelect }) => {
  const openInMaps = () => {
    const mapsUrl = `https://www.google.com/maps/search/${encodeURIComponent(restaurant.nombre)}/@${restaurant.latitude},${restaurant.longitude},15z`;
    window.open(mapsUrl, '_blank');
  };

  return (
    <div className="restaurant-card">
      <div className="card-header">
        <h3>{restaurant.nombre}</h3>
        <span className="rating">⭐ {restaurant.rating}</span>
      </div>

      <div className="card-info">
        <p className="address">
          📍 {restaurant.direccion}
        </p>
        <p className="reviews">
          ({restaurant.reviews} reseñas)
        </p>
        <p className="hours">
          🕐 {restaurant.horario}
        </p>
        <p className="phone">
          📞 {restaurant.telefono}
        </p>
        <p className="distance">
          📏 A {restaurant.distance} km de ti
        </p>
      </div>

      <div className="card-actions">
        <button className="btn-map" onClick={openInMaps}>
          Ver en Google Maps
        </button>
        <button className="btn-info" onClick={onSelect}>
          Ver en Mapa
        </button>
      </div>
    </div>
  );
};

export default RestaurantCard;
