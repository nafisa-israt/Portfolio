import Image from "next/image";
import Link from "next/link";
import { projects } from "@/data/projects";

export default function Projects() {
  return (
    <section id="projects" className="py-20 bg-blush/50">
      <div className="max-w-6xl mx-auto px-5">
        <h2 className="text-3xl md:text-4xl font-bold text-plum text-center">
          My Projects
        </h2>
        <div className="w-16 h-1 bg-gradient-to-r from-orchid to-gold mx-auto mt-3 rounded-full" />

        <div className="mt-12 grid sm:grid-cols-2 gap-8">
          {projects.map((p) => (
            <div
              key={p.id}
              className="bg-white rounded-2xl overflow-hidden shadow-sm border border-blush flex flex-col hover:shadow-lg transition"
            >
              <div className="relative aspect-video">
                <Image
                  src={p.image}
                  alt={p.name}
                  fill
                  sizes="(min-width: 640px) 50vw, 100vw"
                  className="object-cover object-top"
                />
              </div>
              <div className="p-6 flex flex-col flex-1">
                <h3 className="text-xl font-bold text-plum">{p.name}</h3>
                <p className="mt-2 text-ink/70 flex-1">{p.short}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {p.stack.slice(0, 4).map((t) => (
                    <span
                      key={t}
                      className="text-xs px-3 py-1 rounded-full bg-blush text-plum font-medium"
                    >
                      {t}
                    </span>
                  ))}
                </div>
                <Link
                  href={`/projects/${p.id}`}
                  className="mt-5 inline-block text-center bg-plum text-white px-5 py-2.5 rounded-full font-semibold hover:bg-orchid transition"
                >
                  View Details
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}