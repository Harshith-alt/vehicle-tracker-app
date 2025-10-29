function calculateDistanceKm(lat1, lon1, lat2, lon2) {
  const dLat = lat2 - lat1;
  const dLon = lon2 - lon1;
  return Math.sqrt(dLat * dLat + dLon * dLon) * 111.32; // ~km
}

export function calculateSpeedKmH(currentIndex, routeData) {
  if (currentIndex === 0 || routeData.length <= 1) return "0.00";

  const curr = routeData[currentIndex];
  const prev = routeData[currentIndex - 1];
  if (!curr || !prev) return "0.00";

  const dist = calculateDistanceKm(prev.lat, prev.lng, curr.lat, curr.lng);
  const timeMs =
    new Date(curr.timestamp).getTime() - new Date(prev.timestamp).getTime();
  const timeH = timeMs / (1000 * 60 * 60);
  if (timeH <= 0) return "N/A";
  return (dist / timeH).toFixed(2);
}
