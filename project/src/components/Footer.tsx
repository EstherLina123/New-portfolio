export default function Footer() {
  return (
    <footer className="bg-gray-950 py-10 border-t border-gray-800">
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-xs tracking-[0.2em] uppercase text-gray-600">
          Esther Naa Ayorkor Adjetey
        </p>
        <p className="text-xs text-gray-700">
          &copy; {new Date().getFullYear()} &mdash; Human Resource Professional, Ghana
        </p>
        <nav className="flex gap-6">
          {['About', 'Experience', 'Skills', 'Contact'].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="text-xs tracking-[0.1em] uppercase text-gray-600 hover:text-gray-300 transition-colors"
            >
              {item}
            </a>
          ))}
        </nav>
      </div>
    </footer>
  );
}
