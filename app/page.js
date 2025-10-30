'use client';
import { useState } from 'react';
import HomeCarousel from './components/HomeCarousel';
import { useRouter } from 'next/navigation';

export default function HomePage() {
  const router = useRouter();
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [guests, setGuests] = useState('2 Adults');
  const [rooms, setRooms] = useState('1 Room');

  // Redirect to Check Availability page
  const handleCheckAvailability = (e) => {
    e.preventDefault();
    const params = new URLSearchParams({
      checkIn,
      checkOut,
      guests,
      rooms,
    });
    router.push(`/check-availability?${params.toString()}`);
  };

  // Click carousel item
  const handleCarouselClick = () => {
    router.push('/discover');
  };

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <div className="relative h-screen">
        <img
          src="/background-hotel.jpg"
          alt="Luxury Hotel"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/40"></div>
        <div className="absolute inset-0 flex flex-col md:flex-row items-center justify-center md:justify-between px-6 md:px-20">
          <div className="text-white max-w-lg md:max-w-xl mb-10 md:mb-0">
            <h1 className="text-4xl md:text-6xl font-bold mb-4">
              PropertyApp <br /> A Luxury Hotel
            </h1>
            <p className="text-lg md:text-xl mb-6">
              Book the finest hotels worldwide. Luxury stays at your fingertips.
            </p>
            <button
              onClick={() => router.push('/discover')}
              className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded shadow"
            >
              Discover Now
            </button>
          </div>

          <form
            onSubmit={handleCheckAvailability}
            className="bg-white/20 backdrop-blur-lg border border-white/30 rounded-2xl shadow-lg p-6 w-full max-w-sm"
          >
            <h2 className="text-2xl font-semibold mb-4 text-white">Book Your Stay</h2>
            <label className="block mb-2 text-white font-medium">Check In</label>
            <input
              type="date"
              value={checkIn}
              onChange={(e) => setCheckIn(e.target.value)}
              className="w-full border border-white/30 rounded p-2 mb-4 bg-white/10 text-white placeholder-white"
              required
            />
            <label className="block mb-2 text-white font-medium">Check Out</label>
            <input
              type="date"
              value={checkOut}
              onChange={(e) => setCheckOut(e.target.value)}
              className="w-full border border-white/30 rounded p-2 mb-4 bg-white/10 text-white placeholder-white"
              required
            />
            <label className="block mb-2 text-white font-medium">Guests</label>
            <select
              value={guests}
              onChange={(e) => setGuests(e.target.value)}
              className="w-full border border-white/30 rounded p-2 mb-4 bg-white/10 text-white"
            >
              <option>1 Adult</option>
              <option>2 Adults</option>
              <option>3 Adults</option>
              <option>4 Adults</option>
            </select>
            <label className="block mb-2 text-white font-medium">Room</label>
            <select
              value={rooms}
              onChange={(e) => setRooms(e.target.value)}
              className="w-full border border-white/30 rounded p-2 mb-4 bg-white/10 text-white"
            >
              <option>1 Room</option>
              <option>2 Rooms</option>
              <option>3 Rooms</option>
            </select>
            <button
              type="submit"
              className="w-full bg-purple-600 hover:bg-purple-700 text-white py-2 rounded font-semibold"
            >
              Check Availability
            </button>
          </form>
        </div>
      </div>

      {/* Featured Properties Carousel */}
      <div className="my-12">
        <HomeCarousel onCardClick={handleCarouselClick} />
      </div>

      {/* Footer */}
      <footer className="bg-gray-900 text-white mt-auto py-10">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 px-6">
          <div>
            <h3 className="font-bold text-lg mb-3">PropertyApp</h3>
            <p>Luxury stays at your fingertips.</p>
          </div>
          <div>
            <h3 className="font-bold text-lg mb-3">Company</h3>
            <ul>
              <li className="hover:text-purple-400 cursor-pointer">About Us</li>
              <li className="hover:text-purple-400 cursor-pointer">Careers</li>
              <li className="hover:text-purple-400 cursor-pointer">Press</li>
            </ul>
          </div>
          <div>
            <h3 className="font-bold text-lg mb-3">Support</h3>
            <ul>
              <li className="hover:text-purple-400 cursor-pointer">Help Center</li>
              <li className="hover:text-purple-400 cursor-pointer">Contact Us</li>
              <li className="hover:text-purple-400 cursor-pointer">Cancellation</li>
            </ul>
          </div>
          <div>
            <h3 className="font-bold text-lg mb-3">Legal</h3>
            <ul>
              <li className="hover:text-purple-400 cursor-pointer">Terms of Service</li>
              <li className="hover:text-purple-400 cursor-pointer">Privacy Policy</li>
              <li className="hover:text-purple-400 cursor-pointer">Cookies</li>
            </ul>
          </div>
        </div>
        <div className="text-center text-gray-400 mt-8">
          &copy; {new Date().getFullYear()} PropertyApp. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
