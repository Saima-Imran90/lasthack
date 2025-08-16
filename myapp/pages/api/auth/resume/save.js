export default function handler(req, res) {
  if (req.method === "POST") {
    const { name, email, skills, github, education } = req.body;

    return res.status(200).json({
      success: true,
      data: { name, email, skills, github, education },
    });
  } else {
    res.status(405).json({ error: "Method not allowed" });
  }
}
