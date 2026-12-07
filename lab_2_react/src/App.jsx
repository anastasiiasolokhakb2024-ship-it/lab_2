import { useEffect, useState } from 'react';
import Header from './components/Header';
import Contact from './components/Contact';
import Summary from './components/Summary';
import Experience from './components/Experience';
import Education from './components/Education';
import Skills from './components/Skills';
import Reviews from './components/Reviews';
import ContactForm from './components/ContactForm';
import Footer from './components/Footer';

function App() {
  const [theme, setTheme] = useState('light');

  useEffect(() => {
    const hour = new Date().getHours();
    setTheme(hour >= 7 && hour < 21 ? 'light' : 'dark');
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
  }, [theme]);

  const toggleTheme = () => setTheme(theme === 'light' ? 'dark' : 'light');

  return (
    <div className="min-h-screen bg-slate-100 p-5 font-sans text-slate-800 dark:bg-slate-900 dark:text-slate-100">
      <Header theme={theme} onToggleTheme={toggleTheme} />
      <main className="grid grid-cols-1 gap-5 md:grid-cols-2">
        <Contact />
        <Summary />
        <Experience />
        <Education />
        <Skills />
        <Reviews />
      </main>
      <Footer />
      <ContactForm />
    </div>
  );
}

export default App;