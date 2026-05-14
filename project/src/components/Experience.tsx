import FadeIn from './FadeIn';
import { Briefcase } from 'lucide-react';

const experience = [
  {
    role: 'Office Assistant',
    department: 'Quality Assurance Office',
    company: 'Ghana Christian University',
    period: '2024 – 2025',
    duties: [
      'Data collection and reporting support',
      'Documentation and filing systems management',
      'Meeting coordination and minute taking',
    ],
  },
  {
    role: 'Sales & Customer Service Officer',
    department: '',
    company: 'Enyonam Enterprise',
    period: '2016 – 2021',
    duties: [
      'Customer service excellence and client relations',
      'Inventory management and stock control',
      'Sales coordination and product organization',
    ],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="py-28 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <FadeIn>
          <div className="grid md:grid-cols-12 gap-12">
            <div className="md:col-span-4">
              <p className="text-xs tracking-[0.3em] uppercase text-gray-400 mb-4">03 / Experience</p>
              <h2 className="text-4xl font-light text-gray-900 leading-tight">
                Work<br /><span className="font-semibold">History</span>
              </h2>
            </div>

            <div className="md:col-span-8">
              {/* Timeline */}
              <div className="relative">
                <div className="absolute left-4 top-0 bottom-0 w-px bg-gray-100" />

                <div className="flex flex-col gap-12">
                  {experience.map((job, i) => (
                    <FadeIn key={job.company + job.role} delay={i * 120}>
                      <div className="relative pl-14">
                        {/* Dot */}
                        <div className="absolute left-0 top-1 w-8 h-8 border border-gray-200 bg-white flex items-center justify-center">
                          <Briefcase size={13} className="text-gray-500" />
                        </div>

                        <div className="mb-2 flex flex-wrap items-baseline gap-3">
                          <h3 className="text-lg font-semibold text-gray-900">{job.role}</h3>
                          {job.department && (
                            <span className="text-xs text-gray-400">{job.department}</span>
                          )}
                        </div>
                        <p className="text-sm text-gray-500 mb-1">{job.company}</p>
                        <p className="text-xs tracking-[0.1em] uppercase text-gray-400 mb-5">{job.period}</p>

                        <ul className="flex flex-col gap-2">
                          {job.duties.map((d) => (
                            <li key={d} className="flex items-start gap-3 text-sm text-gray-600 leading-relaxed">
                              <span className="mt-2 w-1 h-1 rounded-full bg-gray-400 shrink-0" />
                              {d}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </FadeIn>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
