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
    <section>
      <h2>Skills</h2>
      <ul>
        {skills.map((skill) => (
          <li key={skill.id}>
            {skill.label}: {skill.text}
          </li>
        ))}
      </ul>
    </section>
  );
}

export default Skills;