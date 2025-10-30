// app/api/bookings/route.js
import { connectToDatabase } from "../../../utils/mongodb";
import Booking from "../../../models/booking";

export async function POST(req) {
  try {
    await connectToDatabase();

    const data = await req.json();
    console.log("📦 Incoming booking:", data);

    const guests = parseInt(data.guests) || 1;
    const rooms = parseInt(data.rooms) || 1;

    const nights =
      (new Date(data.checkOut) - new Date(data.checkIn)) /
      (1000 * 60 * 60 * 24);
    const totalPrice = nights * rooms * 1000; 

    const booking = await Booking.create({
      name: data.name,
      email: data.email,
      property: data.property,
      checkIn: data.checkIn,
      checkOut: data.checkOut,
      guests,
      rooms,
      totalPrice,
      userEmail: data.email,
    });

    return new Response(
      JSON.stringify({ success: true, booking }),
      { status: 201, headers: { "Content-Type": "application/json" } }
    );
  } catch (error) {
    console.error("Error adding booking:", error);
    return new Response(
      JSON.stringify({ success: false, error: error.message }),
      { status: 500, headers: { "Content-Type": "application/json" } }
    );
  }
}
