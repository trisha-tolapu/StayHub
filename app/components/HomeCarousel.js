'use client';
import Slider from "react-slick";
import "slick-carousel/slick/slick.css"; 
import "slick-carousel/slick/slick-theme.css";
import { useRouter } from "next/navigation";

const featuredProperties = [
  { id: 1, name: 'Ocean View Resort', location: 'Maldives', image: '/prop1.jpeg', price: 4500 },
  { id: 2, name: 'Mountain Escape', location: 'Switzerland', image: '/prop2.jpg', price: 3800 },
  { id: 3, name: 'City Lights Hotel', location: 'New York', image: '/prop3.avif', price: 3000 },
];

export default function HomeCarousel() {
  const router = useRouter();

  const settings = {
    dots: true,
    infinite: true,
    speed: 700,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 4000,
    arrows: true,
  };

  const handleCardClick = (propertyId) => {
    router.push('/discover');
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-10">
      <Slider {...settings}>
        {featuredProperties.map((prop) => (
          <div 
            key={prop.id} 
            className="relative rounded-xl overflow-hidden h-96 cursor-pointer"
            onClick={() => handleCardClick(prop.id)} 
          >
            <img
              src={prop.image}
              alt={prop.name}
              className="w-full h-full object-cover rounded-xl"
            />
            <div className="absolute inset-0 bg-black/30 flex flex-col justify-end p-6">
              <h2 className="text-3xl md:text-4xl font-bold text-white">{prop.name}</h2>
              <p className="text-gray-200 text-lg">{prop.location}</p>
              <p className="text-purple-400 font-semibold text-xl mt-1">₹{prop.price}/night</p>
            </div>
          </div>
        ))}
      </Slider>
    </div>
  );
}
