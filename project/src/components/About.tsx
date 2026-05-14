import FadeIn from './FadeIn';

export default function About() {
  return (
    <section id="about" className="py-28 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <FadeIn>
          <div className="grid md:grid-cols-12 gap-12 items-start">
            <div className="md:col-span-4">
              <p className="text-xs tracking-[0.3em] uppercase text-gray-400 mb-4">01 / About</p>
              <h2 className="text-4xl font-light text-gray-900 leading-tight">
                About<br /><span className="font-semibold">Me</span>
              </h2>
            </div>

            <div className="md:col-span-8">
              <p className="text-gray-700 text-base leading-[1.9] mb-6">
                I am a dedicated Human Resource Management professional with a BSc. Administration (Human Resource Management Option) from Ghana Christian University. My academic journey has equipped me with a solid foundation in HR principles, organizational behaviour, labour relations, and talent management.
              </p>
              <p className="text-gray-700 text-base leading-[1.9] mb-6">
                I am passionate about creating meaningful workplace experiences — championing employee well-being, driving organizational growth, and building cultures where people genuinely thrive. I believe that an organization's greatest asset is its people, and I am committed to contributing to that belief through thoughtful HR practice.
              </p>
              <p className="text-gray-700 text-base leading-[1.9] mb-10">
                Beyond my HR studies, I have developed complementary skills in data labeling and digital marketing, broadening my analytical perspective and appreciation for data-driven HR strategies. I bring strong communication, teamwork, problem-solving, and organizational skills to every environment I work in.
              </p>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-8 border-t border-gray-100">
                {[
                  { value: '4+', label: 'Years Experience' },
                  { value: 'BSc.', label: 'Administration' },
                  { value: 'HR', label: 'Focused Career' },
                  { value: 'GH', label: 'Ghana Based' },
                ].map((stat) => (
                  <div key={stat.label}>
                    <p className="text-2xl font-semibold text-gray-900 mb-1">{stat.value}</p>
                    <p className="text-xs tracking-[0.1em] uppercase text-gray-400">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
