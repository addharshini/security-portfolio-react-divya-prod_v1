import Header from '@components/Header'
import Footer from '@components/Footer'
import Background from '@components/Background'
import Hero from '@sections/Hero'
import BioSection from '@sections/Bio'
import SkillsSection from '@sections/Skills'
import ExperienceSection from '@sections/Experience'
import CertificationsSection from '@sections/Certifications'
import ProjectsSection from '@sections/Projects'
import EducationSection from '@sections/Education'

export default function App() {
  return (
    <div className="snap-y snap-mandatory h-screen overflow-y-scroll relative">
      <Background />
      <Header />
      <main className="snap-start">
        <Hero />
      </main>
      <div className="snap-start"><BioSection /></div>
      <div className="snap-start"><SkillsSection /></div>
      <div className="snap-start"><ExperienceSection /></div>
      <div className="snap-start"><ProjectsSection /></div>
      <div className="snap-start"><CertificationsSection /></div>
      <div className="snap-start"><EducationSection /></div>
      <Footer />
    </div>
  )
}
