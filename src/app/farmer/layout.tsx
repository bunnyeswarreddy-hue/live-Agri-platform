import DashboardLayout from '@/components/DashboardLayout'

export default function FarmerLayout({ children }: { children: React.ReactNode }) {
  return <DashboardLayout role="farmer">{children}</DashboardLayout>
}
