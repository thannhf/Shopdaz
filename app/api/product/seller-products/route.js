import { dbConnection } from "@/config/mongodb";
import authSeller from "@/lib/authSeller";
import Product from "@/models/Product";
import { getAuth } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";

// Fetch all products | GET /api/product/seller-products | Private (Seller only)
export async function GET(req) {
  try {
    const { userId } = getAuth(req);

    // Validate seller authorization
    const isSeller = await authSeller(userId);
    if (!isSeller) {
      return NextResponse.json({ success: false, message: "Not Authorized" });
    }
    dbConnection()
    const products = await Product.find({})

    return NextResponse.json({ success: true, products });
    
    
  } catch (error) {
    console.error("GET /api/product/seller-products error: ", error)
    return NextResponse.json({
      success: false,
      message: error.message,
    });
  }
}
