// import React, { useEffect, useState, useRef } from 'react';
// import { MapContainer, TileLayer, Polyline, Marker } from 'react-leaflet';
// import L from 'leaflet';
// import 'leaflet/dist/leaflet.css';

// // Initial center of map
// const INITIAL_CENTER = [17.4399, 78.4983];

// // Dummy route data
// const routeData = [
//   { lat: 17.4399, lng: 78.4983 }, // Begumpet
//   { lat: 17.4445, lng: 78.4867 }, // Ameerpet
//   { lat: 17.4316, lng: 78.4139 }, // Banjara Hills
//   { lat: 17.3850, lng: 78.4867 }, // Nampally
//   { lat: 17.3616, lng: 78.4747 }, // Charminar
// ];

// // Vehicle icon (emoji style)
// const vehicleIcon = L.divIcon({
//   className: 'text-2xl',
//   html: '<span class="text-red-600">🚗</span>',
//   iconSize: [24, 24],
// });

// const VehicleMap = () => {
//   const [currentIndex, setCurrentIndex] = useState(0);
//   const [isPlaying, setIsPlaying] = useState(false);
//   const intervalRef = useRef(null);

//   // Handle simulation steps
//   useEffect(() => {
//     if (isPlaying && currentIndex < routeData.length - 1) {
//       intervalRef.current = setInterval(() => {
//         setCurrentIndex((prev) => {
//           if (prev >= routeData.length - 1) {
//             clearInterval(intervalRef.current);
//             return prev;
//           }
//           return prev + 1;
//         });
//       }, 2000);
//     }
//     return () => clearInterval(intervalRef.current);
//   }, [isPlaying, currentIndex]);

//   // Current position
//   const currentPosition = routeData[currentIndex] || routeData[0];

//   // Button handlers
//   const togglePlay = () => setIsPlaying((prev) => !prev);
//   const resetSimulation = () => {
//     clearInterval(intervalRef.current);
//     setIsPlaying(false);
//     setCurrentIndex(0);
//   };

//   // Extract route coordinates
//   const fullRouteCoords = routeData.map((p) => [p.lat, p.lng]);
//   const traveledRoute = routeData.slice(0, currentIndex + 1).map((p) => [p.lat, p.lng]);

//   return (
//     <div className="relative h-screen w-full">
//       {/* Map Container */}
//       <MapContainer
//         center={INITIAL_CENTER}
//         zoom={13}
//         scrollWheelZoom={true}
//         className="h-full w-full z-0"
//       >
//         <TileLayer
//           attribution='&copy; <a href="https://osm.org/copyright">OpenStreetMap</a>'
//           url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
//         />

//         {/* Full route line */}
//         <Polyline
//           pathOptions={{ color: 'gray', weight: 3, opacity: 0.5 }}
//           positions={fullRouteCoords}
//         />

//         {/* Traveled route */}
//         <Polyline
//           pathOptions={{ color: 'red', weight: 5, opacity: 0.8 }}
//           positions={traveledRoute}
//         />

//         {/* Vehicle marker */}
//         <Marker position={[currentPosition.lat, currentPosition.lng]} icon={vehicleIcon} />
//       </MapContainer>

//       {/* ✅ Buttons - ensure they appear above map */}
//       <div
//         className="absolute top-4 left-1/2 -translate-x-1/2 
//         bg-white p-3 rounded-xl shadow-lg flex gap-3 z-[9999]"
//       >
//         <button
//           onClick={togglePlay}
//           className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 transition"
//         >
//           {isPlaying ? 'Pause' : 'Start'}
//         </button>
//         <button
//           onClick={resetSimulation}
//           className="px-4 py-2 bg-gray-500 text-white rounded-md hover:bg-gray-600 transition"
//         >
//           Reset
//         </button>
//       </div>

//       {/* Metadata panel */}
//       <div className="absolute bottom-4 left-4 bg-white p-3 rounded-lg shadow-md text-sm z-[9999]">
//         <p><strong>Latitude:</strong> {currentPosition.lat.toFixed(6)}</p>
//         <p><strong>Longitude:</strong> {currentPosition.lng.toFixed(6)}</p>
//         <p><strong>Point:</strong> {currentIndex + 1} / {routeData.length}</p>
//       </div>
//     </div>
//   );
// };

// export default VehicleMap;


import React, { useEffect, useState, useRef } from 'react';
import { MapContainer, TileLayer, Polyline, Marker } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import './index.css'; // ensure this line exists if using custom CSS

const INITIAL_CENTER = [17.4399, 78.4983];

const routeData = [
  { lat: 17.4399, lng: 78.4983 },
  { lat: 17.4445, lng: 78.4867 },
  { lat: 17.4316, lng: 78.4139 },
  { lat: 17.3850, lng: 78.4867 },
  { lat: 17.3616, lng: 78.4747 },
];

const vehicleIcon = L.divIcon({
  className: 'text-2xl',
  html: '<span class="text-red-600">🚗</span>',
  iconSize: [24, 24],
});

const VehicleMap = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const intervalRef = useRef(null);

  useEffect(() => {
    if (isPlaying && currentIndex < routeData.length - 1) {
      intervalRef.current = setInterval(() => {
        setCurrentIndex((prev) => {
          if (prev >= routeData.length - 1) {
            clearInterval(intervalRef.current);
            return prev;
          }
          return prev + 1;
        });
      }, 2000);
    }
    return () => clearInterval(intervalRef.current);
  }, [isPlaying, currentIndex]);

  const currentPosition = routeData[currentIndex] || routeData[0];

  const togglePlay = () => setIsPlaying((prev) => !prev);
  const resetSimulation = () => {
    clearInterval(intervalRef.current);
    setIsPlaying(false);
    setCurrentIndex(0);
  };

  const fullRouteCoords = routeData.map((p) => [p.lat, p.lng]);
  const traveledRoute = routeData.slice(0, currentIndex + 1).map((p) => [p.lat, p.lng]);

  return (
    <div className="relative h-screen w-full">
      <MapContainer
        center={INITIAL_CENTER}
        zoom={13}
        scrollWheelZoom={true}
        className="h-full w-full z-0"
      >
        <TileLayer
          attribution='&copy; <a href="https://osm.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <Polyline pathOptions={{ color: 'gray', weight: 3, opacity: 0.5 }} positions={fullRouteCoords} />
        <Polyline pathOptions={{ color: 'red', weight: 5, opacity: 0.8 }} positions={traveledRoute} />
        <Marker position={[currentPosition.lat, currentPosition.lng]} icon={vehicleIcon} />
      </MapContainer>

      {/* ✅ Control Buttons */}
      <div className="map-controls">
        <button onClick={togglePlay}>{isPlaying ? 'Pause' : 'Start'}</button>
        <button onClick={resetSimulation}>Reset</button>
      </div>

      {/* ✅ Metadata */}
      <div className="map-metadata">
        <p><strong>Latitude:</strong> {currentPosition.lat.toFixed(6)}</p>
        <p><strong>Longitude:</strong> {currentPosition.lng.toFixed(6)}</p>
        <p><strong>Point:</strong> {currentIndex + 1} / {routeData.length}</p>
      </div>
    </div>
  );
};

export default VehicleMap;
