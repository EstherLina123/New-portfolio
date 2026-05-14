import FadeIn from './FadeIn';

const skills = [
  { name: 'Communication', level: 95 },
  { name: 'Team Collaboration', level: 92 },
  { name: 'Organizational Skills', level: 90 },
  { name: 'Problem Solving', level: 88 },
  { name: 'HR Administration', level: 85 },
  { name: 'Customer Service', level: 93 },
  { name: 'Data Management', level: 80 },
  { name: 'Leadership', level: 82 },
  { name: 'Analytical Thinking', level: 83 },
];

export default function Skills() {
  return (
    <section id="skills" className="py-28 bg-gray-50">
      <div className="max-w-6xl mx-auto px-6">
        <FadeIn>
          <div className="grid md:grid-cols-12 gap-12">
            <div className="md:col-span-4">
              <p className="text-xs tracking-[0.3em] uppercase text-gray-400 mb-4">04 / Skills</p>
              <h2 className="text-4xl font-light text-gray-900 leading-tight">
                Core<br /><span className="font-semibold">Competencies</span>
              </h2>
              <p className="text-sm text-gray-500 leading-relaxed mt-6">
                A blend of interpersonal, administrative, and analytical capabilities built through education and practical experience.
              </p>
            </div>

            <div className="md:col-span-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {skills.map((skill, i) => (
                <FadeIn key={skill.name} delay={i * 60}>
                  <div className="bg-white border border-gray-100 p-6 hover:border-gray-300 transition-all duration-300 hover:shadow-sm group">
                    <div className="flex justify-between items-center mb-4">
                      <p className="text-sm font-medium text-gray-800 group-hover:text-gray-900 transition-colors">
                        {skill.name}
                      </p>
                      <span className="text-xs text-gray-400">{skill.level}%</span>
                    </div>
                    <div className="h-0.5 bg-gray-100 w-full">
                      <div
                        className="h-full bg-gray-800 transition-all duration-1000 ease-out origin-left"
                        style={{ width: `${skill.level}%` }}
                      />
                    </div>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
