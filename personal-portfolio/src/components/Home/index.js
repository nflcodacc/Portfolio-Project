import { Link, Navigate } from 'react-router-dom';
import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import './index.scss';


export default function Home() {
  return (
    <main className='home-root'>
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
}