import FadeIn from './FadeIn';
import { TrendingUp, Heart, BarChart2, Users, Star, Zap } from 'lucide-react';

const interests = [
  { icon: Users, title: 'Employee Development', desc: 'Empowering individuals through structured growth and learning opportunities.' },
  { icon: TrendingUp, title: 'Organizational Growth', desc: 'Building sustainable frameworks that scale performance and culture.' },
  { icon: Heart, title: 'Workplace Well-being', desc: 'Fostering environments where people feel valued, safe, and motivated.' },
  { icon: BarChart2, title: 'HR Analytics', desc: 'Leveraging data to inform strategic people decisions and outcomes.' },
  { icon: Star, title: 'Leadership Development', desc: 'Cultivating the next generation of purposeful, empathetic leaders.' },
  { icon: Zap, title: 'Talent Management', desc: 'Identifying, nurturing, and retaining exceptional talent effectively.' },
];

export default function Interests() {
  return (
    <section id="interests" className="py-28 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <FadeIn>
          <div className="text-center mb-16">
            <p className="text-xs tracking-[0.3em] uppercase text-gray-400 mb-4">05 / Interests</p>
            <h2 className="text-4xl font-light text-gray-900">
              Professional <span className="font-semibold">Interests</span>
            </h2>
          </div>
        </FadeIn>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {interests.map((item, i) => (
            <FadeIn key={item.title} delay={i * 80}>
              <div className="border border-gray-100 p-8 hover:border-gray-300 hover:shadow-sm transition-all duration-300 group h-full">
                <div className="w-10 h-10 border border-gray-200 flex items-center justify-center mb-6 group-hover:border-gray-500 transition-colors">
                  <item.icon size={16} className="text-gray-500 group-hover:text-gray-800 transition-colors" />
                </div>
                <h3 className="text-sm font-semibold text-gray-900 mb-3 tracking-wide">{item.title}</h3>
                <p className="text-sm text-gray-500 leading-[1.8]">{item.desc}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
