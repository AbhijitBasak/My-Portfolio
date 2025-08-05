import React from 'react'
import { AiOutlineLinkedin } from "react-icons/ai"
import { FaFacebook, FaXTwitter } from "react-icons/fa6"
import { VscGithub } from "react-icons/vsc"

export default function Footer() {
  return (
    <>

      <footer className="w-full bg-gray-900 text-white px-4 py-6 relative">

      <div className="py-4 px-[7vw] md:px-[7vw] lg:px-[20vw] font-sans flex flex-col md:flex-row justify-between items-center">
      
        {/* Left Column */}
        <p className="text-sm mb-4 md:mb-0">
          &copy; 2025 AJ | Frontend Developer
        </p>

        {/* Right Column - Hidden on mobile */}
        <div className="hidden md:flex items-center space-x-6">
          {/* Icons */}
          <a href="https://facebook.com" target="_blank" rel="noopener noreferrer">
            <FaFacebook className="w-6 h-6 hover:text-blue-500" />
          </a>
          <a href="https://twitter.com" target="_blank" rel="noopener noreferrer">
            <FaXTwitter className="w-6 h-6 hover:text-blue-400" />
          </a>
          <a href="https://github.com" target="_blank" rel="noopener noreferrer">
            <VscGithub className="w-6 h-6 hover:text-gray-300" />
          </a>
          <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer">
            <AiOutlineLinkedin className="w-6 h-6 hover:text-blue-700" />
          </a>

          
        </div>
      </div>
    </footer>
    </>
  )
}
