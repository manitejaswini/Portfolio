import ShaderBackground from "@/components/shader-background"
import FloatingDock from "@/components/floating-dock"
import DashboardIntro from "@/components/dashboard/intro"
import AboutMeSection from "@/components/dashboard/about"
import EducationAndExtraCurricularSection from "@/components/dashboard/education-extracurricular"
import ProjectsSection from "@/components/dashboard/projects"
import CertificationsSection from "@/components/dashboard/certifications"
import AchievementsSection from "@/components/dashboard/achievements"
import SkillsSection from "@/components/dashboard/skills"
import ContactSection from "@/components/dashboard/contact"
import EdgeOrnaments from "@/components/dashboard/edge-ornaments"

export default function DashboardPage() {
  return (
    <ShaderBackground>
      <EdgeOrnaments />
      <main className="relative z-20 min-h-screen px-6 py-12 md:px-12">
        <div className="max-w-4xl mx-auto">
          <DashboardIntro />
          <AboutMeSection />
          <EducationAndExtraCurricularSection />
          <ProjectsSection />
          <CertificationsSection />
          <AchievementsSection />
          <SkillsSection />
          <ContactSection />
        </div>
      </main>

      <FloatingDock />
    </ShaderBackground>
  )
}


