import { useEffect, useState } from 'react';

function ContactForm() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (sessionStorage.getItem('contactClosed')) return;
    const timer = setTimeout(() => setIsOpen(true), 60000);
    return () => clearTimeout(timer);
  }, []);

  const handleClose = () => {
    setIsOpen(false);
    sessionStorage.setItem('contactClosed', 'true');
  };

  const inputClass =
    'w-full rounded-md border border-slate-300 p-3 text-slate-800 dark:border-slate-600 dark:bg-slate-700 dark:text-slate-100';

  return (
    <>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="relative w-full max-w-md rounded-xl bg-white p-6 shadow-xl dark:bg-slate-800">
            <button
              type="button"
              onClick={handleClose}
              className="absolute right-4 top-3 text-xl text-slate-500"
            >
              ✕
            </button>
            <h2 className="mb-4 border-b-2 border-slate-800 pb-1 text-2xl font-bold dark:border-slate-300">
              Зворотній зв'язок
            </h2>
            <form
              action="https://formspree.io/f/maqljeob"
              method="POST"
              className="space-y-3"
            >
              <input className={inputClass} type="text" name="name" placeholder="Ім'я" required />
              <input className={inputClass} type="email" name="email" placeholder="Email" required />
              <input className={inputClass} type="tel" name="phone" placeholder="Номер телефону" required />
              <textarea className={inputClass} name="message" placeholder="Ваше повідомлення" rows="4" required />
              <button
                type="submit"
                className="w-full rounded-md bg-slate-800 p-3 font-semibold text-white hover:bg-slate-700"
              >
                Надіслати
              </button>
              <button
                type="button"
                onClick={handleClose}
                className="w-full rounded-md border border-slate-300 p-3 dark:border-slate-600"
              >
                Закрити
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
}

export default ContactForm;