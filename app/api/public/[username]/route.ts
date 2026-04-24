import { connectDB } from "@/lib/db";
import User from "@/models/User";
import LinkModel from "@/models/Link";
import { NextResponse } from "next/server";

export async function GET(
  req: Request,
  context: { params: Promise<{ username: string }> }
) {
  try {
    await connectDB();
    const { username } = await context.params;

    if (!username) {
      return NextResponse.json(
        { error: "Invalid username" },
        { status: 400 }
      );
    }
    const user = await User.findOne({
      username: username.toLowerCase(),
    }).select("-password -email");

    if (!user) {
      return NextResponse.json(
        { error: "User not found" },
        { status: 404 }
      );
    }
    const links = await LinkModel.find({ userId: user._id })
      .sort({ createdAt: -1 })
      .lean();

    return NextResponse.json(
      {
        user: {
          name: user.name,
          username: user.username,
          image: user.image,
        },
        links,
      },
      { status: 200 }
    );
  } catch (error: any) {
    console.error("❌ PUBLIC_API_ERROR:", error);
    return NextResponse.json(
      { error: error?.message || "Internal Server Error" },
      { status: 500 }
    );
  }
}