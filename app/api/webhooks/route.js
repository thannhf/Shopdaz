import { dbConnection } from "@/config/mongodb";
import Order from "@/models/Order";
import User from "@/models/User";
import { NextResponse } from "next/server";
import Stripe from "stripe";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

export async function POST(req) {
  try {
    const body = await req.text();
    const sig = req.headers.get("stripe-signature");

    let event;
    try {
      event = stripe.webhooks.constructEvent(
        body,
        sig,
        process.env.STRIPE_SECRET_SECRET,
      );
    } catch (error) {
        console.error("Webhooks signature error: ", error.message)
        return NextResponse.json({success: false, message: error.message})
    }
    await dbConnection()
    // handle
    if(event.type === "checkout.session.completed") {
        const session = event.data.object;
        const orderId = session.metadata?.orderId;
        const userId = session.metadata?.userId;

        if(orderId) {
            await Order.findByIdAndUpdate(orderId, {isPaid: true})
        }
        if(userId){
            await User.findByIdAndUpdate(userId, {cartItems: {}})
        }

        console.log("checkout.session.completed processed: ", orderId)
    } else if(event.type === "checkout.session.expired") {
        const session = event.data.object;
        const orderId = session.metadata?.orderId;

        if(orderId){
            await Order.findByIdAndDelete(orderId)
            console.log("checkout.session.expired deleted order: ", orderId)
        }
    } else {
        // ignore other events
        console.log("Ignored stripe events: ", event.type)
    }

    return NextResponse.json({received: true})
  } catch (error) {
    console.error("Webhook handler error:", error)
    return NextResponse.json({success: false, message: error.message})
  }
}
