import { Link, NavLink, useNavigate, useLocation } from 'react-router-dom'
import { useState, useRef, useEffect } from 'react'
import LogoL from '../../assets/images/logo_LL.png'
import LogoSubtitle from '../../assets/images/logo_subL.png'
import leafBg from '../../assets/images/MenuBg.png'
import l1 from '../../assets/images/l1.png'
import l2 from '../../assets/images/l2.png'
import l3 from '../../assets/images/l3.png'
import l4 from '../../assets/images/l4.png'
import './index.scss'

    const leaves = [
    {id: 1, top: '20%', duration: '1.8s', delay: '0s', width: '74px', src:l1},
    {id: 2, top: '25%', duration: '2,3s', delay: '0.1s', width: '96px', src:l2},
    {id: 3, top: '30%', duration: '2.5s', delay: '0.3s', width: '86px', src:l3},
    {id: 4, top: '18%', duration: '2.8s', delay: '0.2s', width: '106px', src:l4, isLast: true}
  ]

function PopLeaves({ isOpen }) {
  const [isPopping, setIsPopping] = useState(false);

  useEffect (() => {
    if(isOpen && !isPopping) {
      setIsPopping(true);
    }
  }, [isOpen]);

  if(!isPopping) return null;

  return (
    <div className='leaf-container'>
      {leaves.map((leaf) => (
        <div 
        key={leaf.id} 
        className='leaf-x'
        style={{
          '--top': leaf.top,
          '--duration': leaf.duration,
          '--delay': leaf.delay
        }}
        onAnimationEnd={(e) => {
          if (leaf.isLast && e.target.classList.contains('leaf-x')) {
          setIsPopping(false);
          }
        }}

        >
          <img 
          className='leaf-y'
          src={leaf.src} 
          alt='very cool leaf trust'
          style={{
            '--width': leaf.width
          }}/>
        </div>
      ))}

    </div>
  )
}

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
    { id: 2, num: '2', text: 'Have a Chat?', to: '/Contact',  color:  '#a43108'},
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
  
  //For menu click
  const navigate = useNavigate();
  const overlayRef = useRef(null);
  
  const [count, setCount] = useState(1);
  const [hoverRef, isHover] = useHover();
    
  const counter = () => {
    setCount((prevCount) => prevCount + 1);
  };
    
  const isMenuOpen = count % 2 === 0;
  const openCards = isMenuOpen && isHover;
    
  //For closing sidebar on changing page
  const location = useLocation();
  const prevPathRef = useRef(location.pathname);

  useEffect(() => {
    if(prevPathRef.current !== location.pathname) {
      setCount((currCount) => currCount - 1);
      prevPathRef.current = location.current;
    }
  }, [location] )

  //For card click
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
              <svg className={
                `box ${isMenuOpen ? 'onMenu' : 'onMenuOff'}`
                } 
                onClick={counter}
                viewBox='0 0 200 50'
                >
                <rect x='2' y='2' width='196' height='46' fill='none' stroke='#ebd48f' strokeWidth='4' className='spin'/>
                <rect x='2' y='2' width='196' height='46' fill='none' stroke='#ebd48f' strokeWidth='4' className='border'>Home</rect>
                <img className='logo' src={LogoL} alt='Logo' />
                <img className='sub-logo' src={LogoSubtitle} />
              </svg>

            <section 
                ref={overlayRef}
                className={`screen-overlay ${transition.active ? 'active' : ''}`}
                style={{
                    backgroundColor: transition.color,
                }}
                >
            </section>

            <PopLeaves isOpen = {isMenuOpen}/>
            
            <section 
                aria-label="Page-Links"
                ref={hoverRef}
                className={
                `page-container 
                ${isMenuOpen ? 'has-hovered' : 'has-not-hovered' }
                ${isMaxWidth ? 'is-mobile' : 'is-not-mobile'}`
                }
            >
                  <img src={leafBg} className='menuBg'/>
                  <div className={`cards-section ${openCards ? 'isOpen' : 'isClosed'}`} >
                  {cards.map((card) => (
                  <CardAnimation
                      onClick={handleCardClick}
                      faint={card.faint}
                      color={card.color}
                      key={card.id}
                      text={card.text}
                      num={card.num}
                      to={card.to}
                      />
                  ))}
                    
                  </div> 
            </section>    
            <div className={`blur ${isMenuOpen ? 'isOpen' : 'notOpen'}`}></div>
    </main>
  ) }
