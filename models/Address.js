import mongoose from "mongoose";

const addressSchema = new mongoose.Schema({
    userId: {type:String, required: true},
    completeName: {type:String, required: true},
    phone: {type:Number, required: true},
    zipcode: {type:Number, required: true},
    city: {type:Number, required: true},
    state: {type:Number, required: true},
    country: {type:Number, required: true},
    streetAddress: {type:Number, required: true},
})

const Address = mongoose.models.address || mongoose.model('address', addressSchema)

export default Address