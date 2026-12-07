function Header({ theme, onToggleTheme }) {
  return (
    <header className="relative mb-5 rounded-xl bg-slate-800 p-6 text-center text-white shadow-lg">
      <button
        type="button"
        onClick={onToggleTheme}
        className="absolute right-4 top-4 rounded-full border border-slate-300 bg-white px-4 py-2 text-sm text-slate-800"
      >
        {theme === 'light' ? '🌙 Нічний режим' : '☀️ Денний режим'}
      </button>
      <h1 className="text-4xl font-bold tracking-wide">Soloha Anastasia</h1>
      <p className="mt-1 text-lg italic text-slate-300">Student</p>
    </header>
  );
}

export default Header;