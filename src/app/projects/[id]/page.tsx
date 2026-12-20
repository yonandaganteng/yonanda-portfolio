import fs from "node:fs";
import path from "node:path";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MotionProvider } from "@/components/MotionProvider";
import { ProjectDetailView } from "@/components/ProjectDetailView";
import { profileData, projectsData } from "@/data/projects";

export function generateStaticParams() {
  return projectsData.map((project) => ({
    id: project.id,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const project = projectsData.find((item) => item.id === id);

  if (!project) {
    return {
      title: `Case Study Not Found — ${profileData.name}`,
    };
  }

  return {
    title: `${project.title} — Studi Kasus & Dokumentasi`,
    description: project.summary,
  };
}

function checkImageExists(imagePath?: string): boolean {
  if (!imagePath) return false;
  const normalized = imagePath.replace(/^\/+/, "");
  return fs.existsSync(path.join(process.cwd(), "public", normalized));
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const project = projectsData.find((item) => item.id === id);

  if (!project) {
    notFound();
  }

  const hasRealImage = checkImageExists(project.image);
  const availableGallery =
    project.gallery
      ?.filter((item) => checkImageExists(item.src))
      .map((item) => item.src) ?? [];

  return (
    <MotionProvider>
      <ProjectDetailView
        projectId={project.id}
        hasRealImage={hasRealImage}
        availableGallery={availableGallery}
      />
    </MotionProvider>
  );
}
