import React, { useState } from "react";
import { Link } from "react-router-dom";
import { FaArrowUpRightFromSquare } from "react-icons/fa6";

interface Project {
  title: string;
  image: string;
  link: string;
  tech: string;
}

interface ProjectGalleryProps {
  projects: Project[];
  limit?: number;
  showLoadMore?: boolean;
}

const ProjectGallery: React.FC<ProjectGalleryProps> = ({
  projects,
  limit,
  showLoadMore,
}) => {
  const displayedProjects = limit ? projects.slice(0, limit) : projects;
  const [previewImage, setPreviewImage] = useState<string | null>(null);

  return (
    <section className="bg-[#012d44]">
      <div className="container mx-auto px-6 py-10 text-center">
        <h2 className="text-3xl sm:text-2xl md:text-3xl lg:text-5xl font-bold mb-8 md:mb-12 pb-5 bg-linear-to-r from-sky-200 to-sky-800 bg-clip-text text-transparent tracking-tight">
          My Projects
        </h2>

        <div className="flex flex-wrap justify-center gap-6">
          {displayedProjects.map((project, index) => (
            <div
              key={index}
              className="relative w-75 group bg-slate-900 rounded-xl shadow-sm hover:shadow-md shadow-white overflow-hidden transition-all duration-500 hover:-translate-y-2"
            >

              <div
                className="relative h-52 overflow-hidden cursor-pointer"
                onClick={() => setPreviewImage(project.image)}
              >
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 ease-in-out group-hover:scale-125"
                />

                <div className="absolute inset-0 bg-black/70 opacity-0 group-hover:opacity-100 backdrop-blur-xs transition-opacity duration-500 flex flex-col items-center justify-center p-4">
                  
                  <p className="text-white text-sm mb-4 text-center px-4">
                    Click image to preview, or click below link to visit.
                  </p>
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="bg-white text-black px-4 py-2 rounded-full text-sm font-bold hover:bg-sky-400 hover:text-white transition-all flex items-center gap-2"
                  >
                    Visit Site <span><FaArrowUpRightFromSquare/></span>
                  </a>
                </div>
              </div>

              <div className="p-5 text-left bg-white/80">
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xl font-bold text-sky-600 hover:text-sky-800 transition-colors line-clamp-1"
                >
                  {project.title}
                </a>
                <p className="text-slate-800 text-sm mt-1">{project.tech}</p>
              </div>
            </div>
          ))}
        </div>

        {showLoadMore && (
          <Link
            to="/project"
            className="inline-block mt-8 bg-linear-to-r from-sky-500 to-black/70 hover:from-black/70 hover:to-sky-500 font-semibold text-white px-6 py-3 rounded-full shadow-lg transition duration-400"
          >  
            Load More Projects
          </Link>
        )}
      </div>

      {previewImage && (
        <div
          className="fixed inset-0 bg-black/90 backdrop-blur-sm flex items-center justify-center z-100 p-4 cursor-zoom-out"
          onClick={() => setPreviewImage(null)}
        >
          <div
            className="relative max-w-5xl w-full flex items-center justify-center animate-in fade-in zoom-in duration-300"
            onClick={(e) => e.stopPropagation()} 
          >
            <img
              src={previewImage}
              alt="Project Full Preview"
              className="max-h-[85vh] w-auto rounded-lg shadow-2xl border-4 border-white/10"
            />
            <button
              onClick={() => setPreviewImage(null)}
              className="absolute -top-12 right-0 md:-right-12 text-white hover:text-sky-400 text-4xl transition-colors font-light"
            >
              ✕
            </button>
          </div>
        </div>
      )}

    </section>
  );
};

export default ProjectGallery;
