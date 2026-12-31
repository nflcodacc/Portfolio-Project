import { Link, Navigate } from 'react-router-dom';
import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import Lenis from 'lenis';
import './index.scss';
import lenis from 'lenis';

function About() {

  return (
    <>
        <article>
          <header className='header-container'>
            <div className='header'></div>
            <h1 className='title'>I've always wondered. <br></br> Is there limits to creating?</h1>
          </header>
              <p className='t1'>
                I've only started learning to create things in early 2026, before, I'd never thought I'd even go this far.
                I'm also a bit of a perfectionist, so I usually need things to be 100% how I visualize it (you know how that goes).
                <img src="idkbro">
                </img>
            </p>
            <p>
              For Centuries
                <img src='trustmebro'>
                </img>
              </p>
        </article>
    </>
  );
}

export default function Home() {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.0,
      smoothWheel: true,
    });

    let rafId
    function raf(time) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    return() => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, [] )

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
      <section className='aboutSection'>
        <About/>
      </section>
    </main>
  );
}