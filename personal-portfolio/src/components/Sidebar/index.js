import { Link, NavLink, useNavigate } from 'react-router-dom'
import { useState, useRef, useEffect } from 'react'
import LogoL from '../../assets/images/logo_LL.png'
import LogoSubtitle from '../../assets/images/logo_subL.png'
import './index.scss'

function useHover() {
        const [hover, hasHovered] = useState(true);
        const ref = useRef(null);

        useEffect(() => {
            const node = ref.current;
            if (!node) return;

            const onEnter = () => hasHovered(true);
            const onLeave = () => hasHovered(false);

            node.addEventListener('mouseenter', onEnter);
            node.addEventListener('mouseleave', onLeave);            
            
            return () => {
            node.removeEventListener('mouseenter', onEnter);
            node.removeEventListener('mouseleave', onLeave);
        };
    }, []);

    return [ref, hover];
}

function CardAnimation({ num, text, to, onClick, color}) {
      const [hasClicked, setHasClicked] = useState(false);
      const [isMobile, setIsMobile] = useState();
      const isMaxWidth = window.matchMedia('(max-width: 960px)').matches;

  return (
    <Link to={to} 
    className={`card  ${hasClicked ? 'has-clicked' : 'has-not-clicked'}`} 
    onClick={(event) => onClick(event, { to, color })}
    >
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

export default function Sidebar() {
    
  const cards = [
    { id: 1, num: '1', text: 'See My Work!', to: '/Work', color: '#421A05'},
    { id: 2, num: '2', text: 'Have a Chat?', to: '/Contact', color: '#a43108'},
    { id: 3, num: '3', text: 'Back to Basic', to: '/Home', color: '#8a7424'},
  ];

  const [isMobile, setIsMobile] = useState();
  const isMaxWidth = window.matchMedia('(max-width: 960px)').matches;
  const [transition, setTransition] = useState({
    active: false,
    color: '',
    content: '',
    x: '90vw',
    y:'100vh'
  });
  
  
  const navigate = useNavigate();
  const overlayRef = useRef(null);
  
    const [count, setCount] = useState(1);
    const [hoverRef, isHover] = useHover();
    
    const counter = () => {
        setCount((prevCount) => prevCount + 1);
    };
    
    const isMenuOpen = count % 2 === 0;
    const openCards = isMenuOpen && isHover;
    
  
  const handleCardClick = (e, card) => {
    e.preventDefault();
    const rect = e.currentTarget.getBoundingClientRect();
    const getCurrX = e.clientX || rect.left + rect.width / 2;
    const getCurrY = e.clientY || rect.top + rect.height /2;
  
     if (overlayRef.current) 
    {
    overlayRef.current.style.setProperty('--x', `${getCurrX}px`);
    overlayRef.current.style.setProperty('--y', `${getCurrY}px`);
    }

    setTransition({
        active: false,
        color: card.color,
        label: card.text,
        x: `${getCurrX}px`,
        y: `${getCurrY}px`,
      });
    requestAnimationFrame(() => {
      setTransition({
      active: true,
      color: card.color,
    });
  });

    setTimeout(() => {
      navigate(card.to);
      setTransition((prev) => ({
        ...prev,
        active: false,
      }));
    }, 1600
  );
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
    <main className="sidebar-main">
            <div className='Logo'  >
                <img className='logo' src={LogoL} alt='Logo' onClick={counter}/>
                <img className='sub-logo' src={LogoSubtitle} />
            </div>
            <div 
                ref={overlayRef}
                className={`screen-overlay ${transition.active ? 'active' : ''}`}
                style={{
                    backgroundColor: transition.color,
                }}
                >
            </div>
            <section 
                aria-label="Page-Links"
                ref={hoverRef}
                className={
                `page-container 
                ${isMenuOpen ? 'has-hovered' : 'has-not-hovered' }
                ${isMaxWidth ? 'is-mobile' : 'is-not-mobile'}`
                }
            >
                    <div className={`cards-section ${openCards ? 'isOpen' : 'isClosed'}`} >
                    {cards.map((card) => (
                    <CardAnimation
                        onClick={handleCardClick}
                        color={card.color}
                        key={card.id}
                        text={card.text}
                        num={card.num}
                        to={card.to}
                        />
                    ))}
                    </div> 
            </section> 
    </main>
  ) }

/* import { Link, Navigate } from 'react-router-dom';
import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import './index.scss';

    function CardAnimation({ num, text, to, onClick, color}) {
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
    <Link to={to} 
    className={`card  ${hasClicked ? 'has-clicked' : 'has-not-clicked'}`} 
    onClick={(event) => onClick(event, { to, color })}
    >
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
    { id: 1, num: '1', text: 'See My Work!', to: '/Work', color: '#421A05'},
    { id: 2, num: '2', text: 'Have a Chat?', to: '/Contact', color: '#a43108'},
    { id: 3, num: '3', text: 'Blog', to: '/About', color: '#8a7424'},
  ];

  const [hasHovered, setHasHovered] = useState(false);
  const [isMobile, setIsMobile] = useState();
  const isMaxWidth = window.matchMedia('(max-width: 960px)').matches;
  const [transition, setTransition] = useState({
    active: false,
    color: '',
    content: '',
    x: '90vw',
    y:'100vh'
  });
  
  
  const navigate = useNavigate();
  const overlayRef = useRef(null);
  
  const handleCardClick = (e, card) => {
    e.preventDefault();
    const rect = e.currentTarget.getBoundingClientRect();
    const getCurrX = e.clientX || rect.left + rect.width / 2;
    const getCurrY = e.clientY || rect.top + rect.height /2;
  
     if (overlayRef.current) 
    {
    overlayRef.current.style.setProperty('--x', `${getCurrX}px`);
    overlayRef.current.style.setProperty('--y', `${getCurrY}px`);
    }

    setTransition({
        active: false,
        color: card.color,
        label: card.text,
        x: `${getCurrX}px`,
        y: `${getCurrY}px`,
      });
    requestAnimationFrame(() => {
      setTransition({
      active: true,
      color: card.color,
    });
  });

    setTimeout(() => {
      navigate(card.to);
    }, 1400
  );
  }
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
      <div 
      ref={overlayRef}
      className={`screen-overlay ${transition.active ? 'active' : ''}`}
      style={{
        backgroundColor: transition.color,
      }}
      >
      </div>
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
            onClick={handleCardClick}
            color={card.color}
            key={card.id}
            text={card.text}
            num={card.num}
            to={card.to}
            />
        ))}
      </div>
      </section>
      <section className='about'>
        <h1>Whats is the meaning of lorem ipsum dolor sit amet etc</h1>
          <article>
               <p>
                  For Years
                  <img src="idkbro">
                  </img>
              </p>
              <p>
                For Centuries
                  <img src='trustmebro'>
                  </img>
              </p>
            </article>
      </section>
    </main>
  );
} */