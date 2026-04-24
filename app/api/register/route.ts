import { connectDB } from "@/lib/db";
import User from "@/models/User";
import bcrypt from "bcrypt";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    await connectDB();

    const { email, password, name, username } = await req.json();
    if (!email || !password || !name || !username) {
      return NextResponse.json(
        { error: "All fields are required" },
        { status: 400 }
      );
    }

    const normalizedEmail = email.toLowerCase().trim();
    const normalizedUsername = username.toLowerCase().trim();

    const usernameRegex = /^[a-zA-Z0-9_]+$/;
    if (!usernameRegex.test(normalizedUsername)) {
      return NextResponse.json(
        { error: "Username can only contain letters, numbers, and underscores" },
        { status: 400 }
      );
    }
    const existingEmail = await User.findOne({
      email: normalizedEmail,
    });

    if (existingEmail) {
      return NextResponse.json(
        { error: "Email already registered." },
        { status: 400 }
      );
    }
    const existingUsername = await User.findOne({
      username: normalizedUsername,
    });

    if (existingUsername) {
      return NextResponse.json(
        { error: "Username already taken. Try another." },
        { status: 400 }
      );
    }
    const hashedPassword = await bcrypt.hash(password, 12);
    await User.create({
      name: name.trim(),
      email: normalizedEmail,
      username: normalizedUsername,
      password: hashedPassword,
    });

    return NextResponse.json(
      { message: "User created successfully" },
      { status: 201 }
    );

  } catch (error: any) {
    console.error("REGISTRATION_ERROR:", error);

    if (error.code === 11000) {
      if (error.keyPattern?.username) {
        return NextResponse.json(
          { error: "Username already taken." },
          { status: 400 }
        );
      }
      if (error.keyPattern?.email) {
        return NextResponse.json(
          { error: "Email already registered." },
          { status: 400 }
        );
      }
    }
    if (error.name === "ValidationError") {
      return NextResponse.json(
        { error: "Invalid data provided" },
        { status: 400 }
      );
    }
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
}