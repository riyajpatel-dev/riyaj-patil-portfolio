import React from "react";
import img1 from "../Image/Capture.PNG";
import img2 from "../Image/Capture1.PNG";
import img3 from "../Image/Capture2.PNG";
import img4 from "../Image/Capture3.PNG";

import img5 from "../Image/mukesh_sir.PNG";

export default function Project() {
  const projects = [
    {
      title: "Prakriti Ayurveda",
      label: "Freelance Project",
     
      description:
        "A professional and responsive website built for an Ayurveda hospital as a freelance project, delivered with a clean, user-friendly interface and a modern web experience.",
      tech: ["React.js", "JavaScript", "Tailwind CSS", "Responsive Design"],
      image:img5, // screenshot ke baad: image: img5,
      github: "", // private freelance project, isliye GitHub link nahi
      live: "https://prakritiayurveda.cc",
    },
    {
      title: "ShopHub",
      description:
        "A responsive e-commerce product listing application with API integration and modern UI.",
      tech: ["React.js", "Tailwind CSS", "REST API"],
      image: img2,
      github: "https://github.com/riyajpatel-dev/ShopHub",
      live: "https://shop-hub-iutk.vercel.app/",
    },
    {
      title: "Movie App",
      type: "Movie Platform",
      description:
        "A modern movie browsing application with a responsive interface for exploring and discovering movies.",
      tech: ["React.js", "JavaScript", "API"],
      image: img1,
      github: "https://github.com/riyajpatel-dev/movieSearchAPP",
      live: "https://movie-search-app-zeta-taupe.vercel.app",
    },
    {
      title: "NextBell",
      type: "E-commerce",
      description:
        "A modern e-commerce website built with Next.js with a responsive and user-friendly shopping experience.",
      tech: ["Next.js", "React.js", "Tailwind CSS"],
      image: img3,
      github: "https://github.com/riyajpatel-dev/NextjsMaybell",
      live: "#",
    },
    {
      title: "HR Panel",
      description:
        "A responsive HR management portal built to streamline employee management and HR operations with a clean and user-friendly interface.",
      tech: ["React.js", "JavaScript", "CSS", "Material UI"],
      image: img4,
      github: "https://github.com/riyajpatel-dev/AdminPanel",
      live: "https://admin-panel-9j5s.vercel.app",
    },
  ];

  return (
    <>
      <section id="projects" className="min-h-screen px-6 py-24">
        <div className="mx-auto max-w-7xl">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-yellow-400">
            My Work
          </p>

          <h2 className="mt-2 text-3xl font-bold text-white sm:text-4xl">
            Featured Projects
          </h2>

          <p className="mt-3 max-w-2xl text-gray-400">
            Here are some of the projects I have built using modern web
            technologies.
          </p>

          <div className="mt-10 grid gap-8 lg:grid-cols-2">
            {projects.map((project) => {
              const hasLive = project.live && project.live !== "#";
              const hasGithub = project.github && project.github !== "#";

              return (
                <article
                  key={project.title}
                  className="
        group
        overflow-hidden
        rounded-2xl
        border border-white/[0.08]
        bg-[#111827]/70
        transition-all duration-500
        hover:-translate-y-1.5
        hover:border-yellow-400/25
        hover:shadow-[0_20px_60px_rgba(0,0,0,0.3)]
      "
                >
                  {/* PROJECT IMAGE */}
                  <div className="relative overflow-hidden bg-[#0b1120]">
                    <div className="flex h-64 items-center justify-center">
                      {project.image ? (
                        <img
                          src={project.image}
                          alt={project.title}
                          className="
              max-h-full
              max-w-full
              object-contain
              transition-transform
              duration-700
              group-hover:scale-[1.025]
            "
                        />
                      ) : (
                        <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-green-900/30 via-[#0b1120] to-yellow-400/10 text-center">
                          <span className="text-4xl">🌿</span>
                          <p className="mt-3 text-lg font-bold text-white">
                            {project.title}
                          </p>
                          <p className="mt-1 text-xs text-gray-400">
                            prakritiayurveda.cc
                          </p>
                        </div>
                      )}
                    </div>

                    {/* Small project label */}
                    <div
                      className="
            absolute
            left-4
            top-4
            rounded-full
            border border-white/10
            bg-[#111827]/80
            px-3
            py-1.5
            text-[10px]
            font-semibold
            uppercase
            tracking-wider
            text-gray-300
            backdrop-blur-md
          "
                    >
                      {project.label || "Featured Project"}
                    </div>

                    {/* Completed badge (sirf freelance project par) */}
                    {project.label && (
                      <div
                        className="
            absolute
            right-4
            top-4
            flex
            items-center
            gap-1.5
            rounded-full
            border border-green-400/20
            bg-green-400/10
            px-3
            py-1.5
            text-[10px]
            font-semibold
            uppercase
            tracking-wider
            text-green-400
            backdrop-blur-md
          "
                      >
                        <span className="h-1.5 w-1.5 rounded-full bg-green-400" />
                        Completed
                      </div>
                    )}
                  </div>

                  {/* CONTENT */}
                  <div className="p-5 sm:p-6">
                    {/* TITLE */}
                    <div className="flex items-center justify-between gap-4">
                      <h3
                        className="
              text-xl
              font-bold
              text-white
              transition-colors
              duration-300
              group-hover:text-yellow-300
            "
                      >
                        {project.title}
                      </h3>

                      <span className="text-lg text-gray-600 transition-colors duration-300 group-hover:text-yellow-400">
                        ↗
                      </span>
                    </div>

                    {/* DESCRIPTION */}
                    <p className="mt-2 text-sm leading-6 text-gray-400">
                      {project.description}
                    </p>

                    {/* TECHNOLOGIES */}
                    <div className="mt-4 flex flex-wrap gap-2">
                      {project.tech.map((technology) => (
                        <span
                          key={technology}
                          className="
                rounded-md
                bg-white/[0.05]
                px-2.5
                py-1.5
                text-[11px]
                font-medium
                text-gray-300
                transition-colors
                duration-300
                group-hover:bg-yellow-400/[0.08]
              "
                        >
                          {technology}
                        </span>
                      ))}
                    </div>

                    {/* ACTIONS */}
                    <div className="mt-6 flex items-center gap-3">
                      {hasLive && (
                        <a
                          href={project.live}
                          target="_blank"
                          rel="noreferrer"
                          className="
              inline-flex
              items-center
              gap-2
              rounded-lg
              bg-yellow-400
              px-4
              py-2.5
              text-xs
              font-bold
              text-[#111827]
              transition-all
              duration-300
              hover:bg-yellow-300
            "
                        >
                          Live Demo
                          <span>↗</span>
                        </a>
                      )}

                      {hasGithub && (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noreferrer"
                          className="
              inline-flex
              items-center
              gap-2
              rounded-lg
              border
              border-white/10
              px-4
              py-2.5
              text-xs
              font-semibold
              text-gray-300
              transition-all
              duration-300
              hover:border-white/20
              hover:text-white
            "
                        >
                          GitHub
                          <span>↗</span>
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
