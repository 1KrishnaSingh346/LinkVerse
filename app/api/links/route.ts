import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { connectDB } from "@/lib/db";
import Link from "@/models/Link";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    await connectDB();
    const session = await getServerSession(authOptions);

    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    const links = await Link.find({ userId: session.user.id })
      .sort({ createdAt: -1 });

    return NextResponse.json(links);
  } catch (error) {
    console.error("GET_LINKS_ERROR:", error);
    return NextResponse.json({ error: "Failed to fetch links" }, { status: 500 });
  }
}


export async function POST(req: Request) {
  try {
    await connectDB();
    const session = await getServerSession(authOptions);

    if (!session?.user?.id || !session?.user?.username) {
      return NextResponse.json({ error: "Unauthorized or Missing Username" }, { status: 401 });
    }

    const { title, url } = await req.json();

    if (!title || !url) {
      return NextResponse.json({ error: "Title and URL are required" }, { status: 400 });
    }

    const newLink = await Link.create({
      userId: session.user.id,
      username: session.user.username,
      title,
      url: url.startsWith("http") ? url : `https://${url}`,
    });

    return NextResponse.json({ 
      message: "Link added successfully", 
      link: newLink 
    }, { status: 201 });

  } catch (error) {
    console.error("POST_LINK_ERROR:", error);
    return NextResponse.json({ error: "Failed to add link" }, { status: 500 });
  }
}

export async function DELETE(req: Request) {
  try {
    await connectDB();
    const session = await getServerSession(authOptions);

    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { id } = await req.json();
    if (!id) return NextResponse.json({ error: "Link ID is required" }, { status: 400 });


    const result = await Link.findOneAndDelete({
      _id: id,
      userId: session.user.id
    });

    if (!result) {
      return NextResponse.json({ error: "Link not found or unauthorized" }, { status: 404 });
    }

    return NextResponse.json({ message: "Link deleted successfully" });
  } catch (error) {
    console.error("DELETE_LINK_ERROR:", error);
    return NextResponse.json({ error: "Failed to delete link" }, { status: 500 });
  }
}