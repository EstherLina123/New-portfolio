import { useEffect, useRef } from 'react';
import { ArrowDown } from 'lucide-react';

export default function Hero() {
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const el = imgRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) el.classList.add('opacity-100', 'translate-y-0');
      },
      { threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center bg-gray-950 overflow-hidden"
    >
      {/* Subtle grid texture */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.8) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.8) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }}
      />

      <div className="relative max-w-6xl mx-auto px-6 py-32 grid md:grid-cols-2 gap-16 items-center w-full">
        {/* Text */}
        <div className="order-2 md:order-1 animate-fade-in">
          <p className="text-gray-400 text-xs tracking-[0.3em] uppercase mb-6">
            Human Resource Professional &mdash; Ghana
          </p>
          <h1 className="text-white font-light text-5xl md:text-6xl lg:text-7xl leading-[1.1] mb-6">
            Esther Naa<br />
            <span className="font-semibold">Ayorkor</span><br />
            Adjetey
          </h1>
          <p className="text-gray-400 text-sm leading-relaxed max-w-md mb-4">
            Human Resource Management Graduate | Employee Development &amp; Organizational Growth Enthusiast
          </p>
          <p className="text-gray-500 text-sm leading-[1.8] max-w-md mb-10">
            Passionate about employee development, workplace well-being, organizational growth, leadership, HR analytics, and modern HR practices.
          </p>
          <div className="flex flex-wrap gap-4">
            <a
              href="#about"
              className="text-xs tracking-[0.2em] uppercase font-medium bg-white text-gray-900 px-6 py-3 hover:bg-gray-200 transition-colors duration-300"
            >
              View Profile
            </a>
            <a
              href="#contact"
              className="text-xs tracking-[0.2em] uppercase font-medium border border-gray-600 text-gray-300 px-6 py-3 hover:border-gray-300 hover:text-white transition-colors duration-300"
            >
              Get In Touch
            </a>
          </div>
        </div>

        {/* Image */}
        <div className="order-1 md:order-2 flex justify-center md:justify-end">
          <div className="relative">
            <div className="absolute -inset-4 border border-gray-700 opacity-40" />
            <div className="absolute -inset-8 border border-gray-800 opacity-20" />
            <img
              ref={imgRef}
              src="/Esther.jpg"
              alt="Esther Naa Ayorkor Adjetey"
              className="w-64 h-80 md:w-80 md:h-96 object-cover object-top grayscale contrast-110 opacity-0 translate-y-4 transition-all duration-1000 ease-out"
            />
          </div>
        </div>
      </div>

      {/* Scroll cue */}
      <a
        href="#about"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-gray-600 hover:text-gray-300 transition-colors animate-bounce"
        aria-label="Scroll down"
      >
        <ArrowDown size={18} />
      </a>
    </section>
  );
}
