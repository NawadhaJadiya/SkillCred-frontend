import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import SkillSelect from "./SkillSelect";
import Dialog from "../../components/Dialog/Dialog";
import "./ProfileForm.css";   

/*
  ProfileForm.jsx
  - Multi-step profile form matching your userModel & userScheme
  - Steps: Personal | Links | Education | Projects | Skills | Experience | Review
*/

const domains = [
  "Tech",
  "Desgin",
  "Marketing",
  "Finance",
  "HR",
  "Management",
];

export default function ProfileForm() {
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    linkedIn: "",
    github: "",
    leetcode: "",
    drive: "",
    // role is an array of strings in your DB model -> allow multi-select
    domain: "",
    education: [],
    projects: [],
    skills: [], // { name, level }
    experience: [],
    is_verified: false,
  });

  const steps = [
    "Personal",
    "Links",
    "Education",
    "Projects",
    "Skills",
    "Experience",
    "Review",
  ];

  const updateField = (key, value) =>
    setFormData((prev) => ({ ...prev, [key]: value }));

  const addItem = (key, item) =>
    setFormData((p) => ({ ...p, [key]: [...(p[key] || []), item] }));
  const updateItem = (key, idx, item) =>
    setFormData((p) => ({ ...p, [key]: p[key].map((v, i) => (i === idx ? item : v)) }));
  const removeItem = (key, idx) =>
    setFormData((p) => ({ ...p, [key]: p[key].filter((_, i) => i !== idx) }));

  const toggleDomain = (domain) => {
  setFormData((prev) => ({
    ...prev,
    domain: domain, 
  }));
};

  const [dialogState, setDialogState] = useState({
    isOpen: false,
    title: "",
    message: "",
    type: "info"
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const showDialog = (title, message, type = "info") => {
    setDialogState({
      isOpen: true,
      title,
      message,
      type
    });
  };

  const closeDialog = () => {
    setDialogState({
      isOpen: false,
      title: "",
      message: "",
      type: "info"
    });
  };

  const handleSubmit = async(e) => {
    e.preventDefault();
    
    if (isSubmitting) return; // Prevent double submission
    setIsSubmitting(true);

    // Basic frontend enforcement for DB non-nullables:
    if (!formData.name || !formData.email || !formData.phone || !formData.password) {
      showDialog("Validation Error", "Please fill required personal information (name, email, phone, password).", "error");
      setStep(0);
      setIsSubmitting(false);
      return;
    }
    if (!formData.domain) {
      showDialog("Validation Error", "Please choose at least one domain.", "error");
      setStep(0);
      setIsSubmitting(false);
      return;
    }
    if (!formData.linkedIn || !formData.github || !formData.leetcode) {
      showDialog("Validation Error", "Please provide LinkedIn, GitHub and LeetCode links (required).", "error");
      setStep(1);
      setIsSubmitting(false);
      return;
    }

    if(formData.education.length === 0) {
      showDialog("Validation Error", "Please add at least one education.", "error");
      setStep(2);
      setIsSubmitting(false);
      return;
    }

    if(formData.skills.length === 0) {
      showDialog("Validation Error", "Please add at least one skill.", "error");
      setStep(4);
      setIsSubmitting(false);
      return;
    }

    const payload = {
      name: formData.name,
      email: formData.email,
      phone: Number(formData.phone || 0),
      password: formData.password,
      linkedIn: formData.linkedIn,
      github: formData.github,
      leetcode: formData.leetcode,
      drive: formData.drive || null,
      domain: formData.domain, 
      education: formData.education.map((e) => ({
        degree: e.degree || "",
        branch: e.branch || "",
        institution: e.institution || "",
        year_of_completion: e.year_of_completion ? Number(e.year_of_completion) : 0,
        cgpa: e.cgpa ? Number(e.cgpa) : 0,
      })),
      projects: formData.projects.map((p) => ({
        title: p.title || "",
        link: p.link || "",
        description: p.description || "",
        technologies: Array.isArray(p.technologies)
          ? p.technologies
          : (p.technologies || "").split(",").map((t) => t.trim()).filter(Boolean),
      })),
      skills: formData.skills.map((s) => ({ name: s.name, level: s.level })),
      experience: formData.experience.map((x) => ({
        title: x.title || "",
        company: x.company || "",
        currently_working: Boolean(x.currently_working),
        start_date: x.start_date || "",
        end_date: x.end_date || "",
        description: x.description || "",
        role: x.role || "",
      })),
      is_verified: Boolean(formData.is_verified),
    };
    
    try {
      const res = await axios.post("http://127.0.0.1:8000/users", payload, {
        headers: {
          "Content-Type": "application/json",
        },
      });

      showDialog("Success!", "Profile created successfully! You can now log in with your credentials.", "success");
      console.log("✅ User created:", res.data);
      
      // Reset form after successful submission
      setTimeout(() => {
        setFormData({
          name: "",
          email: "",
          phone: "",
          password: "",
          linkedIn: "",
          github: "",
          leetcode: "",
          drive: "",
          domain: "",
          education: [],
          projects: [],
          skills: [],
          experience: [],
          is_verified: false,
        });
        setStep(0);
        setIsSubmitting(false);
        navigate("/user/interview");
      }, 2000);

      localStorage.setItem("token", res.data.access_token);
      localStorage.setItem("email", res.data.email);
      localStorage.setItem("isUser", res.data.is_user);
      localStorage.setItem("user", JSON.stringify(response.data.user));
      
    } catch (err) {
      const errorMessage = err.response?.data?.detail || err.response?.data?.message || err.message || "An unexpected error occurred.";
      showDialog("Error", `Failed to create profile: ${errorMessage}`, "error");
      console.error("❌ Error creating user:", err.response?.data || err.message);
      setIsSubmitting(false);
    }
};
  return (
    <>
      <Dialog
        isOpen={dialogState.isOpen}
        onClose={closeDialog}
        title={dialogState.title}
        message={dialogState.message}
        type={dialogState.type}
      />
      
    <div className="profile-container">
        <h2>Create Your Profile</h2>

      <div className="stepper">
        {steps.map((label, i) => (
          <div key={label} className={`step ${i === step ? "active" : i < step ? "done" : ""}`}>
            <span className="step-index">{i + 1}</span>
            <span className="step-label">{label}</span>
          </div>
        ))}
      </div>

      <form onSubmit={handleSubmit} className="profile-form">
        {/* Step 0: Personal */}
        {step === 0 && (
          <section>
        <input
          type="text"
              placeholder="Full Name *"
          value={formData.name}
              onChange={(e) => updateField("name", e.target.value)}
              required
            />
            <input
              type="email"
              placeholder="Email *"
              value={formData.email}
              onChange={(e) => updateField("email", e.target.value)}
          required
        />
        <input
              type="tel"
              placeholder="Phone *"
              value={formData.phone}
              onChange={(e) => updateField("phone", e.target.value)}
          required
        />
        <input
              type="password"
              placeholder="Password *"
              value={formData.password}
              onChange={(e) => updateField("password", e.target.value)}
          required
        />

            <div className="section-header">
              <label>Domain (choose one) *</label>
            </div>

            <div className="domain-list">
              {/* simple dropdown-like UI using checkboxes */}
              {domains.map((r) => (
                <label key={r} className={`domain-item ${formData.domain.includes(r) ? "selected" : ""}`}>
                  <input
                    type="checkbox"
                    checked={formData.domain.includes(r)}
                    onChange={() => toggleDomain(r)}
                  />
                  <span>{r}</span>
                </label>
              ))}
            </div>
          </section>
        )}

        {/* Step 1: Links */}
        {step === 1 && (
          <section>
            <input
              type="url"
              placeholder="LinkedIn URL *"
              value={formData.linkedIn}
              onChange={(e) => updateField("linkedIn", e.target.value)}
              required
            />
            <input
              type="url"
              placeholder="GitHub URL *"
              value={formData.github}
              onChange={(e) => updateField("github", e.target.value)}
              required
            />
            <input
              type="url"
              placeholder="LeetCode URL *"
              value={formData.leetcode}
              onChange={(e) => updateField("leetcode", e.target.value)}
              required
            />
            <input
              type="url"
              placeholder="Drive (resume/portfolio) URL (optional)"
              value={formData.drive}
              onChange={(e) => updateField("drive", e.target.value)}
            />
          </section>
        )}

        {/* Step 2: Education */}
        {step === 2 && (
          <section className="repeatable">
            <RepeatList
              title="Education"
              items={formData.education}
              onAdd={() =>
                addItem("education", {
                  degree: "",
                  branch: "",
                  institution: "",
                  year_of_completion: "",
                  cgpa: "",
                })
              }
              renderItem={(item, i) => (
                <div className="card" key={`edu-${i}`}>
                  <input
                    placeholder="Degree"
                    value={item.degree}
                    onChange={(e) => updateItem("education", i, { ...item, degree: e.target.value })}
                  />
                  <input
                    placeholder="Branch"
                    value={item.branch}
                    onChange={(e) => updateItem("education", i, { ...item, branch: e.target.value })}
                  />
                  <input
                    placeholder="Institution"
                    value={item.institution}
                    onChange={(e) => updateItem("education", i, { ...item, institution: e.target.value })}
                  />
                  <div className="row">
                    <input
                      type="number"
                      placeholder="Year of completion"
                      value={item.year_of_completion}
                      onChange={(e) => updateItem("education", i, { ...item, year_of_completion: e.target.value })}
                    />
                    <input
                      type="number"
                      step="0.01"
                      placeholder="CGPA"
                      value={item.cgpa}
                      onChange={(e) => updateItem("education", i, { ...item, cgpa: e.target.value })}
                    />
                  </div>
                  <button type="button" className="btn-remove" onClick={() => removeItem("education", i)}>
                    Remove
                  </button>
                </div>
              )}
            />
          </section>
        )}

        {/* Step 3: Projects */}
        {step === 3 && (
          <section className="repeatable">
            <RepeatList
              title="Projects"
              items={formData.projects}
              onAdd={() => addItem("projects", { title: "", link: "", description: "", technologies: [] })}
              renderItem={(item, i) => (
                <div className="card" key={`proj-${i}`}>
                  <input placeholder="Title" value={item.title} onChange={(e) => updateItem("projects", i, { ...item, title: e.target.value })} />
                  <input placeholder="Link" value={item.link} onChange={(e) => updateItem("projects", i, { ...item, link: e.target.value })} />
                  <textarea placeholder="Description" value={item.description} onChange={(e) => updateItem("projects", i, { ...item, description: e.target.value })} />
        <input
                    placeholder="Technologies (comma separated)"
                    value={Array.isArray(item.technologies) ? item.technologies.join(", ") : item.technologies}
                    onChange={(e) => updateItem("projects", i, { ...item, technologies: e.target.value })}
                  />
                  <button type="button" className="btn-remove" onClick={() => removeItem("projects", i)}>
                    Remove
                  </button>
                </div>
              )}
            />
          </section>
        )}

        {/* Step 4: Skills */}
        {step === 4 && (
          <section>
            <SkillSelect
              selectedSkills={formData.skills}
              onAddSkill={(s) => addItem("skills", s)}
              onRemove={(idx) => removeItem("skills", idx)}
            />

            <div className="hint">Selected skills (and proficiency) appear below.</div>

            <div className="cards" style={{ marginTop: 12 }}>
              {formData.skills.length === 0 ? (
                <div className="empty">No skills chosen yet.</div>
              ) : (
                formData.skills.map((s, i) => (
                  <div className="card" key={`skill-${i}`}>
                    <div><strong>{s.name}</strong></div>
                    <div>Level: {s.level}</div>
                    <button type="button" className="btn-remove" onClick={() => removeItem("skills", i)}>Remove</button>
                  </div>
                ))
              )}
            </div>
          </section>
        )}

        {/* Step 5: Experience */}
        {step === 5 && (
          <section className="repeatable">
            <RepeatList
              title="Experience"
              items={formData.experience}
              onAdd={() => addItem("experience", { title: "", company: "", role: "", currently_working: false, start_date: "", end_date: "", description: "" })}
              renderItem={(item, i) => (
                <div className="card" key={`exp-${i}`}>
                  <input placeholder="Title" value={item.title} onChange={(e) => updateItem("experience", i, { ...item, title: e.target.value })} />
                  <input placeholder="Company" value={item.company} onChange={(e) => updateItem("experience", i, { ...item, company: e.target.value })} />
                  <input placeholder="Role" value={item.role} onChange={(e) => updateItem("experience", i, { ...item, role: e.target.value })} />
                  <label className="checkbox">
                    <input type="checkbox" checked={Boolean(item.currently_working)} onChange={(e) => updateItem("experience", i, { ...item, currently_working: e.target.checked })} />
                    Currently working
                  </label>
                  <div className="row">
                    <input type="date" placeholder="Start date" value={item.start_date} onChange={(e) => updateItem("experience", i, { ...item, start_date: e.target.value })} />
                    <input type="date" placeholder="End date" value={item.end_date} onChange={(e) => updateItem("experience", i, { ...item, end_date: e.target.value })} disabled={Boolean(item.currently_working)} />
                  </div>
                  <textarea placeholder="Description" value={item.description} onChange={(e) => updateItem("experience", i, { ...item, description: e.target.value })} />
                  <button type="button" className="btn-remove" onClick={() => removeItem("experience", i)}>Remove</button>
                </div>
              )}
            />
          </section>
        )}

        {/* Step 6: Review */}
        {step === 6 && (
          <section className="review">
            <h3>Review before submit</h3>
            <pre>{JSON.stringify(formData, null, 2)}</pre>
          </section>
        )}

        <div className="wizard-nav">
          <button type="button" className="btn-outline" disabled={step === 0} onClick={() => setStep((s) => s - 1)}>
            Back
          </button>

          {step < steps.length - 1 ? (
            <button type="button" className="btn-primary" onClick={() => setStep((s) => s + 1)}>
              Next
            </button>
          ) : (
            <button type="submit" className="btn-primary" disabled={isSubmitting}>
              {isSubmitting ? "Creating Profile..." : "Submit"}
            </button>
          )}
        </div>
      </form>
      </div>
    </>
  );
}

/* RepeatList helper - keeps single-file simplicity */
function RepeatList({ title, items, onAdd, renderItem }) {
  return (
    <div>
      <div className="section-header">
        <h3>{title}</h3>
        <button type="button" className="btn-outline" onClick={onAdd}>+ Add</button>
      </div>

      <div className="cards">
        {items && items.length > 0 ? items.map(renderItem) : <div className="empty">No entries yet.</div>}
      </div>
    </div>
  );
}
