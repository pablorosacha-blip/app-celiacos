import React from 'react';
import RestaurantCard from './RestaurantCard';
import '../styles/RestaurantList.css';

const RestaurantList = ({ restaurants, onSelectRestaurant, userLocation }) => {
  const calculateDistance = (lat1, lng1, lat2, lng2) => {
    const R = 6371; // Radio de la Tierra en km
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLng = (lng2 - lng1) * Math.PI / 180;
    const a = 
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
      Math.sin(dLng / 2) * Math.sin(dLng / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return (R * c).toFixed(1);
  };

  const restaurantsWithDistance = restaurants.map(restaurant => ({
    ...restaurant,
    distance: calculateDistance(
      userLocation.lat,
      userLocation.lng,
      restaurant.latitude,
      restaurant.longitude
    )
  })).sort((a, b) => parseFloat(a.distance) - parseFloat(b.distance));

  return (
    <div className="restaurant-list">
      {restaurantsWithDistance.map(restaurant => (
        <RestaurantCard
          key={restaurant.id}
          restaurant={restaurant}
          onSelect={() => onSelectRestaurant(restaurant)}
        />
      ))}
    </div>
  );
};

export default RestaurantList;
