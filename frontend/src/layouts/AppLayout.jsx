import { Outlet } from 'react-router-dom'

const AppLayout = () => {
  return (
    <div className="min-h-screen px-4 py-6 sm:px-6 lg:px-10">
      <Outlet />
    </div>
  )
}

export default AppLayout
