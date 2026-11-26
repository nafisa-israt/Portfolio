import { education } from "@/data/site";

export default function Education() {
  return (
    <section id="education" className="py-20">
      <div className="max-w-3xl mx-auto px-5">
        <h2 className="text-3xl md:text-4xl font-bold text-plum text-center">
          Education
        </h2>
        <div className="w-16 h-1 bg-gradient-to-r from-orchid to-gold mx-auto mt-3 rounded-full" />

        <div className="mt-12 border-l-4 border-rose pl-6 space-y-8">
          {education.map((e) => (
            <div key={e.degree} className="relative">
              <span className="absolute -left-[34px] top-1.5 w-4 h-4 rounded-full bg-orchid border-4 border-cream" />
              <p className="text-sm font-semibold text-orchid">{e.period}</p>
              <h3 className="text-lg font-bold text-plum">{e.degree}</h3>
              <p className="text-ink/70">{e.institution}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}