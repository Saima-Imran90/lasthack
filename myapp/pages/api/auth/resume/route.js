import { NextResponse } from "next/server";

export async function POST(req) {
  try {
    const body = await req.json();
    const { name, email, skills, github, education } = body;

    return NextResponse.json({
      success: true,
      data: { name, email, skills, github, education },
    });
  } catch (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
