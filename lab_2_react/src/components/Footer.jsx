import { useEffect, useState } from 'react';

function Footer() {
  const [info, setInfo] = useState({});

  useEffect(() => {
    localStorage.setItem('os', navigator.platform);
    localStorage.setItem('browser', navigator.userAgent);
    localStorage.setItem('language', navigator.language);
    localStorage.setItem('screen', `${screen.width}x${screen.height}`);
    localStorage.setItem('cookies', String(navigator.cookieEnabled));

    const data = {};
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      data[key] = localStorage.getItem(key);
    }
    setInfo(data);
  }, []);

  return (
    <footer className="mt-6 space-y-1 break-words text-center text-sm text-slate-500 dark:text-slate-400">
      {Object.entries(info).map(([key, value]) => (
        <p key={key}>
          <strong>{key}:</strong> {value}
        </p>
      ))}
    </footer>
  );
}

export default Footer;