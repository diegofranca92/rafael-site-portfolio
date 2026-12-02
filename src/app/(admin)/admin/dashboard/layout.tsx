import AdminSidebar from '../components/AdminSidebar'

export default function DashboardLayout({
  children
}: {
  children: React.ReactNode
}) {
  return (
    <div className='min-h-dvh w-full bg-gray-100'>
      <AdminSidebar />

      <main className='min-h-dvh w-full min-w-0 pt-16 xl:pl-72 xl:pt-0'>
        {children}
      </main>
    </div>
  )
}
