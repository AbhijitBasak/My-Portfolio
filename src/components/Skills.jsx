import { FaJs, FaReact, FaNodeJs, FaDocker } from "react-icons/fa";
import { SiTailwindcss, SiRedux, SiExpress, SiMongodb, SiPostgresql, SiMysql, SiFramer, SiReact } from "react-icons/si";

const skills = [
  { icon: <FaJs className="text-yellow-400" size={30} />, label: "Java Script" },
  { icon: <SiTailwindcss className="text-cyan-400" size={30} />, label: "Tailwind Css" },
  { icon: <FaReact className="text-cyan-300" size={30} />, label: "React" },
  { icon: <SiRedux className="text-purple-400" size={30} />, label: "Redux" },
  { icon: <FaNodeJs className="text-green-500" size={30} />, label: "Node js" },
  { icon: <SiExpress className="text-white" size={30} />, label: "Express js" },
  { icon: <SiMongodb className="text-green-600" size={30} />, label: "Mongo db" },
  { icon: <SiPostgresql className="text-blue-400" size={30} />, label: "Postger SQL" },
  { icon: <SiMysql className="text-blue-300" size={30} />, label: "My SQL" },
  { icon: <FaDocker className="text-blue-500" size={30} />, label: "Docker" },
  { icon: <SiFramer className="text-fuchsia-500" size={30} />, label: "Framer Motion" },
  { icon: <SiReact className="text-cyan-400" size={30} />, label: "React Native" },
];

const Skills = () => {
  return (
    <section id="skills" className="relative">
      
      {/* Section Border / Divider */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-purple-500 to-transparent" />

      <div className="min-h-screen bg-black text-white flex flex-col items-center justify-center px-4 py-10">
        <h2 className="text-4xl font-bold mb-10">
          <span className="text-white">My </span>
          <span className="text-purple-500">Skills</span>
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 max-w-5xl w-full">
          {skills.map((skill, index) => (
            <div
              key={index}
              className="bg-[#0e0e14] border border-[#1f1f27] hover:border-purple-500 hover:scale-105 transition-all duration-300 flex items-center gap-4 px-5 py-4 rounded-lg shadow-md"
            >
              {skill.icon}
              <span className="text-white font-mono">{skill.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
