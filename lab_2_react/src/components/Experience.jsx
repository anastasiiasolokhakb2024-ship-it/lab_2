import Entry from './Entry';

function Experience() {
  return (
    <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-md transition duration-300 dark:border-slate-700 dark:bg-slate-800">
      <h2 className="mb-3 border-b-2 border-slate-800 pb-1 text-2xl font-bold text-slate-800 dark:border-slate-300 dark:text-slate-100">
        Work Experience
      </h2>
      <Entry
        title="Student at Lviv Polytechnic National University"
        details="02.09.2024 – Present"
      />
    </section>
  );
}

export default Experience;