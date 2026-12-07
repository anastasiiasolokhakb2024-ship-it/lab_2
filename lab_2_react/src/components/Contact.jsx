function Contact() {
  return (
    <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-md transition duration-300 dark:border-slate-700 dark:bg-slate-800">
      <h2 className="mb-3 border-b-2 border-slate-800 pb-1 text-2xl font-bold text-slate-800 dark:border-slate-300 dark:text-slate-100">
        Contact Information
      </h2>
      <ul className="list-disc space-y-1 pl-5">
        <li>
          Email:{' '}
          <a
            href="mailto:anastasiia.solokha.kb.2024@lpnu.ua"
            className="font-semibold text-blue-600 hover:text-blue-800 hover:underline dark:text-blue-400 dark:hover:text-blue-300"
          >
            anastasiia.solokha.kb.2024@lpnu.ua
          </a>
        </li>
        <li>Phone: +380987144386</li>
      </ul>
    </section>
  );
}

export default Contact;