import Image from "next/image";
import { FaGithub, FaLinkedin, FaFacebook } from "react-icons/fa";
import { HiDownload } from "react-icons/hi";
import { site } from "@/data/site";

export default function Hero() {
  const socials = [
    { icon: <FaGithub />, href: site.socials.github, label: "GitHub" },
    { icon: <FaLinkedin />, href: site.socials.linkedin, label: "LinkedIn" },
    { icon: <FaFacebook />, href: site.socials.facebook, label: "Facebook" },
  ];

  return (
    <section
      id="home"
      className="min-h-screen pt-28 pb-16 flex items-center bg-gradient-to-br from-cream via-blush to-cream"
    >
      <div className="max-w-6xl mx-auto px-5 grid md:grid-cols-2 gap-10 items-center">
        <div className="order-2 md:order-1 text-center md:text-left">
          <p className="text-orchid font-semibold mb-2">Hello, I&apos;m</p>
          <h1 className="text-4xl md:text-6xl font-bold text-plum leading-tight">
            {site.name}
          </h1>
          <h2 className="mt-3 text-xl md:text-2xl text-orchid font-medium">
            {site.role} | {site.subRole}
          </h2>
          <p className="mt-5 text-ink/80 max-w-lg mx-auto md:mx-0">
            {site.intro}
          </p>

          <div className="mt-7 flex flex-wrap gap-4 justify-center md:justify-start">
            <a
              href="https://drive.google.com/file/d/1TsnXRXlp0h-1R0WWeu_aQDN2N6GtY8VB/view?usp=sharing"
              download
              className="inline-flex items-center gap-2 bg-plum text-white px-6 py-3 rounded-full font-semibold hover:bg-orchid transition"
            >
              <HiDownload /> Download Resume
            </a>
            <a
              href="#projects"
              className="px-6 py-3 rounded-full border-2 border-plum text-plum font-semibold hover:bg-plum hover:text-white transition"
            >
              View Projects
            </a>
          </div>

          <div className="mt-7 flex gap-4 justify-center md:justify-start text-3xl text-plum">
            {socials
              .filter((s) => s.href)
              .map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="hover:text-orchid transition"
                >
                  {s.icon}
                </a>
              ))}
          </div>
        </div>

        <div className="order-1 md:order-2 flex justify-center">
          <div className="rounded-full p-2 bg-gradient-to-tr from-rose to-gold">
            <Image
              src="/me.jpeg"
              alt="Nafisa Anjum Israt"
              width={320}
              height={320}
              priority
              className="rounded-full object-cover w-64 h-64 md:w-80 md:h-80 border-4 border-cream"
            />
          </div>
        </div>
      </div>
    </section>
  );
}