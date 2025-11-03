import React, { useState } from "react";

/*
  SkillSelect.jsx
  - Simple skill selector component:
    * dropdown of common skills
    * radio buttons for proficiency
    * 'Add skill' button
  - Props:
    selectedSkills: [{name, level}]
    onAddSkill: (skillObj) => void
    onRemove: (idx) => void (optional)
*/

const SKILLS = [
  "JavaScript", "TypeScript", "React", "Node.js", "Express",
  "Python", "Django", "Flask", "Java", "Spring",
  "C++", "C", "Go", "Kotlin", "Swift",
  "Flutter", "Dart", "SQL", "MongoDB", "Redis",
  "HTML", "CSS", "Tailwind", "AWS", "Docker",
];

const LEVELS = ["beginner", "intermediate", "advanced"];

export default function SkillSelect({ selectedSkills = [], onAddSkill = () => {}, onRemove = () => {} }) {
  const [skill, setSkill] = useState("");
  const [level, setLevel] = useState(LEVELS[1]); // default intermediate

  const add = () => {
    if (!skill) {
      alert("Choose a skill first");
      return;
    }
    if (selectedSkills.find((s) => s.name.toLowerCase() === skill.toLowerCase())) {
      alert("Skill already chosen");
      return;
    }
    onAddSkill({ name: skill, level });
    setSkill("");
    setLevel(LEVELS[1]);
  };

  return (
    <div>
      <div className="row">
        <select value={skill} onChange={(e) => setSkill(e.target.value)}>
          <option value="">Choose skill...</option>
          {SKILLS.map((s) => <option value={s} key={s}>{s}</option>)}
        </select>

        <select value={level} onChange={(e) => setLevel(e.target.value)}>
          {LEVELS.map((L) => <option value={L} key={L}>{L[0].toUpperCase() + L.slice(1)}</option>)}
        </select>

        <button type="button" className="btn-primary" onClick={add}>Add</button>
      </div>
    </div>
  );
}
