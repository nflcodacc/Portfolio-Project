import { Link } from 'react-router-dom'
import './index.scss'

const Home = () => {
    return (
       <main>
        <header className="container home-page">
            <article className="text-zone">
                <h1>Hi, <br />I'm Naufal, <br/> Systems Designer<i class="fa-brands fa-envira" aria-hidden='true'></i></h1>
                <h2>Full Stack Developer / Electrical Fanatic / Aviation Enthusiast</h2>
                <Link to="/Contact" className='contact-link'>Say Hello</Link>
            </article>
        </header>
        <section aria-label='Page-Links' className='page-container'>
            <Link to="/About" className="about-page">About Me!</Link>
            <Link to="/Contact" className="mail-page">Have a Chat?</Link>
            <Link to="/Work" className="portfolio-page">See My Work!</Link>
        </section>
       </main>
    )
}

export default Home