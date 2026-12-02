import { Link, NavLink } from 'react-router-dom'
import { useState } from 'react'
import LogoS from '../../assets/images/logo-s.png'
import LogoSubtitle from '../../assets/images/logo_sub.png'
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import {faHome, 
        faUser,
        faEnvelope
        } from "@fortawesome/free-solid-svg-icons"
import './index.scss'

const Sidebar = () => {
    const [showNav, setShowNav] = useState(false);

    return (
    <div className='nav-bar'>
        <Link className='logo' to='/'>
        <img src={LogoS} alt="Logo" />
        <img className="sub-logo" src={LogoSubtitle} alt="Logo2" />
        </Link>
        <nav>
            <NavLink 
            exact="true" 
            activeclassname="active" 
            className="Home"
            to="/Home"
            onClick={() => setShowNav(false)}>
                <FontAwesomeIcon icon={faHome} color="#4d4d4e"/>
            </NavLink>

            <NavLink 
            exact="true"
            activeclassname="active"
            className="about" 
            to="/About"
            onClick={() => setShowNav(false)}>
                <FontAwesomeIcon icon={faUser} color="#4d4d4e"/>
            </NavLink>

            <NavLink 
            exact="true"
            activeclassname="active"
            className="mail"
            to="/Contact"
            onClick={() => setShowNav(false)}>
                <FontAwesomeIcon icon={faEnvelope} color="#4d4d4e"/>
            </NavLink>
        </nav>
    </div>
)}

export default Sidebar