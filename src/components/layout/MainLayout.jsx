import { Outlet } from 'react-router'
import Sidebar from '../partials/Sidebar'
import Header from '../partials/Header'

function MainLayout() {
  return (
    <div className="flex flex-col lg:flex-row min-h-screen">
        <Sidebar />
        <Header />
        <main className="flex-1 px-6 pt-[112px] pb-8 lg:pt-16 lg:pb-16 lg:px-12 lg:pl-[151px] overflow-y-auto">
          <div className="max-w-4xl mx-auto w-full">
            <Outlet />
          </div>
        </main>
    </div>
  )             
}

export default MainLayout