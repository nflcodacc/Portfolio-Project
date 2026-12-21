import './index.scss'
import Sidebar from '../Sidebar'
import { Outlet } from 'react-router-dom'

const Layout = () => {
  return (
    <div className='layout'>
      <Sidebar />
      <Outlet />
    </div>
  )
}

export default Layout
