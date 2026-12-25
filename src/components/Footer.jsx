const Footer = ({ onOpenPalette }) => (
  <footer className="animate-fade-in-slow border-t border-cyan-500/10 bg-black text-white">
    <div className="mx-auto max-w-7xl px-6 py-10">
      <div className="flex flex-col items-center gap-4 text-center">
        <p className="text-sm uppercase tracking-[0.3em] text-cyan-400/80">Kheang Ladet</p>
        <p className="max-w-xl text-sm text-zinc-400">Frontend developer based in Phnom Penh, building clean and responsive web interfaces.</p>
        <div className="flex flex-wrap items-center justify-center gap-5 pt-1">
          <a href="#work" className="text-sm text-cyan-200 transition duration-300 hover:-translate-y-0.5 hover:text-cyan-400">Projects</a>
          <a href="#pac-demo" className="text-sm text-cyan-200 transition duration-300 hover:-translate-y-0.5 hover:text-cyan-400">PAC Demo</a>
          <a href="#contact" className="text-sm text-cyan-200 transition duration-300 hover:-translate-y-0.5 hover:text-cyan-400">Contact</a>
          <a href="https://github.com/Kheangladet" target="_blank" rel="noopener noreferrer" className="text-sm text-cyan-200 transition duration-300 hover:-translate-y-0.5 hover:text-cyan-400">GitHub</a>
          <a href="https://www.facebook.com/soladet.kheang/" target="_blank" rel="noopener noreferrer" className="text-sm text-cyan-200 transition duration-300 hover:-translate-y-0.5 hover:text-cyan-400">Facebook</a>
          <a href="https://www.linkedin.com/in/kheang-ladet" target="_blank" rel="noopener noreferrer" className="text-sm text-cyan-200 transition duration-300 hover:-translate-y-0.5 hover:text-cyan-400">LinkedIn</a>
          <a href="mailto:kheangladet702@gmail.com" className="text-sm text-cyan-200 transition duration-300 hover:-translate-y-0.5 hover:text-cyan-400">Email</a>
        </div>
        {onOpenPalette && (
          <button
            type="button"
            onClick={onOpenPalette}
            className="mt-1 text-xs text-cyan-400/75 hover:text-cyan-300 transition duration-200 cursor-pointer"
          >
            Tip: Press Ctrl + K for quick HR actions
          </button>
        )}
      </div>
      <p className="mt-8 text-center text-sm text-zinc-500">© {new Date().getFullYear()} Kheang Ladet. Built with React &amp; Tailwind CSS.</p>
    </div>
  </footer>
);

export default Footer;
