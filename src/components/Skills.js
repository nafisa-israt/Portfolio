import { skillGroups } from "@/data/site";

export default function Skills() {
  return (
    <section id="skills" className="py-20 bg-blush/50">
      <div className="max-w-6xl mx-auto px-5">
        <h2 className="text-3xl md:text-4xl font-bold text-plum text-center">
          My Skills
        </h2>
        <div className="w-16 h-1 bg-gradient-to-r from-orchid to-gold mx-auto mt-3 rounded-full" />

        <div className="mt-12 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillGroups.map((g) => (
            <div
              key={g.title}
              className="bg-white rounded-2xl p-6 shadow-sm border border-blush"
            >
              <h3 className="text-xl font-semibold text-orchid mb-5">
                {g.title}
              </h3>
              {g.skills.map((s) => (
                <div key={s.name} className="mb-4">
                  <div className="flex justify-between text-sm font-medium mb-1">
                    <span>{s.name}</span>
                    <span className="text-orchid">{s.level}%</span>
                  </div>
                  <div className="h-2.5 rounded-full bg-blush">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-orchid to-rose"
                      style={{ width: `${s.level}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}