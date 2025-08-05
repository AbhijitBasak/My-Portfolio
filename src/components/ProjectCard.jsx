export default function ProjectCard({ image, tech, name, desc, liveLink, codeLink }) {
  return (
    <div className="bg-[#111] rounded-xl shadow-lg p-4 flex flex-col justify-between hover:scale-105 transition-transform duration-300">
      <img src={image} alt={name} className="rounded-md mb-4 h-40 w-full object-cover" />

      <div className="flex flex-wrap gap-2 mb-4">
        {tech.map((item, i) => (
          <span
            key={i}
            className="bg-gray-800 text-xs px-2 py-1 rounded-md text-white"
          >
            {item}
          </span>
        ))}
      </div>

      <h3 className="text-lg font-bold mb-2">{name}</h3>
      <p className="text-sm text-gray-400 mb-4">{desc}</p>

      <div className="flex gap-4 mt-auto">
        <a
          href={liveLink}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 text-center bg-gray-900 hover:bg-purple-600 transition text-white py-2 rounded-md text-sm"
        >
          🔗 Live Demo
        </a>
        <a
          href={codeLink}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 text-center bg-gray-900 hover:bg-purple-600 transition text-white py-2 rounded-md text-sm"
        >
          💻 Source Code
        </a>
      </div>
    </div>
  );
}
