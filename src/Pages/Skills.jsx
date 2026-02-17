import React from 'react';

const skills = [
  "HTML", "CSS", "JavaScript", "React", "Python",
  "Excel", "Canva", "AI Tools", "Communication"
];

const Skills = () => (
  <section>
    <h2 className="red">Skills</h2>
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))", gap: "20px" }}>
      {skills.map(s => <div key={s} style={{ background: "#1f1f1f", padding: "15px" }}>{s}</div>)}
    </div>
  </section>
);

export default Skills;
