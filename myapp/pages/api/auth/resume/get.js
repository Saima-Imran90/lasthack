import connect from "../../../lib/mongodb";
import Resume from "../../../models/Resume";

export default async function handler(req, res) {
  await connect();

  if (req.method === "GET") {
    const { userId } = req.query;
    try {
      const resume = await Resume.findOne({ userId });
      res.status(200).json({ success: true, resume });
    } catch (err) {
      res.status(500).json({ success: false, message: err.message });
    }
  } else {
    res.status(405).json({ success: false, message: "Method not allowed" });
  }
}
