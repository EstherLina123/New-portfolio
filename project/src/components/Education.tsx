import FadeIn from './FadeIn';
import { GraduationCap } from 'lucide-react';

const education = [
  {
    degree: 'BSc. Administration',
    field: 'Human Resource Management Option',
    institution: 'Ghana Christian University',
    period: '2021 – 2025',
    type: 'Degree',
  },
  {
    degree: 'Certificate in Data Labeling',
    field: 'Data Annotation & Quality',
    institution: 'Datamaker Ghana',
    period: '2025',
    type: 'Certificate',
  },
  {
    degree: 'Digital Marketing Essentials',
    field: 'Online Marketing & Strategy',
    institution: 'Upskill Online Training',
    period: '2023',
    type: 'Certificate',
  },
];

export default function Education() {
  return (
    <section id="education" className="py-28 bg-gray-50">
      <div className="max-w-6xl mx-auto px-6">
        <FadeIn>
          <div className="grid md:grid-cols-12 gap-12">
            <div className="md:col-span-4">
              <p className="text-xs tracking-[0.3em] uppercase text-gray-400 mb-4">02 / Education</p>
              <h2 className="text-4xl font-light text-gray-900 leading-tight">
                Academic<br /><span className="font-semibold">Background</span>
              </h2>
            </div>

            <div className="md:col-span-8 flex flex-col gap-6">
              {education.map((item, i) => (
                <FadeIn key={item.degree} delay={i * 100}>
                  <div className="bg-white border border-gray-100 p-8 hover:border-gray-300 transition-colors duration-300 group">
                    <div className="flex items-start justify-between gap-4 mb-3">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 border border-gray-200 flex items-center justify-center group-hover:border-gray-400 transition-colors">
                          <GraduationCap size={14} className="text-gray-500" />
                        </div>
                        <span className="text-xs tracking-[0.2em] uppercase text-gray-400 font-medium">
                          {item.type}
                        </span>
                      </div>
                      <span className="text-xs text-gray-400 whitespace-nowrap">{item.period}</span>
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-1">{item.degree}</h3>
                    <p className="text-sm text-gray-500 mb-2">{item.field}</p>
                    <p className="text-xs tracking-[0.1em] uppercase text-gray-400">{item.institution}</p>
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
