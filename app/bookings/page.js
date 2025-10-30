'use client';

import { useEffect, useState } from "react";

export default function BookingsPage() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem('user'));
    const email = user?.email;

    if (!email) {
      setBookings([]);
      setLoading(false);
      return;
    }

    const fetchBookings = async () => {
      try {
        const res = await fetch(`/api/bookings?email=${email}`);
        const data = await res.json();

        if (data.success) {
          setBookings(data.bookings);
        } else {
          console.error("Failed to fetch bookings:", data.error);
        }
      } catch (err) {
        console.error("Error fetching bookings:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchBookings();
  }, []);

  if (loading) return <p className="text-center mt-20 text-purple-600 text-xl">Loading your bookings...</p>;
  if (!bookings.length) return <p className="text-center mt-20 text-gray-500 text-xl">No bookings found.</p>;

  return (
    <div className="min-h-screen bg-gray-100 py-10 px-4 md:px-10">
      <h1 className="text-4xl font-bold text-center mb-10 text-purple-600">My Bookings</h1>

      <div className="flex flex-col gap-8">
        {bookings.map((b) => {
          const checkInDate = new Date(b.checkIn);
          const checkOutDate = new Date(b.checkOut);
          const nights = Math.max(1, Math.ceil((checkOutDate - checkInDate) / (1000 * 60 * 60 * 24)));

          return (
            <div
              key={b._id}
              className="bg-white/30 backdrop-blur-lg border border-white/20 rounded-2xl shadow-lg overflow-hidden flex flex-col md:flex-row opacity-95"
            >
              <div className="md:w-1/3 w-full h-60 md:h-auto">
                <img
                  src={b.image}
                  alt={b.property}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="md:w-2/3 w-full p-6 flex flex-col justify-between">
                <div className="flex flex-col gap-2">
                  <h2 className="text-2xl font-bold text-purple-700">{b.property}</h2>
                  <p className="text-gray-600">{b.location} | {b.type}</p>
                  <p className="text-gray-700">{b.description}</p>

                  <div className="mt-2">
                    <p><span className="font-semibold">Check In:</span> {new Date(b.checkIn).toLocaleDateString()}</p>
                    <p><span className="font-semibold">Check Out:</span> {new Date(b.checkOut).toLocaleDateString()}</p>
                    <p><span className="font-semibold">Nights:</span> {nights}</p>
                    <p><span className="font-semibold">Guests:</span> {b.guests}</p>
                    <p><span className="font-semibold">Rooms:</span> {b.rooms}</p>
                    <p><span className="font-semibold">Total Price:</span> ₹{b.totalPrice}</p>
                    <p><span className="font-semibold">Booking Time:</span> {new Date(b.bookingTime).toLocaleString()}</p>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
