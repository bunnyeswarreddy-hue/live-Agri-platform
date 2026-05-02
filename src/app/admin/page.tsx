import { StatCard } from '@/components/DashboardCards'
import { BarChart3, Users, Sprout, AlertTriangle } from 'lucide-react'
import MapWrapper from '@/components/MapWrapper'

export default function AdminDashboard() {
  const analyticsData = [
    { district: 'District A', crop: 'Rice', production: 12000, demand: 15000, status: 'GREEN' },
    { district: 'District B', crop: 'Tomato', production: 25000, demand: 10000, status: 'RED' },
  ]

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h2 className="header-title">Platform Analytics</h2>
          <p className="subtitle">Monitor state-wide production vs demand.</p>
        </div>
        <button className="btn btn-outline">Export Data</button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.5rem' }}>
        <StatCard title="Total Users" value="1,245" icon={Users} trend="+12 this week" trendUp={true} />
        <StatCard title="Active Crops" value="18" icon={Sprout} />
        <StatCard title="Overproduction Alerts" value="1" icon={AlertTriangle} trend="Tomato in District B" trendUp={false} />
        <StatCard title="Total Volume (kg)" value="37,000" icon={BarChart3} />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
        <div className="card" style={{ height: '500px', display: 'flex', flexDirection: 'column' }}>
          <h3 style={{ marginBottom: '1rem', fontSize: '1.25rem', fontWeight: 600 }}>State-Wide GIS Overview</h3>
          <div style={{ flexGrow: 1, position: 'relative' }}>
            <MapWrapper />
          </div>
        </div>

        <div className="card">
          <h3 style={{ marginBottom: '1.5rem', fontSize: '1.25rem', fontWeight: 600 }}>Demand vs Production Analysis</h3>
          
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
              <thead>
                <tr style={{ borderBottom: '1px solid #e2e8f0', color: 'var(--text-secondary)' }}>
                  <th style={{ padding: '1rem 0' }}>District</th>
                  <th style={{ padding: '1rem 0' }}>Crop</th>
                  <th style={{ padding: '1rem 0' }}>Prod. (kg)</th>
                  <th style={{ padding: '1rem 0' }}>Demand (kg)</th>
                  <th style={{ padding: '1rem 0' }}>Status</th>
                </tr>
              </thead>
              <tbody>
                {analyticsData.map((row, idx) => (
                  <tr key={idx} style={{ borderBottom: '1px solid #f1f5f9' }}>
                    <td style={{ padding: '1rem 0', fontWeight: 500 }}>{row.district}</td>
                    <td style={{ padding: '1rem 0' }}>{row.crop}</td>
                    <td style={{ padding: '1rem 0' }}>{row.production.toLocaleString()}</td>
                    <td style={{ padding: '1rem 0' }}>{row.demand.toLocaleString()}</td>
                    <td style={{ padding: '1rem 0' }}>
                      <span style={{
                        padding: '4px 8px',
                        borderRadius: '4px',
                        fontSize: '0.75rem',
                        fontWeight: 'bold',
                        color: 'white',
                        backgroundColor: row.status === 'GREEN' ? 'var(--success)' : 'var(--danger)'
                      }}>
                        {row.status === 'GREEN' ? 'DEFICIT' : 'SURPLUS'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div style={{ marginTop: '2rem' }}>
            <h4 style={{ fontSize: '1rem', fontWeight: 600, marginBottom: '1rem' }}>Manage Master Data</h4>
            <div style={{ display: 'flex', gap: '1rem' }}>
              <button className="btn btn-primary">Add Category</button>
              <button className="btn btn-outline">Add Crop Type</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
