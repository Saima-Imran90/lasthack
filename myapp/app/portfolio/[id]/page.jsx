import connect from "../../../lib/mongodb";
import User from "../../../models/User";

export default async function PortfolioPage({ params }) {
  await connect();
  const user = await User.findById(params.id);
  if (!user) return <p>User not found</p>;

  const { resume } = user;

  return (
    <div className="max-w-3xl mx-auto p-6 bg-white rounded shadow-md mt-8">
      <h1 className="text-4xl font-bold mb-2">{resume.name}</h1>
      <p className="text-gray-600 mb-4">{resume.email}</p>

      <h2 className="text-2xl font-semibold mt-4">Education</h2>
      <p>{resume.education}</p>

      <h2 className="text-2xl font-semibold mt-4">Experience</h2>
      <p>{resume.experience}</p>

      <h2 className="text-2xl font-semibold mt-4">Skills</h2>
      <p>{resume.skills}</p>

      <h2 className="text-2xl font-semibold mt-4">Projects</h2>
      <p>{resume.projects}</p>
    </div>
  );
}
