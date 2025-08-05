import ProjectCard from "./ProjectCard";
import Dashboard from '../assets/Dashboard.png';
import Dental from '../assets/Dental.png';
import Movie from '../assets/Movie.png';

const projects = [
  {
    image: Dashboard,
    tech: ["Next.js", "Typrescript", "React-Query", "Clerk"],
    name: "Next Dasboard",
    desc: "Developed a responsive admin dashboard with Next.js, React, and Tailwind CSS, featuring interactive UI components, charts, and dynamic routing for seamless user experience.",
    liveLink: "https://my-next-dashboard-tvsy.vercel.app/",
    codeLink: "https://github.com/AbhijitBasak/My-Next-Dashboard",
  },
  {
    image: Dental,
    tech: ["React", "TailwindCSS"],
    name: "Appointment Booking",
    desc: "Created a responsive dental clinic website with React to manage appointment bookings, featuring interactive forms, service listings, and a clean, user-friendly UI with Tailwind CSS.",
    liveLink: "https://dental-clinic-alpha-ten.vercel.app/",
    codeLink: "https://github.com/AbhijitBasak/Dental-Clinic",
  },
  {
    image: Movie,
    tech: ["Next.js", "TailwindCSS", "FastAPI(TMDB)"],
    name: "Movie Explorer",
    desc: "Built a movie browsing app with React and TMDB API to display trending movies, search functionality, and responsive design with Tailwind CSS.",
    liveLink: "https://aj-movie-app.netlify.app/",
    codeLink: "https://github.com/AbhijitBasak/Movie-Application",
  },
  
];

export default function Projects() {
  return (
    <section id="projects" className="relative min-h-screen bg-black text-white flex flex-col items-center justify-center px-4 py-10">

      {/* Section Border / Divider */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-purple-500 to-transparent" />

      {/* 1st Row - Heading */}
      <h2 className="text-4xl font-bold text-center mb-12">
        <span className="text-white">My </span>
        <span className="text-purple-500">Projects</span>
      </h2>

      {/* 2nd Row - Grid of Project Cards */}
      <div className="grid gap-8 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 max-w-5xl w-full">
        {projects.map((project, index) => (
          <ProjectCard key={index} {...project} />
        ))}
      </div>
    </section>
  );
}
