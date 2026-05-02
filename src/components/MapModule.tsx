'use client'

import { useEffect, useState } from 'react'
import { MapContainer, TileLayer, Polygon, Popup, useMap } from 'react-leaflet'
import 'leaflet/dist/leaflet.css'

interface Parcel {
  id: string
  survey_number: string
  owner_name: string
  area_acres: number
  coordinates: [number, number][]
  crop_name: string
  demand_status: 'RED' | 'YELLOW' | 'GREEN' // RED: Prod > Demand, YELLOW: Prod ≈ Demand, GREEN: Prod < Demand
}

// Sample Data for Map (Would normally come from API)
const mockParcels: Parcel[] = [
  {
    id: '1',
    survey_number: 'SURV-101',
    owner_name: 'Raju Farmer',
    area_acres: 5.5,
    crop_name: 'Rice',
    demand_status: 'GREEN', // High demand, low prod -> Good to grow!
    coordinates: [
      [17.4300, 78.4300],
      [17.4320, 78.4300],
      [17.4320, 78.4320],
      [17.4300, 78.4320]
    ]
  },
  {
    id: '2',
    survey_number: 'SURV-102',
    owner_name: 'Raju Farmer',
    area_acres: 10.0,
    crop_name: 'Tomato',
    demand_status: 'RED', // Low demand, high prod -> Warning! Overproduction!
    coordinates: [
      [17.4500, 78.4500],
      [17.4550, 78.4500],
      [17.4550, 78.4550],
      [17.4500, 78.4550]
    ]
  }
]

export default function MapModule() {
  const [parcels, setParcels] = useState<Parcel[]>([])

  useEffect(() => {
    // In a real app, we would fetch from /api/parcels here
    // For demo, we use mockParcels
    setParcels(mockParcels)
  }, [])

  const getColor = (status: string) => {
    switch (status) {
      case 'RED': return '#ef4444'
      case 'YELLOW': return '#f59e0b'
      case 'GREEN': return '#10b981'
      default: return '#3b82f6'
    }
  }

  return (
    <div style={{ height: '100%', width: '100%', borderRadius: '12px', overflow: 'hidden' }}>
      <MapContainer 
        center={[17.4400, 78.4400]} 
        zoom={12} 
        style={{ height: '100%', width: '100%' }}
        scrollWheelZoom={true}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
          url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png"
        />
        {/* For Satellite view, one could use Esri.WorldImagery, but keeping it map-like for clean UI */}
        
        {parcels.map((parcel) => (
          <Polygon 
            key={parcel.id}
            positions={parcel.coordinates}
            pathOptions={{ 
              fillColor: getColor(parcel.demand_status),
              fillOpacity: 0.6,
              color: getColor(parcel.demand_status),
              weight: 2
            }}
          >
            <Popup>
              <div>
                <h3 style={{ fontWeight: 'bold', marginBottom: '4px' }}>{parcel.survey_number}</h3>
                <p><strong>Owner:</strong> {parcel.owner_name}</p>
                <p><strong>Crop:</strong> {parcel.crop_name}</p>
                <p><strong>Area:</strong> {parcel.area_acres} Acres</p>
                <div style={{ 
                  marginTop: '8px', 
                  padding: '4px 8px', 
                  backgroundColor: getColor(parcel.demand_status),
                  color: 'white',
                  borderRadius: '4px',
                  display: 'inline-block',
                  fontSize: '12px',
                  fontWeight: 'bold'
                }}>
                  {parcel.demand_status === 'GREEN' && 'HIGH DEMAND (Favorable)'}
                  {parcel.demand_status === 'YELLOW' && 'STABLE DEMAND'}
                  {parcel.demand_status === 'RED' && 'LOW DEMAND (Overproduction)'}
                </div>
              </div>
            </Popup>
          </Polygon>
        ))}
      </MapContainer>
    </div>
  )
}
