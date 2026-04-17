
import AboutSection from "../Components/AboutSection"
import Banner from "../Components/Banner"
import { projectsData } from "../data/projectData"
import ProjectGallery from "../Components/ProjectGallery"
import ServiceSection from "../Components/ServiceSection"
import ContactSection from "../Components/ContactSection"
import CounterSection from "../Components/CounterSection"

const Home = () => {
  return (
    <div>
      <Banner/>
      <AboutSection/>
      <ServiceSection/>
      <ProjectGallery projects={projectsData} limit={3} showLoadMore={true}/>
      <CounterSection/>
      <ContactSection/>
    </div>
  )
}

export default Home