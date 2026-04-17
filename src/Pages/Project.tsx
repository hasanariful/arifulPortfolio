import { projectsData } from "../data/projectData"
import ProjectGallery from "../Components/ProjectGallery"

const Project = () => {
  return (
    <div className="min-h-screen">
      <ProjectGallery projects={projectsData} />
    </div>

  )
}

export default Project