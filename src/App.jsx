import { MapContainer, TileLayer, Polyline, Marker, Popup } from "react-leaflet"
// TransportAPI example
import transportApi_response from "./transport_response.json"
// Normalised example
import normalised_response from "./normalised_response.json"

// COMMENT OUT / UNCOMMENT WHICHEVER APP COMPONENT AS NECESSARY

//TransportAPI - multimodal
function App() {
  const route = transportApi_response.routes[0]
  const routeParts = route.route_parts


  const polylines = routeParts.map(part =>
    part.coordinates.map(([lon, lat]) => [lat, lon])
  )

  const colors = {
    "foot" : "green",
    "bus" : "red",
    "train" : "blue",
    "tram" : "yellow",
    "boat" : "black",
  }

  return (
    <div id="map">
      <MapContainer
        center={[53.00843, -2.2451]} // start point
        zoom={13}
        scrollWheelZoom={true}
        style={{ height: "100%", width: "100%" }}
      >
        <TileLayer
          attribution='&copy; OpenStreetMap contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {/* Draw each leg of the journey */}
        {polylines.map((coords, i) => (
          <Polyline 
            key={i} 
            positions={coords} 
            color={colors[routeParts[i].mode] || "gray"} 
            weight={4}
            opacity={0.8}
          />
        ))}

        {/* Start and End markers */}
        <Marker position={[routeParts[0].coordinates[0][1], routeParts[0].coordinates[0][0]]}>
          <Popup>{routeParts[0].from_point_name}</Popup>
        </Marker>
        <Marker position={[routeParts.at(-1).coordinates.at(-1)[1], routeParts.at(-1).coordinates.at(-1)[0]]}>
          <Popup>{routeParts.at(-1).to_point_name}</Popup>
        </Marker>
      </MapContainer>
    </div>
  )
}


//Normalised - cycling only
// function App() {
//   const route = normalised_response.routes[0]
//   const routeParts = route.route_parts

//   // Extract coordinates from the single route part (since this is a cycling route)
//   const coordinates = routeParts[0].coordinates
  
//   // Convert coordinates from [lon, lat] to [lat, lon] for Leaflet
//   const polylineCoords = coordinates.map(([lon, lat]) => [lat, lon])

//   // Get start and end points
//   const startPoint = coordinates[0]
//   const endPoint = coordinates[coordinates.length - 1]

//   return (
//     <div id="map">
//       <MapContainer
//         center={[51.5084, -0.1281]} // London center point (near start)
//         zoom={14}
//         scrollWheelZoom={true}
//         style={{ height: "100%", width: "100%" }}
//       >
//         <TileLayer
//           attribution='&copy; OpenStreetMap contributors'
//           url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
//         />

//         {/* Draw the cycling route */}
//         <Polyline 
//           positions={polylineCoords} 
//           color="blue" 
//           weight={4}
//           opacity={0.8}
//         />

//         {/* Start marker */}
//         <Marker position={[startPoint[1], startPoint[0]]}>
//           <Popup>
//             <div>
//               <strong>{routeParts[0].from_point_name}</strong>
//               <br />
//               Start: {route.departure_time}
//               <br />
//               Mode: {routeParts[0].mode}
//             </div>
//           </Popup>
//         </Marker>

//         {/* End marker */}
//         <Marker position={[endPoint[1], endPoint[0]]}>
//           <Popup>
//             <div>
//               <strong>{routeParts[0].to_point_name}</strong>
//               <br />
//               Arrival: {route.arrival_time}
//               <br />
//               Duration: {route.duration}
//               <br />
//               Distance: {route.total_distance}m
//             </div>
//           </Popup>
//         </Marker>

//         {/* Optional: Add markers for major waypoints/turns */}
//         {routeParts[0].steps
//           .filter(step => step.road_name && step.distance.value > 50) // Only show major roads/longer segments
//           .map((step, index) => {
//             // Find the coordinate index for this step (simplified approach)
//             const stepIndex = Math.floor((index + 1) * coordinates.length / routeParts[0].steps.length)
//             const coord = coordinates[stepIndex]
            
//             return coord ? (
//               <Marker 
//                 key={index} 
//                 position={[coord[1], coord[0]]}
//                 opacity={0.6}
//               >
//                 <Popup>
//                   <div>
//                     <strong>{step.road_name}</strong>
//                     <br />
//                     {step.instruction.text}
//                     <br />
//                     Distance: {step.distance.value}m
//                   </div>
//                 </Popup>
//               </Marker>
//             ) : null
//           })
//         }
//       </MapContainer>
//     </div>
//   )
// }

export default App

