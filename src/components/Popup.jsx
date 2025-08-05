import { useEffect, useRef } from "react";
import { FaReact, FaHtml5, FaCss3Alt, FaJs } from "react-icons/fa";
import { motion, AnimatePresence } from "framer-motion";

const icons = [
  { icon: <FaReact size={50} />, label: "React.js", color: "[#61DBFB]" },
  { icon: <FaHtml5 size={50} />, label: "HTML5", color: "orange-500" },
  { icon: <FaCss3Alt size={50} />, label: "CSS3", color: "blue-500" },
  { icon: <FaJs size={50} />, label: "JavaScript", color: "yellow-400" },
];

export default function Popup({ isOpen, onClose }) {
  const overlayRef = useRef();

  useEffect(() => {
    function handleClickOutside(e) {
      if (overlayRef.current === e.target) {
        onClose();
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          ref={overlayRef}
          className="fixed inset-0 bg-black bg-opacity-30 backdrop-blur-sm flex items-center justify-center z-50"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            className="bg-white dark:bg-[#0e0e14] text-black dark:text-white rounded-lg w-full max-w-5xl h-[80vh] md:h-[70vh] grid grid-cols-1 md:grid-cols-2 overflow-hidden relative"
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0.9 }}
            transition={{ duration: 0.3 }}
          >
            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 text-white text-4xl font-bold z-10 hover:text-purple-400 transition"
            >
              &times;
            </button>

            {/* About Section */}
            <motion.div
              className="relative flex flex-col items-center justify-center bg-white dark:bg-[#f2f2f2] p-16 text-black overflow-hidden"
              initial={{ y: -50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              <h2 className="text-4xl font-bold mb-2 relative z-10">About Me.</h2>
              <p className="text-md mb-6 relative z-10">Interactive Front-end developer.</p>
              <p className="text-[15px] mb-6 text-justify relative z-10">
                I'm Abhijit Basak, a 23-year-old Indian Freelance Front-end developer. I'm a weird guy who likes making weird things with web technologies.<br />
                I like to resolve design problems, create smart user interface and imagine useful interaction, developing rich web experiences & web applications.<br />
                When not working or futzing around with code, I study how to escape from University. Actually for hire.
              </p>

              {/* Icons with tooltip */}
              <div className="flex gap-6 mt-6 relative z-10">
                {/* {icons.map((tech, index) => (
                  <div key={index} className="group relative">
                    <div className="text-xl cursor-pointer">{tech.icon}</div>
                    <span className="absolute -top-6 left-1/2 -translate-x-1/2 scale-0 group-hover:scale-100 transition text-xs bg-black text-white px-2 py-1 rounded-md">
                      {tech.label}
                    </span>
                  </div>
                ))} */}
                {icons.map((tech, index) => (
                  <div key={index} className="group relative cursor-pointer transition duration-300">
                    <div
                      className={`text-3xl transition duration-300 
                        ${tech.label === 'React.js' ? 'group-hover:text-cyan-400' : ''
                        } ${tech.label === 'HTML5' ? 'group-hover:text-orange-500' : ''
                        } ${tech.label === 'CSS3' ? 'group-hover:text-blue-500' : ''
                        } ${tech.label === 'JavaScript' ? 'group-hover:text-yellow-400' : ''
                        }`}
                    >
                      {tech.icon}
                    </div>
                    <span className="absolute -top-6 left-1/2 -translate-x-1/2 scale-0 group-hover:scale-100 transition text-sm font-bold text-black">
                      {tech.label}
                    </span>
                  </div>
                ))}
              </div>

              {/* Background Text */}
              <h1 className="absolute top-2 left-8 text-[8rem] text-gray-700 font-bold opacity-10 pointer-events-none">
                About
              </h1>
            </motion.div>

            {/* Contact Section */}
            <motion.div
              className="relative flex flex-col justify-center bg-[#0e0e14] p-16 text-white"
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              <h2 className="text-4xl font-bold mb-2 relative z-10">Let’s talk.</h2>
              <p className="text-md mb-6 relative z-10">New projects, freelance inquiry or even a coffee.</p>
              <form className="flex flex-col gap-4 relative z-10">
                <input
                  type="text"
                  placeholder="Name *"
                  className="bg-transparent border-b border-gray-500 focus:outline-none focus:border-purple-500 py-1"
                />
                <input
                  type="email"
                  placeholder="E-mail *"
                  className="bg-transparent border-b border-gray-500 focus:outline-none focus:border-purple-500 py-1"
                />
                <textarea
                  placeholder="Message *"
                  className="bg-transparent border-b border-gray-500 focus:outline-none focus:border-purple-500 py-1"
                  rows="3"
                ></textarea>
                <button
                  type="submit"
                  className="bg-purple-600 text-white py-2 px-4 self-start rounded-md mt-2 hover:bg-purple-500 transition"
                >
                  Send Message
                </button>
              </form>

              {/* Background Text */}
              <h1 className="absolute bottom-4 right-3 text-[8rem] text-gray-500 font-bold opacity-5 pointer-events-none">
                Contact
              </h1>
            </motion.div>
          </motion.div>

        </motion.div>
      )}
    </AnimatePresence>
  );
}
