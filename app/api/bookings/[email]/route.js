// app/api/bookings/[email]/route.js
import { connectToDatabase } from "../../../utils/mongodb.js";
import Booking from "../../../models/booking.js";

export async function GET(req, { params }) {
  await connectToDatabase();
  const { email } = await params;

  try {
    const bookings = await Booking.find({ userEmail: email }).sort({ bookingTime: -1 });
    return new Response(JSON.stringify({ success: true, bookings }), { status: 200 });
  } catch (err) {
    return new Response(JSON.stringify({ success: false, message: err.message }), { status: 500 });
  }
}
