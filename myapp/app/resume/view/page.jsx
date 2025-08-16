"use client";
import { useEffect, useState } from "react";

export default function ViewResume() {
  const [resume, setResume] = useState(null);

  useEffect(() => {
    const fetchResume = async () => {
      const res = await fetch("/api/resume/get?userId=12345"); // 👈 same userId
      const data = await res.json();
      if (data.success) {
        setResume(data.resume.resumeData);
      }
    };
    fetchResume();
  }, []);

  if (!resume) return <p className="text-center mt-10">Loading Resume...</p>;

  return (
    <div className="p-8 max-w-2xl mx-auto border rounded-lg shadow-lg bg-white">
      <h1 className="text-3xl font-bold mb-2">{resume.name}</h1>
      <p className="text-gray-600 mb-4">{resume.email}</p>
      <h2 className="text-xl font-semibold">Skills</h2>
      <p className="mb-4">{resume.skills}</p>
      <h2 className="text-xl font-semibold">GitHub</h2>
      <a href={resume.github} target="_blank" className="text-blue-600 underline mb-4 block">
        {resume.github}
      </a>
      <h2 className="text-xl font-semibold">Education</h2>
      <p>{resume.education}</p>
    </div>
  );
}
