import { dbConnection } from "@/config/mongodb";
import User from "@/models/User";
import { getAuth } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";

// Fetch authenticated user's full profile from mongodb | get /api/user/profile | private
export async function GET(req) {
  try {
    const { userId } = getAuth(req);
    if (!userId) {
      return NextResponse.json({
        success: false,
        message: "Unauthorized access",
      });
    }

    await dbConnection();

    const user = await User.findById(userId);
    if (!user) {
      return NextResponse.json({ success: false, message: "User not found" });
    }

    return NextResponse.json({ success: true, user });
  } catch (error) {
    console.error("GET /api/user/profile error:", error);
    return NextResponse.json({
      success: false,
      message: "something went wrong while fetching the user",
    });
  }
}
