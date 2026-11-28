import { Link } from 'react-router-dom'
import LogoS from '../../assets/images/logo-N.png'
import LogoSubtitle from '../../assets/images/logo_sub.png'
import './index.scss'

const Sidebar = () => (
    <div className='nav-bar'>
        <Link className='logo' to='/'>
        <img src={LogoS} alt="Logo" />
        <img src={LogoSubtitle} alt="Logo2" />
        </Link>
    </div>
)

export default Sidebar