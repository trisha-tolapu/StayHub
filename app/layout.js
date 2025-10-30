import './globals.css';
import Navbar from '../components/Navbar';
import "slick-carousel/slick/slick.css"; 
import "slick-carousel/slick/slick-theme.css";


export const metadata = {
  title: 'PropertyApp',
  description: 'Professional Property Booking Website',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-gray-100">
        <Navbar />
        <main>{children}</main>
      </body>
    </html>
  );
}

