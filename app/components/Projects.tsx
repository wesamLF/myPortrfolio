"use client";

import { SiReact, SiNextdotjs, SiTailwindcss, SiNodedotjs, SiGo, SiMongodb, SiDaisyui } from "react-icons/si";
import Title from "./Title";
import Project from "./Project";

const Projects = () => {
  const projects = [
    {
      name: "Ask-the-PDF",
      description:
        "Ask-the-PDF is an interactive web app that allows users to upload PDF documents and generate questions based on the content. Using the OpenAI API, it extracts text from PDFs and generates up to 10 questions, each linked to the PDF page.",
      images: [
        "/images/atp1.png",
        "/images/atp3.png",
        "/images/atp2.png",
      ],
      tech: [
        {
          icon:
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/6/66/OpenAI_logo_2025_%28symbol%29.svg"
              alt="OpenAI"
              className="w-7.5 h-7.5"
            />
          , name: "OpenAI"
        },
        { icon: <SiNextdotjs className="text-3xl" />, name: "Next.js" },
        { icon: <SiTailwindcss className="text-3xl" />, name: "Tailwind" },
      ],
      github: "https://github.com/wesamLF/ask-the-pdf",
      live: "https://ask-the-pdf.vercel.app/",
    },
    {
      name: "Weddit",
      description:
        "A Reddit-inspired web app with backend developed in Go using a REST API and MongoDB. Users can create accounts, manage posts, and interact with content. Frontend built with React + Tailwind.",
      images: [
        "/images/weddit1.png",
        "/images/weddit2.png",
        "/images/weddit3.png",
      ],
      tech: [
        { icon: <SiGo className="text-3xl" />, name: "Go" },
        { icon: <SiMongodb className="text-3xl" />, name: "MongoDB" },
        { icon: <SiReact className="text-3xl" />, name: "React" },
        { icon: <SiTailwindcss className="text-3xl" />, name: "Tailwind" },
      ],
      github: "https://github.com/wesamLF/weddit-front_end",
      live: "https://weddit-front-end.vercel.app/home",
    },
    {
      name: "Wovie",
      description:
        "Slim, fast, and user-friendly movie web app using TMDB API. Displays popular movies, actors, ratings (IMDb, TMDB, Rotten Tomatoes), and where to watch, with a clean, responsive frontend built with Next.js, Tailwind, and DaisyUI.",
      images: [
        "/images/wovie1.png",
        "/images/wovie2.png",
        "/images/wovie3.png",
      ],
      tech: [
        { icon: <SiNextdotjs className="text-3xl" />, name: "Next.js" },
        { icon: <SiReact className="text-3xl" />, name: "React" },
        { icon: <SiTailwindcss className="text-3xl" />, name: "Tailwind" },
        { icon: <SiDaisyui className="text-3xl" />, name: "DaisyUI" },
      ],
      github: "https://github.com/wesamLF/Wovies",
      live: "https://wovies-nine.vercel.app",
    },
  ];

  return (
    <section id="projects" className="py-60">
      <Title title="Projects" />

      <div className="grid gap-16 md:grid-cols-1 lg:grid-cols-2 mt-12">
        {projects.map((project, index) => (
          <Project key={index} project={project} index={index} />
        ))}
      </div>
    </section>
  );
};

export default Projects;
