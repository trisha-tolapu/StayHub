'use client';
import Link from 'next/link';
import { useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';


export default function Navbar() {
  const [user, setUser] = useState(null);
  const pathname = usePathname();

  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem('user'));
    if (storedUser) setUser(storedUser);
  }, [pathname]);

  const handleLogout = () => {
    localStorage.removeItem('user');
    setUser(null);
  };

  return (
    <nav className="bg-white shadow-lg px-6 py-4 flex justify-between items-center">
      <Link href="/" className="text-2xl font-bold text-purple-600">
        PropertyApp
      </Link>

      <div className="flex items-center gap-6">
        <Link href="/" className="text-gray-700 hover:text-purple-600">
          Home
        </Link>
        <Link href="/discover" className="text-gray-700 hover:text-purple-600">
          Discover
        </Link>
        <Link href="/bookings" className="text-gray-700 hover:text-purple-600">
          My Bookings
        </Link>

        {!user ? (
          <>
            <Link
              href="/login"
              className="bg-purple-600 text-white px-4 py-2 rounded hover:bg-purple-700"
            >
              Login
            </Link>
            <Link
              href="/signup"
              className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
            >
              Sign Up
            </Link>
          </>
        ) : (
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-full bg-purple-600 flex items-center justify-center text-white font-bold text-lg">
              {user.email.charAt(0).toUpperCase()}
            </div>
            <button
              onClick={handleLogout}
              className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded"
            >
              Logout
            </button>
          </div>
        )}
      </div>
    </nav>
  );
}
