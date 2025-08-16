"use client";
import { useState } from "react";

export default function Resume() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    skills: "",
    github: "",
    education: "",
  });

  // input change
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // submit button
  const handleSubmit = (e) => {
    e.preventDefault();

    // ✅ Alert box me data show karega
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
          name="name"
          placeholder="Name"
          value={form.name}
          onChange={handleChange}
          className="border p-2 w-full rounded"
          required
        />
        <input
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          className="border p-2 w-full rounded"
          required
        />
        <input
          name="skills"
          placeholder="Skills (e.g. React, Node.js)"
          value={form.skills}
          onChange={handleChange}
          className="border p-2 w-full rounded"
          required
        />
        <input
          name="github"
          placeholder="GitHub Profile"
          value={form.github}
          onChange={handleChange}
          className="border p-2 w-full rounded"
        />
        <input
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
