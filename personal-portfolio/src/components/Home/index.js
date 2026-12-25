import { Link } from 'react-router-dom';
import { useState } from 'react';
import './index.scss';

    function CardAnimation({ num, text, to, onClick, angle = '-8deg' }) {
      const [hasClicked, setHasClicked] = useState(false);
      const [isMobile, setIsMobile] = useState();
      const isMaxWidth = window.matchMedia('(max-width: 960px)').matches;

      const handleClick = (e) => {
      if(isMaxWidth && !hasClicked) {
        e.preventDefault();
        setHasClicked(true);
        
        setTimeout(() => {
          setHasClicked(false);
        }, 5000);
      }
    }

  return (
    <Link to={to} className={`card  ${hasClicked ? 'has-clicked' : 'has-not-clicked'}`} onClick={handleClick} style={{ '--rotate-angle': angle }}>
      <span className="card-num">{num}</span>
      <p className="card-text">
        {text.split('').map((char, index) => (
          <span key={index} style={{ '--i': index }}>
            {char === ' ' ? '\u00A0' : char}
          </span>
        ))}
      </p>
    </Link>
  );
}

export default function Home() {
  const cards = [
    { id: 1, num: '1', text: 'See My Work!', to: '/Work' },
    { id: 2, num: '2', text: 'Have a Chat?', to: '/Contact'},
    { id: 3, num: '3', text: 'About Me!', to: '/About'},
  ];

  const [hasHovered, setHasHovered] = useState(false);
  const [isMobile, setIsMobile] = useState();
  const isMaxWidth = window.matchMedia('(max-width: 960px)').matches;
  
  function handleHover(e) {
    if(e.target === e.currentTarget) {
        setHasHovered(true);
        }
    }

    const handleWidth = (e) => {
      if (isMaxWidth) {
        setIsMobile(true);
      }

      else if (!isMaxWidth) {
        setIsMobile(false);
      }
    }

  return (
    <main>
      <header className="container home-page">
        <article className="text-zone">
          <h1>
            Hi, <br />
            I'm Naufal, <br />
            Systems Designer
            <i className="fa-brands fa-envira" aria-hidden="true"></i>
          </h1>
          <h2>Full Stack Developer / Electrical Fanatic / Aviation Enthusiast</h2>
          <Link to="/Contact" className="contact-link">
            Say Hello
          </Link>
        </article>
      <div className='page-background'></div>
      </header>

      <section 
      onMouseEnter={handleHover}
      aria-label="Page-Links"
      className={
        `page-container 
        ${hasHovered ? 'has-hovered' : 'has-not-hovered'}
        ${isMaxWidth ? 'is-mobile' : 'is-not-mobile'}`
        }
      
      >
        
        <div className="cards-section" >
        {cards.map((card) => (
          <CardAnimation
            key={card.id}
            text={card.text}
            num={card.num}
            to={card.to}
            />
        ))}
      </div>
      </section>
    </main>
  );
}