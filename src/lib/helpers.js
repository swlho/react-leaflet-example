function formatRouteCoordinates(routeParts) {
  return routeParts.map(part =>
    part.coordinates.map(([lon, lat]) => [lat, lon]) // swap to [lat, lon]
  )
}
