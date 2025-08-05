import { useState } from 'react';
import Popup from './Popup';
import Particle from './Particle'
import { Typewriter } from 'react-simple-typewriter'
import { FaArrowDown } from 'react-icons/fa';
import profile from '../assets/profile.jpg';

export default function Hero() {

  const [showpopup, setShowPopup] = useState(false);

  return (
    <>
      <section id="home" className="relative min-h-screen w-full text-white flex items-center justify-center overflow-hidden">
        {/* Particle background */}
        <Particle className="absolute top-0 left-0 w-full h-full z-10" />

        {/* Hero Content */}
        <div className="max-w-7xl mx-auto px-4 z-20 grid md:grid-rows-2 gap-10 items-center justify-items-center text-center">

          {/* Row 1: Profile Image and Button */}
          <div className="flex flex-col items-center gap-8">
            <img
              src={profile} // Replace with your image path
              alt="Profile"
              className="w-42 h-42 rounded-full border-4 border-purple-500 object-fill"
            />

            <button
              onClick={() => setShowPopup(true)}
              className="bg-[#1e1e2f] text-white px-6 py-2 rounded-full shadow-lg shadow-purple-500/50 hover:bg-purple-700 hover:scale-105 transition-all duration-300">
              ✨ Click Me
            </button>
            {/* Popup Component */}
            <Popup isOpen={showpopup} onClose={() => setShowPopup(false)} />

          </div>

          {/* Row 2: Animated Text and CTA */}
          <div className="flex flex-col items-center gap-8">
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold font-mono">
              Hey 👋, I am Abhijit <span className="text-purple-500">
                <Typewriter
                  words={['Basak.', 'Frontend Developer.', 'React Lover!']}
                  loop
                  cursor
                  cursorStyle='|'
                  typeSpeed={70}
                  deleteSpeed={50}
                  delaySpeed={1000}
                />
              </span>
            </h1>
            <a href="#projects">
              <button className="bg-[#1e1e2f] px-6 py-2 text-white rounded-full flex items-center gap-2 shadow-md shadow-purple-500/50 hover:bg-purple-700 hover:scale-105 transition-all duration-300">
                Show My Work <FaArrowDown />
              </button>
            </a>
          </div>
        </div>


      </section>
    </>
  )
}
