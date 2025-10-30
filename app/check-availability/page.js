'use client';
import { useState } from "react";
import { useRouter } from "next/navigation";

const properties = [
  { 
    id: 1, 
    name: 'Ocean View Resort', 
    location: 'Maldives', 
    type: 'Resort', 
    images: ['/prop1.jpeg','/prop1-2.jpg','/prop1-3.jpg','/prop1-4.jpg'], 
    price: 4500,
    description: 'Experience the ultimate luxury at Ocean View Resort with private beaches and spa facilities.',
    rating: 4.8,
    reviews: 124
  },
  { 
    id: 2, 
    name: 'Mountain Escape', 
    location: 'Switzerland', 
    type: 'Boutique', 
    images: ['/prop2.jpg','/prop2-2.jpg','/prop2-3.jpg','/prop2-4.jpg'], 
    price: 3800,
    description: 'A serene retreat in the Swiss Alps with breathtaking mountain views.',
    rating: 4.6,
    reviews: 98
  },
  { 
    id: 3, 
    name: 'City Lights Hotel', 
    location: 'New York', 
    type: 'City Hotel', 
    images: ['/prop3.avif','/prop3-2.png','/prop3-3.webp','/prop3-4.webp'], 
    price: 3000,
    description: 'Stay in the heart of New York with modern amenities and rooftop views.',
    rating: 4.5,
    reviews: 210
  },
];

export default function CheckAvailabilityPage() {
  const router = useRouter();

  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [guests, setGuests] = useState(2);
  const [rooms, setRooms] = useState(1);

  const [showBookingForm, setShowBookingForm] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    property: "",
    checkIn: "",
    checkOut: "",
    guests: "2 Adults",
    rooms: "1 Room",
  });
  const [message, setMessage] = useState("");

  const [modalOpen, setModalOpen] = useState(false);
  const [modalImages, setModalImages] = useState([]);
  const [modalIndex, setModalIndex] = useState(0);

  const calculateNights = (checkIn, checkOut) => {
    if (!checkIn || !checkOut) return 0;
    const inDate = new Date(checkIn);
    const outDate = new Date(checkOut);
    const diffTime = outDate - inDate;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays > 0 ? diffDays : 0;
  };
  const nights = calculateNights(checkIn, checkOut);

  const handleBookNow = (property) => {
    if (!checkIn || !checkOut) {
      alert('Please select check-in and check-out dates');
      return;
    }

    setForm({
      ...form,
      property: property.name,
      checkIn,
      checkOut,
      guests: guests + " Adults",
      rooms: rooms + " Room" + (rooms > 1 ? "s" : ""),
    });

    setShowBookingForm(true);
    window.scrollTo({ top: document.body.scrollHeight, behavior: "smooth" });
  };

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (data.success) {
        setMessage("Booking added successfully ✅");
        setShowBookingForm(false);
      } else setMessage("Failed to add booking ❌");
    } catch (err) {
      setMessage("Error: " + err.message);
    }
  };

  const openModal = (images, index) => {
    setModalImages(images);
    setModalIndex(index);
    setModalOpen(true);
  };

  const nextImage = () => setModalIndex((modalIndex + 1) % modalImages.length);
  const prevImage = () => setModalIndex((modalIndex - 1 + modalImages.length) % modalImages.length);

  return (
    <div className="min-h-screen bg-gray-100 py-10 px-6">
      <div className="bg-white/20 backdrop-blur-lg border border-white/30 rounded-2xl shadow-lg p-6 mb-10 max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-4">
        <input type="date" value={checkIn} onChange={e => setCheckIn(e.target.value)} className="border rounded p-2 w-full md:w-48" placeholder="Check In" />
        <input type="date" value={checkOut} onChange={e => setCheckOut(e.target.value)} className="border rounded p-2 w-full md:w-48" placeholder="Check Out" />
        <select value={guests} onChange={e => setGuests(Number(e.target.value))} className="border rounded p-2 w-full md:w-40">
          <option value={1}>1 Adult</option>
          <option value={2}>2 Adults</option>
          <option value={3}>3 Adults</option>
          <option value={4}>4 Adults</option>
        </select>
        <select value={rooms} onChange={e => setRooms(Number(e.target.value))} className="border rounded p-2 w-full md:w-40">
          <option value={1}>1 Room</option>
          <option value={2}>2 Rooms</option>
          <option value={3}>3 Rooms</option>
        </select>
        <button className="bg-purple-600 hover:bg-purple-700 text-white py-2 px-4 rounded font-semibold mt-2 md:mt-0">
          Search
        </button>
      </div>

      <div className="max-w-6xl mx-auto space-y-10">
        {properties.map((property) => {
          const totalPrice = nights * property.price * guests * rooms;
          return (
            <div key={property.id} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-shadow duration-300 p-6 md:flex gap-6">

              <div className="md:w-1/2 grid grid-cols-2 gap-2">
                {property.images.map((img, index) => (
                  <img
                    key={index}
                    src={img}
                    alt={property.name}
                    className="w-full h-40 object-cover rounded-lg cursor-pointer hover:scale-105 transition-transform"
                    onClick={() => openModal(property.images, index)}
                  />
                ))}
              </div>

              <div className="md:w-1/2 flex flex-col justify-between">
                <div>
                  <h2 className="text-3xl font-bold mb-2">{property.name}</h2>
                  <p className="mb-1 text-gray-600">{property.location} | {property.type}</p>
                  <p className="mb-2 text-gray-700">{property.description}</p>
                  <div className="flex items-center mb-2">
                    <span className="text-yellow-400 font-bold mr-2">★ {property.rating}</span>
                    <span className="text-gray-500">({property.reviews} reviews)</span>
                  </div>
                  {checkIn && checkOut && (
                    <p className="text-purple-600 font-bold">
                      Total: ₹{totalPrice} ({nights} nights × {guests} guests × {rooms} rooms)
                    </p>
                  )}
                </div>
                <button
                  onClick={() => handleBookNow(property)}
                  className="bg-purple-600 hover:bg-purple-700 text-white py-2 px-4 rounded font-semibold mt-4 md:mt-0 w-full md:w-auto"
                >
                  Book Now
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {modalOpen && (
        <div className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center">
          <div className="relative max-w-3xl w-full">
            <img src={modalImages[modalIndex]} className="w-full h-auto rounded" />
            <button onClick={() => setModalOpen(false)} className="absolute top-2 right-2 bg-white rounded-full px-3 py-1 font-bold">X</button>
            <button onClick={prevImage} className="absolute top-1/2 left-2 -translate-y-1/2 bg-white rounded-full px-3 py-1 font-bold">{"<"}</button>
            <button onClick={nextImage} className="absolute top-1/2 right-2 -translate-y-1/2 bg-white rounded-full px-3 py-1 font-bold">{">"}</button>
          </div>
        </div>
      )}

      {showBookingForm && (
        <div className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center">
          <div className="bg-white rounded-xl p-6 max-w-lg w-full">
            <h2 className="text-2xl font-bold mb-4 text-purple-600 text-center">Complete Your Booking</h2>
            <form onSubmit={handleSubmit} className="flex flex-col gap-3">
              <input type="text" name="name" value={form.name} onChange={handleChange} placeholder="Full Name" className="border p-2 rounded" required />
              <input type="email" name="email" value={form.email} onChange={handleChange} placeholder="Email Address" className="border p-2 rounded" required />
              <input type="text" name="property" value={form.property} onChange={handleChange} placeholder="Property Name" className="border p-2 rounded" required />
              <input type="date" name="checkIn" value={form.checkIn} onChange={handleChange} className="border p-2 rounded" required />
              <input type="date" name="checkOut" value={form.checkOut} onChange={handleChange} className="border p-2 rounded" required />
              <select name="guests" value={form.guests} onChange={handleChange} className="border p-2 rounded">
                <option>1 Adult</option>
                <option>2 Adults</option>
                <option>3 Adults</option>
                <option>4 Adults</option>
              </select>
              <select name="rooms" value={form.rooms} onChange={handleChange} className="border p-2 rounded">
                <option>1 Room</option>
                <option>2 Rooms</option>
                <option>3 Rooms</option>
              </select>
              <button type="submit" className="bg-purple-600 text-white p-2 rounded hover:bg-purple-700 mt-2">Add Booking</button>
            </form>
            {message && <p className="mt-3 text-center text-purple-600">{message}</p>}
          </div>
        </div>
      )}
    </div>
  );
}
