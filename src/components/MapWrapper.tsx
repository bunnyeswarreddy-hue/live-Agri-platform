'use client'

import dynamic from 'next/dynamic'

// Dynamically import the MapModule to disable SSR
const MapWrapper = dynamic(() => import('./MapModule'), {
  ssr: false,
  loading: () => (
    <div style={{ height: '100%', width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#f1f5f9', borderRadius: '12px' }}>
      <p style={{ color: '#64748b' }}>Loading Map Engine...</p>
    </div>
  )
})

export default MapWrapper
