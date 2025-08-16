export default function PortfolioCard({ resume }) {
  return (
    <div className="border rounded shadow p-4 mt-4 bg-white">
      <h2 className="text-2xl font-bold">{resume.name}</h2>
      <p className="text-gray-600">{resume.email}</p>
      <p><strong>Education:</strong> {resume.education}</p>
      <p>
        <strong>GitHub:</strong>{" "}
        <a href={resume.github} target="_blank" className="text-blue-500">
          {resume.github}
        </a>
      </p>
      <p>
        <strong>Skills:</strong>{" "}
        {resume.skills && resume.skills.join(", ")}
      </p>
    </div>
  );
}
