"use client";
import { useState } from "react";

export default function ResumePage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    skills: "",
    github: "",
    education: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Yahan turant alert fire karega
    alert(
      `✅ Resume Saved!\n\n` +
        `👤 Name: ${form.name}\n` +
        `📧 Email: ${form.email}\n` +
        `💡 Skills: ${form.skills}\n` +
        `🐙 GitHub: ${form.github}\n` +
        `🎓 Education: ${form.education}`
    );
  };

  return (
    <div className="flex justify-center mt-10">
      <form
        onSubmit={handleSubmit}
        className="max-w-md w-full space-y-4 border p-6 rounded-lg shadow-lg bg-white"
      >
        <h2 className="text-2xl font-bold text-center">Create Your Resume</h2>

        <input
          type="text"
          name="name"
          placeholder="Name"
          value={form.name}
          onChange={handleChange}
          className="border p-2 w-full rounded"
          required
        />
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          className="border p-2 w-full rounded"
          required
        />
        <input
          type="text"
          name="skills"
          placeholder="Skills (e.g. React, Node.js)"
          value={form.skills}
          onChange={handleChange}
          className="border p-2 w-full rounded"
          required
        />
        <input
          type="text"
          name="github"
          placeholder="GitHub Profile"
          value={form.github}
          onChange={handleChange}
          className="border p-2 w-full rounded"
        />
        <input
          type="text"
          name="education"
          placeholder="Education"
          value={form.education}
          onChange={handleChange}
          className="border p-2 w-full rounded"
        />

        <button
          type="submit"
          className="bg-blue-600 text-white w-full py-2 rounded hover:bg-blue-700"
        >
          Save Resume
        </button>
      </form>
    </div>
  );
}
