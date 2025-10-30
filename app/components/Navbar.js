'use client';
import Link from 'next/link';
import { useState, useEffect } from 'react';

export default function Navbar() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const email = localStorage.getItem('userEmail'); 
    if (email) setUser(email);
  }, []);

  return (
    <nav className="bg-white shadow p-4 flex justify-between items-center">
      <div className="text-2xl font-bold text-purple-600">PropertyApp</div>
      <div className="flex space-x-6 justify-center flex-1">
        <Link href="/" className="hover:text-purple-600 font-medium">Home</Link>
        <Link href="/properties" className="hover:text-purple-600 font-medium">Properties</Link>
        <Link href="/bookings" className="hover:text-purple-600 font-medium">Bookings</Link>
      </div>
      {user && (
        <div className="w-10 h-10 bg-purple-600 rounded-full text-white flex items-center justify-center font-bold">
          {user[0].toUpperCase()}
        </div>
      )}
    </nav>
  );
}
