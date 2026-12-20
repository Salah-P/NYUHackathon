/**
 * Google Maps Configuration
 * 
 * To set up Google Maps:
 * 1. Create a .env.local file in your project root
 * 2. Add: NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=your_actual_api_key
 * 3. Enable these APIs in Google Cloud Console:
 *    - Maps JavaScript API
 *    - Places API (for search functionality)
 *    - Geocoding API (for address conversion)
 */

export const GOOGLE_MAPS_CONFIG = {
  apiKey: process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY,
  defaultCenter: {
    lat: 23.5880, // Muscat, Oman
    lng: 58.3829
  },
  defaultZoom: 10,
  omanBounds: {
    north: 26.4,
    south: 16.6,
    east: 59.9,
    west: 52.0
  }
}

export const isGoogleMapsEnabled = () => {
  return !!GOOGLE_MAPS_CONFIG.apiKey && GOOGLE_MAPS_CONFIG.apiKey !== 'your_google_maps_api_key_here'
}
