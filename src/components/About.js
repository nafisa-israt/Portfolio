export default function About() {
  const interests = ["Cooking", "Painting", "Poster Design"];

  return (
    <section id="about" className="py-20">
      <div className="max-w-4xl mx-auto px-5 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-plum">About Me</h2>
        <div className="w-16 h-1 bg-gradient-to-r from-orchid to-gold mx-auto mt-3 rounded-full" />

        <p className="mt-8 text-ink/80 leading-relaxed">
          I&apos;m Nafisa, a front-end and web stack developer who truly enjoys
          learning to code. My journey started with HTML, CSS and JavaScript,
          and it grew into building full projects with React, Next.js and
          Node.js, and deploying them on Vercel. Every project teaches me
          something new, and I love that feeling.
        </p>
        <p className="mt-4 text-ink/80 leading-relaxed">
          I care about quality and
          creativity in everything I build. I like clean, responsive interfaces
          and I enjoy solving problems step by step until things work
          beautifully. Alongside coding, I&apos;m studying English Language and
          Literature, which helps me communicate and tell stories through my
          work.
        </p>
        <p className="mt-4 text-ink/80 leading-relaxed">
          Outside of programming, I love to express my creative side.
        </p>

        <div className="mt-6 flex flex-wrap justify-center gap-3">
          {interests.map((i) => (
            <span
              key={i}
              className="px-5 py-2 rounded-full bg-blush text-plum font-medium border border-rose"
            >
              {i}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}