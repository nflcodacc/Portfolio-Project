import { Link } from 'react-router-dom'
import './index.scss'

const Home = () => {
    return (
       <div className="container home-page">
        <div className="text-zone">
            <h1>Hi, <br />I'm Naufal, <br/> Systems Enthusiast<i class="fa-brands fa-envira" aria-hidden='true'></i></h1>
            <h2>Full Stack Developer / Electrical Enthusiast / Aviation Enthusiast</h2>
            <Link to="/Contact" className='contact-link'>Say Hello</Link>
        </div>
       </div>
    )
}

export default Home