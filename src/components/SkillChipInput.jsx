import { useState } from "react";

export default function SkillChipInput({ onChange }) {
  const [input, setInput] = useState("");
  const [skills, setSkills] = useState([]);

  const addSkill = () => {
    if (input.trim() && !skills.includes(input.trim())) {
      const updated = [...skills, input.trim()];
      setSkills(updated);
      onChange(updated);
      setInput("");
    }
  };

  const removeSkill = (skill) => {
    const updated = skills.filter((s) => s !== skill);
    setSkills(updated);
    onChange(updated);
  };

  return (
    <div>
      <label className="block mb-2 font-semibold">Skills</label>
      <div className="flex gap-2 flex-wrap mb-2">
        {skills.map((s, i) => (
          <span
            key={i}
            className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full flex items-center gap-2"
          >
            {s}
            <button
              type="button"
              onClick={() => removeSkill(s)}
              className="text-red-500"
            >
              ✕
            </button>
          </span>
        ))}
      </div>
      <div className="flex gap-2">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Enter a skill"
          className="flex-1 border p-2 rounded"
        />
        <button
          type="button"
          onClick={addSkill}
          className="bg-blue-600 text-white px-3 py-1 rounded-lg"
        >
          Add
        </button>
      </div>
    </div>
  );
}
