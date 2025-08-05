import React from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
// import Particle from './components/Particle'
// import About from './components/About'
import Footer from './components/Footer'
import Skills from './components/Skills'
import Projects from './components/Projects'

export default function App() {
  return (
    <>
      {/* <Particle /> */}
      <Navbar />
      <Hero />
      {/* <About /> */}
      <Skills />
      <Projects />
      <Footer />
    </>
  )
} 
