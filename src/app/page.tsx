import fs from "node:fs";
import path from "node:path";
import { DualCoreExpertise } from "@/components/DualCoreExpertise";
import { FeaturedProjects } from "@/components/FeaturedProjects";
import { Footer } from "@/components/Footer";
import { HeroSection } from "@/components/HeroSection";
import { KineticMarquee } from "@/components/KineticMarquee";
import { LiveVisualSection } from "@/components/LiveVisualSection";
import { MotionProvider } from "@/components/MotionProvider";
import { Navbar } from "@/components/Navbar";
import { projectsData } from "@/data/projects";

function getAvailableProjectImages(): Record<string, boolean> {
  const publicDir = path.join(process.cwd(), "public");
  const result: Record<string, boolean> = {};

  for (const project of projectsData) {
    if (!project.image) {
      result[project.id] = false;
      continue;
    }
    const normalized = project.image.replace(/^\/+/, "");
    const targetPath = path.join(publicDir, normalized);
    result[project.id] = fs.existsSync(targetPath);
  }

  return result;
}

export default function Home() {
  const availableImages = getAvailableProjectImages();

  return (
    <MotionProvider>
      <div className="relative flex min-h-screen flex-col bg-neutral-950 text-neutral-100">
        <Navbar />
        <main className="flex-1">
          <HeroSection />
          <KineticMarquee />
          <DualCoreExpertise />
          <FeaturedProjects availableImages={availableImages} />
          <LiveVisualSection />
        </main>
        <Footer />
      </div>
    </MotionProvider>
  );
}
