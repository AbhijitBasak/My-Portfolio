import { useEffect, useState } from "react"
import { AiOutlineLinkedin } from "react-icons/ai"
import { FaFacebook, FaXTwitter } from "react-icons/fa6"
import { FiMenu, FiX } from "react-icons/fi"
import { VscGithub } from "react-icons/vsc"

export default function Navbar() {
  const [activeMenu, setActiveMenu] = useState("");
  const [isOpen, setIsOpen] = useState(false);

  const [isScrolled, setIsScrolled] = useState(false);

  

  // Detect scroll and change navbar background
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    }
  }, []);

  const menuItems = [
    { href: "home", label: "Home" },
    { href: "about", label: "About" },
    { href: "skills", label: "Skills" },
    { href: "projects", label: "Projects" },
  ];

  return (
    <>
      <nav
      className={`fixed top-0 w-full z-50 transition duration-300 px-[7vw] md:px-[7vw] lg:px-[20vw] ${
        isScrolled ? "shadow-lg shadow-purple-500/20 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/90" : "bg-transparent"
      }`}
    >
        <div className="text-white py-5 flex items-center justify-between ">
          {/* logo */}
          <h1 className="text-2xl font-bold"><span className="text-[#8245ec]">AJ</span> Basak</h1>
          {/* Desktop menu */}
          <ul className="hidden md:flex space-x-4 ">
            {menuItems.map((item) => (
              <a
                href={`#${item.href}`}
                key={item.href}
                className={`${activeMenu === item.href ? "text-[#8245ec]" : ""
                  } hover:text-[#8245ec] cursor-pointer`}
                onClick={() => setActiveMenu(item.href)}
              >
                {item.label}
              </a>
            ))}
          </ul>
          {/* social icons */}
          <div className="hidden md:flex space-x-4">

            <a href="https://github.com/AbhijitBasak" target="_blank">
              <VscGithub size={24} />
            </a>
            <a href="https://www.linkedin.com/in/abhijit-basak/" target="_blank">
              <AiOutlineLinkedin size={24} />
            </a>
            <a href="https://x.com/ABasak94304" target="_blank">
              <FaXTwitter size={24} />
            </a>
            <a href="">
              <FaFacebook size={24} />
            </a>

          </div>

          {/* Mobile Menu Icon */}
          <div className="md:hidden">
            {isOpen ? (
              <FiX
                className="text-3xl text-[#8245ec] cursor-pointer"
                onClick={() => setIsOpen(false)}
              />
            ) : (
              <FiMenu
                className="text-3xl text-[#8245ec] cursor-pointer"
                onClick={() => setIsOpen(true)}
              />
            )}
          </div>
        </div>

        {/* Mobile Menu Items */}
        {isOpen && (
          <div className="absolute top-16 left-1/2 transform -translate-x-1/2 w-5/5 bg-[#050414] bg-opacity-50 backdrop-filter backdrop-blur-lg z-50 rounded-lg shadow-lg md:hidden">
            <ul className="flex flex-col items-center space-y-4 py-4 text-gray-300">
              {menuItems.map((item) => (
                <li
                  key={item.id}
                  className={`${activeMenu === item.id ? "text-[#8245ec]" : ""
                    } hover:text-[#8245ec] cursor-pointer`}
                  onClick={() => {
                    setActiveMenu(item.id);
                    setIsOpen(false);
                  }}
                >
                  {item.label}
                </li>
              ))}
              <div className="flex space-x-4">
                <a href="">
                  <VscGithub size={24} />
                </a>
                <a href="">
                  <AiOutlineLinkedin size={24} />
                </a>
                <a href="">
                  <FaXTwitter size={24} />
                </a>
                <a href="">
                  <FaFacebook size={24} />
                </a>
              </div>
            </ul>
          </div>
        )}

      </nav>
    </>
  )
}
