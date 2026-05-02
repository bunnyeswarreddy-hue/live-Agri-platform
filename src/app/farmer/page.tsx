import { StatCard } from '@/components/DashboardCards'
import { Tractor, Map as MapIcon, Calendar, Sprout } from 'lucide-react'
import MapWrapper from '@/components/MapWrapper'

export default function FarmerDashboard() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      <div>
        <h2 className="header-title">Overview</h2>
        <p className="subtitle">Manage your parcels and track production.</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.5rem' }}>
        <StatCard title="Total Parcels" value="3" icon={MapIcon} />
        <StatCard title="Active Crops" value="2" icon={Sprout} />
        <StatCard title="Total Area (Acres)" value="15.5" icon={Tractor} />
        <StatCard title="Upcoming Harvests" value="1" icon={Calendar} trend="Next in 30 days" trendUp={true} />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
        <div className="card" style={{ gridColumn: 'span 2', height: '400px', display: 'flex', flexDirection: 'column' }}>
          <h3 style={{ marginBottom: '1rem', fontSize: '1.25rem', fontWeight: 600 }}>Your Parcels & Demand Logic</h3>
          <div style={{ flexGrow: 1, position: 'relative' }}>
            <MapWrapper />
          </div>
        </div>

        <div className="card">
          <h3 style={{ marginBottom: '1rem', fontSize: '1.25rem', fontWeight: 600 }}>Register New Parcel</h3>
          <form style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div className="input-group">
              <label className="input-label">Survey Number</label>
              <input type="text" className="input-field" placeholder="e.g. SURV-103" />
            </div>
            <div className="input-group">
              <label className="input-label">Area (Acres)</label>
              <input type="number" className="input-field" placeholder="e.g. 5.0" />
            </div>
            <div className="input-group">
              <label className="input-label">Polygon Coordinates (JSON array)</label>
              <textarea className="input-field" rows={3} placeholder="[[lat, lng], ...]"></textarea>
            </div>
            <button type="button" className="btn btn-primary" style={{ marginTop: '0.5rem' }}>Save Parcel</button>
          </form>
        </div>

        <div className="card">
          <h3 style={{ marginBottom: '1rem', fontSize: '1.25rem', fontWeight: 600 }}>Update Production</h3>
          <form style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div className="input-group">
              <label className="input-label">Select Parcel</label>
              <select className="input-field">
                <option>SURV-101 (5.5 Acres)</option>
                <option>SURV-102 (10.0 Acres)</option>
              </select>
            </div>
            <div className="input-group">
              <label className="input-label">Crop Name</label>
              <input type="text" className="input-field" placeholder="e.g. Rice" />
            </div>
            <div className="input-group">
              <label className="input-label">Expected Harvest Date</label>
              <input type="date" className="input-field" />
            </div>
            <button type="button" className="btn btn-primary" style={{ marginTop: '0.5rem' }}>Update Production</button>
          </form>
        </div>
      </div>
    </div>
  )
}
