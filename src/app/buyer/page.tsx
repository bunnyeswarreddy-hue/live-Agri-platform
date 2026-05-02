import { StatCard } from '@/components/DashboardCards'
import { ShoppingCart, PackageSearch, Clock, CheckCircle } from 'lucide-react'

export default function BuyerDashboard() {
  const availableCrops = [
    { id: 1, crop: 'Rice', district: 'District A', availableDate: '2024-06-01', quantity: 12000 },
    { id: 2, crop: 'Tomato', district: 'District B', availableDate: '2024-07-15', quantity: 25000 },
  ]

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      <div>
        <h2 className="header-title">Marketplace</h2>
        <p className="subtitle">Discover available crops and submit purchase requests.</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.5rem' }}>
        <StatCard title="Active Requests" value="1" icon={ShoppingCart} />
        <StatCard title="Available Crops" value="12" icon={PackageSearch} />
        <StatCard title="Pending Approvals" value="1" icon={Clock} trend="Waiting for Farmer" trendUp={false} />
        <StatCard title="Completed Orders" value="0" icon={CheckCircle} />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '1.5rem' }}>
        <div className="card">
          <h3 style={{ marginBottom: '1.5rem', fontSize: '1.25rem', fontWeight: 600 }}>Available Production</h3>
          
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
              <thead>
                <tr style={{ borderBottom: '1px solid #e2e8f0', color: 'var(--text-secondary)' }}>
                  <th style={{ padding: '1rem 0' }}>Crop</th>
                  <th style={{ padding: '1rem 0' }}>District</th>
                  <th style={{ padding: '1rem 0' }}>Est. Yield (kg)</th>
                  <th style={{ padding: '1rem 0' }}>Harvest Date</th>
                  <th style={{ padding: '1rem 0' }}>Action</th>
                </tr>
              </thead>
              <tbody>
                {availableCrops.map((item) => (
                  <tr key={item.id} style={{ borderBottom: '1px solid #f1f5f9' }}>
                    <td style={{ padding: '1rem 0', fontWeight: 500 }}>{item.crop}</td>
                    <td style={{ padding: '1rem 0' }}>{item.district}</td>
                    <td style={{ padding: '1rem 0' }}>{item.quantity.toLocaleString()}</td>
                    <td style={{ padding: '1rem 0' }}>{item.availableDate}</td>
                    <td style={{ padding: '1rem 0' }}>
                      <button className="btn btn-outline" style={{ padding: '0.25rem 0.75rem', fontSize: '0.875rem' }}>
                        Request
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="card">
          <h3 style={{ marginBottom: '1rem', fontSize: '1.25rem', fontWeight: 600 }}>Submit Custom Request</h3>
          <form style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div className="input-group">
              <label className="input-label">Crop Type</label>
              <select className="input-field">
                <option>Rice</option>
                <option>Wheat</option>
                <option>Tomato</option>
              </select>
            </div>
            <div className="input-group">
              <label className="input-label">Target District</label>
              <select className="input-field">
                <option>District A</option>
                <option>District B</option>
              </select>
            </div>
            <div className="input-group">
              <label className="input-label">Required Quantity (kg)</label>
              <input type="number" className="input-field" placeholder="e.g. 5000" />
            </div>
            <button type="button" className="btn btn-primary" style={{ marginTop: '0.5rem' }}>Submit Request</button>
          </form>
        </div>
      </div>
    </div>
  )
}
