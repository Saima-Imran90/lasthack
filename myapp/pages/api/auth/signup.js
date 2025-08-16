import connect from "../../../lib/mongodb";
import User from "../../../models/User";
import bcrypt from "bcryptjs";

export default async function handler(req, res) {
  try {
    await connect();

    if (req.method !== "POST") return res.status(405).json({ msg: "Method not allowed" });

    const { name, email, password } = req.body;
    if (!name || !email || !password) return res.status(400).json({ msg: "All fields required" });

    const existingUser = await User.findOne({ email });
    if (existingUser) return res.status(400).json({ msg: "Email already registered" });

    const hashedPassword = await bcrypt.hash(password, 10);
    const user = new User({ name, email, password: hashedPassword });
    await user.save();

    res.status(201).json({ msg: "User created successfully" });
  } catch (error) {
    console.error("Signup Error:", error); 
    res.status(500).json({ msg: "Server error" });
  }
}
