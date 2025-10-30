'use client';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

const featuredProperties = [
  { 
    id: 1, 
    name: 'Ocean View Resort', 
    location: 'Maldives', 
    type: 'Resort', 
    image: '/prop1.jpeg', 
    price: 4500,
    description: 'Ocean View Resort offers breathtaking views of the Maldives with luxury amenities, private beaches, and world-class dining.',
  },
  { 
    id: 2, 
    name: 'Mountain Escape', 
    location: 'Switzerland', 
    type: 'Boutique', 
    image: '/prop2.jpg', 
    price: 3800,
    description: 'Nestled in the Swiss Alps, Mountain Escape combines boutique luxury with nature, offering a serene getaway.',
  },
  { 
    id: 3, 
    name: 'City Lights Hotel', 
    location: 'New York', 
    type: 'City Hotel', 
    image: '/prop3.avif', 
    price: 3000,
    description: 'City Lights Hotel is located in the heart of New York City with modern amenities, rooftop bar, and stunning city views.',
  },
];

export default function DiscoverPage() {
  const router = useRouter();
  const [user, setUser] = useState(null);
  const [locationFilter, setLocationFilter] = useState('');
  const [typeFilter, setTypeFilter] = useState('');

  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem('user'));
    setUser(storedUser);
  }, []);

  const filteredProperties = featuredProperties.filter(prop =>
    (locationFilter === '' || prop.location.toLowerCase().includes(locationFilter.toLowerCase())) &&
    (typeFilter === '' || prop.type === typeFilter)
  );

  const handleBookNow = (property) => {
    if (!user) {
      alert('Please login to book this property.');
      router.push('/login');
      return;
    }
    router.push(`/check-availability?propertyId=${property.id}&propertyName=${property.name}`);
  };

  return (
    <div className="min-h-screen bg-gray-100 px-6 py-20 space-y-10">
      <h1 className="text-5xl font-bold mb-6 text-center text-purple-600">
        Discover Luxury Properties
      </h1>
      <p className="text-center text-lg md:text-xl text-gray-700 mb-10">
        Explore our handpicked luxury properties worldwide.
      </p>

      <div className="flex flex-col md:flex-row items-center justify-center gap-4 mb-10">
        <input
          type="text"
          placeholder="Search by Location"
          value={locationFilter}
          onChange={(e) => setLocationFilter(e.target.value)}
          className="border rounded-lg p-2 w-full md:w-64"
        />
        <select
          value={typeFilter}
          onChange={(e) => setTypeFilter(e.target.value)}
          className="border rounded-lg p-2 w-full md:w-64"
        >
          <option value="">All Types</option>
          <option value="Resort">Resort</option>
          <option value="Boutique">Boutique</option>
          <option value="City Hotel">City Hotel</option>
        </select>
      </div>

      <div className="space-y-10">
        {filteredProperties.length > 0 ? (
          filteredProperties.map((prop, index) => (
            <div
              key={prop.id}
              className={`flex flex-col md:flex-row items-center bg-white/20 backdrop-blur-lg border border-white/30 rounded-2xl shadow-lg overflow-hidden hover:scale-105 transition-transform duration-300 ${
                index % 2 === 1 ? 'md:flex-row-reverse' : ''
              }`}
            >
              <img
                src={prop.image}
                alt={prop.name}
                className="w-full md:w-1/2 h-72 object-cover"
              />
              <div className="p-6 md:w-1/2">
                <h2 className="text-3xl font-bold mb-2">{prop.name}</h2>
                <p className="text-gray-600 mb-1">{prop.location} | {prop.type}</p>
                <p className="text-gray-700 mb-4">{prop.description}</p>
                <p className="text-purple-600 font-bold text-xl mb-4">₹{prop.price}/night</p>
                <button
                  onClick={() => handleBookNow(prop)}
                  className="w-full md:w-auto bg-purple-600 hover:bg-purple-700 text-white py-2 px-6 rounded-xl font-semibold"
                >
                  Book Now
                </button>
              </div>
            </div>
          ))
        ) : (
          <p className="text-center text-gray-500">No properties match your filters.</p>
        )}
      </div>
    </div>
  );
}
