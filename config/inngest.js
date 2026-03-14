import { Inngest } from "inngest";
import { dbConnection } from "./mongodb";
import User from "@/models/User";
import Order from "@/models/Order";

export const inngest = new Inngest({
  id: "shopdazz-app",
});

// Handle user creation - to save user data to db
export const syncUserCreated = inngest.createFunction(
    {id: "sync-clerk-user-created"},
    {event: "clerk/user.created"},
    async ({event}) => {
        const {id, first_name, last_name, email_addresses, image_url} = event.data

        const userData = {
            _id: id,
            email: email_addresses[0].email_address,
            name: first_name + " " + last_name,
            imageUrl: image_url
        }

        await dbConnection()
        await User.create(userData)
    }
)

// sync updated clerk user data into mongodb
export const syncUserUpdated = inngest.createFunction(
    {id: "sync-clerk-user-updated"},
    {event: "clerk/user.updated"},
    async ({event}) => {
        const {id, first_name, last_name, email_addresses, image_url} = event.data

        const userData = {
            _id: id,
            email: email_addresses[0].email_address,
            name: first_name + " " + last_name,
            imageUrl: image_url
        }

        await dbConnection()
        await User.findByIdAndUpdate(id, userData)
    }
)

// sync user deletion from clerk to mongodb
export const syncUserDeleted = inngest.createFunction(
    {id: "sync-clerk-user-deleted"},
    {event: "clerk/user.deleted"},
    async ({event}) => {
        const {id} = event.data

        await dbConnection()
        await User.findByIdAndDelete(id)
    }
)

// Batch create orders using Inngest
export const createUserOrder = inngest.createFunction(
    {
        id: 'create-user-order',
        // Batch config: process up to 5 events of after 5 seconds
        batchEvents: {
            maxSize: 5,
            timeout: '5s'
        }
    },
    {event: 'order/created'},
    // handler for batched events
    async({events}) => {
        // convert incoming events into order document
        const orders = events.map(({data})=>({
            userId: data.userId,
            items: data.items,
            amount: data.amount,
            address: data.address,
            date: data.date,
            paymentType: data.paymentType,
        }))
        // insert all orders at once
        await dbConnection()
        await Order.insertMany(orders)

        return {success: true, processed: orders.length}
    }
)