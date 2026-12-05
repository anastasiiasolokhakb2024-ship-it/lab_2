function Contact() {
  return (
    <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-md transition duration-300 hover:-translate-y-1 hover:shadow-xl">
      <h2 className="mb-3 border-b-2 border-slate-800 pb-1 text-2xl font-bold text-slate-800">
        Contact Information
      </h2>
      <ul className="list-disc space-y-1 pl-5">
        <li>
          Email:{' '}
          <a
            href="mailto:anastasiia.solokha.kb.2024@lpnu.ua"
            className="font-semibold text-blue-600 hover:text-blue-800 hover:underline"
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