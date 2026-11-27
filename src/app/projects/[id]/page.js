import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";
import { projects } from "@/data/projects";

export const instant = false;

export function generateStaticParams() {
  return projects.map((p) => ({ id: p.id }));
}

export default async function ProjectDetails({ params }) {
  const { id } = await params;
  const project = projects.find((p) => p.id === id);
  if (!project) notFound();

  return (
    <main className="pt-28 pb-20 min-h-screen">
      <div className="max-w-4xl mx-auto px-5">
        <Link
          href="/#projects"
          className="text-orchid font-semibold hover:text-plum"
        >
          &larr; Back to Projects
        </Link>

        <h1 className="mt-4 text-3xl md:text-5xl font-bold text-plum">
          {project.name}
        </h1>

        <div className="mt-6 relative aspect-video rounded-2xl overflow-hidden border border-blush shadow">
          <Image
            src={project.image}
            alt={project.name}
            fill
            priority
            sizes="(min-width: 896px) 896px, 100vw"
            className="object-cover object-top"
          />
        </div>

        <div className="mt-8 flex flex-wrap gap-4">
          <a
            href={project.live}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-plum text-white px-6 py-3 rounded-full font-semibold hover:bg-orchid transition"
          >
            <FaExternalLinkAlt /> Live Project
          </a>
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border-2 border-plum text-plum px-6 py-3 rounded-full font-semibold hover:bg-plum hover:text-white transition"
            >
              <FaGithub /> GitHub (Client)
            </a>
          )}
        </div>

        <h2 className="mt-10 text-2xl font-bold text-plum">Technology Stack</h2>
        <div className="mt-3 flex flex-wrap gap-2">
          {project.stack.map((t) => (
            <span
              key={t}
              className="px-4 py-1.5 rounded-full bg-blush text-plum font-medium border border-rose"
            >
              {t}
            </span>
          ))}
        </div>

        <h2 className="mt-10 text-2xl font-bold text-plum">Description</h2>
        <p className="mt-3 text-ink/80 leading-relaxed">{project.description}</p>

        <h2 className="mt-10 text-2xl font-bold text-plum">
          Challenges Faced
        </h2>
        <ul className="mt-3 list-disc pl-6 space-y-2 text-ink/80">
          {project.challenges.map((c) => (
            <li key={c}>{c}</li>
          ))}
        </ul>

        <h2 className="mt-10 text-2xl font-bold text-plum">
          Future Improvements
        </h2>
        <ul className="mt-3 list-disc pl-6 space-y-2 text-ink/80">
          {project.improvements.map((i) => (
            <li key={i}>{i}</li>
          ))}
        </ul>
      </div>
    </main>
  );
}