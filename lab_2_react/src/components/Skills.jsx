function Skills() {
  const skills = [
    {
      id: 1,
      label: 'Technical Skills',
      text: 'I can work in Word, PowerPoint, Excel. I have basic knowledge of Python and the C language.',
    },
    {
      id: 2,
      label: 'Soft Skills',
      text: 'Communication, Teamwork, Problem-solving',
    },
  ];

  return (
    <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-md transition duration-300 dark:border-slate-700 dark:bg-slate-800">
      <h2 className="mb-3 border-b-2 border-slate-800 pb-1 text-2xl font-bold text-slate-800 dark:border-slate-300 dark:text-slate-100">
        Skills
      </h2>
      <ul className="list-disc space-y-1 pl-5">
        {skills.map((skill) => (
          <li key={skill.id}>
            <span className="font-semibold">{skill.label}:</span> {skill.text}
          </li>
        ))}
      </ul>
    </section>
  );
}

export default Skills;