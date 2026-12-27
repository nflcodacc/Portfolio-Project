import { Link, NavLink } from 'react-router-dom'
import { useState } from 'react'
import LogoL from '../../assets/images/logo_LL.png'
import LogoSubtitle from '../../assets/images/logo_subL.png'
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import {faHome, 
        faUser,
        faEnvelope,
        faEye
        } from "@fortawesome/free-solid-svg-icons"
import './index.scss'

const Sidebar = () => {
    const [showNav, setShowNav] = useState(false);
    const [showMenu, setShowMenu] = useState(false);

    const openMenu = () => {
        setShowMenu(true)
    }

    return (
    <div className='nav-bar'>Menu
        <Link className='logo' to='/home'>
            <img src={LogoL} alt="Logo" />
            <img className="sub-logo" src={LogoSubtitle} alt="Logo2"/>
        </Link>
        <nav>
            <NavLink 
            exact="true" 
            activeclassname="active" 
            className="Home"
            to="/Home"
            onClick={() => setShowNav(false)}>
                <FontAwesomeIcon icon={faHome} color="#ebd48f"/>
            </NavLink>

            <NavLink 
            exact="true"
            activeclassname="active"
            className="about" 
            to="/About"
            onClick={() => setShowNav(false)}>
                <FontAwesomeIcon icon={faUser} color="#ebd48f"/>
            </NavLink>

            <NavLink 
            exact="true"
            activeclassname="active"
            className="mail"
            to="/Contact"
            onClick={() => setShowNav(false)}>
                <FontAwesomeIcon icon={faEnvelope} color="#ebd48f"/>
            </NavLink>

            <NavLink
                className="work"
                to="/Work"
                onClick={() => setShowNav(false)}>
                    <FontAwesomeIcon icon={faEye} color="#ebd48f"/>
            </NavLink>
        </nav>
    </div>
)}

export default Sidebar