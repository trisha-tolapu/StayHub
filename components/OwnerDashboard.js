"use client";
import { useEffect, useState } from "react";

export default function OwnerDashboard() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  const fetchBookings = async () => {
    try {
      setLoading(true);
      const res = await fetch("/api/bookings");
      const data = await res.json();
      if (data.success) {
        setBookings(data.bookings);
      } else {
        setMessage("Failed to fetch bookings");
      }
    } catch (err) {
      setMessage("Error: " + err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  const cancelBooking = async (id) => {
    try {
      const res = await fetch(`/api/bookings`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id }),
      });
      const data = await res.json();
      if (data.success) {
        setBookings((prev) =>
          prev.map((b) => (b._id === id ? { ...b, status: "Cancelled" } : b))
        );
        setMessage("Booking cancelled");
      } else {
        setMessage("Failed to cancel booking");
      }
    } catch (err) {
      setMessage("Error: " + err.message);
    }
  };

  return (
    <div className="max-w-4xl mx-auto mt-10 p-6">
      <h1 className="text-3xl font-bold mb-6 text-center text-purple-600">
        Owner Dashboard
      </h1>

      {message && <p className="text-center mb-4 text-purple-700">{message}</p>}

      {loading ? (
        <p className="text-center">Loading bookings...</p>
      ) : bookings.length === 0 ? (
        <p className="text-center">No bookings found.</p>
      ) : (
        <div className="space-y-4">
          {bookings.map((booking) => (
            <div
              key={booking._id}
              className="border p-4 rounded shadow flex justify-between items-center"
            >
              <div>
                <p>
                  <strong>Name:</strong> {booking.name}
                </p>
                <p>
                  <strong>Email:</strong> {booking.email}
                </p>
                <p>
                  <strong>Property:</strong> {booking.property}
                </p>
                <p>
                  <strong>Check-in:</strong> {booking.checkIn}
                </p>
                <p>
                  <strong>Check-out:</strong> {booking.checkOut}
                </p>
                <p>
                  <strong>Guests:</strong> {booking.guests}
                </p>
                <p>
                  <strong>Rooms:</strong> {booking.rooms}
                </p>
                <p>
                  <strong>Status:</strong>{" "}
                  <span
                    className={
                      booking.status === "Cancelled"
                        ? "text-red-600"
                        : "text-green-600"
                    }
                  >
                    {booking.status || "Active"}
                  </span>
                </p>
              </div>

              {booking.status !== "Cancelled" && (
                <button
                  onClick={() => cancelBooking(booking._id)}
                  className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
                >
                  Cancel
                </button>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
