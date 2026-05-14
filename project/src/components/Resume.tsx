import FadeIn from './FadeIn';
import { Download } from 'lucide-react';

export default function Resume() {
  return (
    <section className="py-20 bg-gray-950">
      <div className="max-w-6xl mx-auto px-6">
        <FadeIn>
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            <div>
              <p className="text-xs tracking-[0.3em] uppercase text-gray-500 mb-3">06 / Resume</p>
              <h2 className="text-3xl font-light text-white leading-tight">
                Download My <span className="font-semibold">CV</span>
              </h2>
              <p className="text-gray-400 text-sm mt-3 max-w-md leading-relaxed">
                A comprehensive overview of my education, experience, skills, and professional background in Human Resource Management.
              </p>
            </div>
            <a
              href="#"
              onClick={(e) => e.preventDefault()}
              className="flex items-center gap-3 bg-white text-gray-900 px-8 py-4 text-xs tracking-[0.2em] uppercase font-semibold hover:bg-gray-200 transition-colors duration-300 shrink-0 group"
            >
              <Download size={14} className="group-hover:-translate-y-0.5 transition-transform duration-300" />
              Download CV
            </a>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
