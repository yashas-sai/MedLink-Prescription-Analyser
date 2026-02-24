// Haversine formula for distance calculation
export function calculateDistance(lat1, lon1, lat2, lon2) {
  const R = 6371; // Earth's radius in km
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  
  const a = 
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) *
    Math.sin(dLon / 2) * Math.sin(dLon / 2);
  
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  const distance = R * c;
  
  return parseFloat(distance.toFixed(2));
}

function toRad(degrees) {
  return degrees * (Math.PI / 180);
}

export function sortPharmaciesByDistance(pharmacies, userLat, userLng) {
  return pharmacies
    .map(pharmacy => ({
      ...pharmacy,
      distance: calculateDistance(
        userLat,
        userLng,
        pharmacy.latitude,
        pharmacy.longitude
      )
    }))
    .sort((a, b) => a.distance - b.distance);
}