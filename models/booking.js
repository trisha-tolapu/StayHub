// models/booking.js
import mongoose from "mongoose";

const BookingSchema = new mongoose.Schema({
  name: String,
  email: String,
  property: String,
  checkIn: Date,
  checkOut: Date,
  guests: Number,
  rooms: Number,
  totalPrice: { type: Number, required: true },
  userEmail: { type: String, required: true },
  status: { type: String, default: "Confirmed" },
  reason: { type: String, default: "" },
});

export default mongoose.models.Booking ||
  mongoose.model("Booking", BookingSchema);
