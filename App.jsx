import React, { useState } from 'react';
import { Car, MapPin, Phone, Mail, Star, Clock, Users, CheckCircle, IndianRupee } from 'lucide-react';

const App = () => {
  const [activeTab, setActiveTab] = useState(0);

  const itineraries = [
    {
      title: "Classic Cultural & Coastal Journey",
      overnights: ["Galle", "Yala", "Ella", "Nuwara Eliya", "Kandy", "Sigiriya"],
      highlights: [
        "Boat Safari at Madu Ganga River",
        "Kosgoda Turtle Conservation Center",
        "Galle Dutch Fort & Lighthouse",
        "Whale Watching in Mirissa (seasonal)",
        "Yala National Park Jeep Safari",
        "Little Adam's Peak & Nine Arch Bridge",
        "Ravana Falls & Lipton's Seat",
        "Nuwara Eliya Colonial Architecture",
        "Temple of the Sacred Tooth Relic",
        "Dambulla Cave Temple & Sigiriya Rock"
      ],
      price: "USD 1,250",
      lkrPrice: "LKR 375,000",
      images: [
        "https://images.unsplash.com/photo-1582467351835-8e8a8a7c7e0d?w=394&h=296&fit=crop",
        "https://images.unsplash.com/photo-1593692909680-5d7e8e9a2a4f?w=394&h=296&fit=crop",
        "https://images.unsplash.com/photo-1620641788421-7a1f88a6c97a?w=394&h=296&fit=crop",
        "https://images.unsplash.com/photo-1605100804763-247f67b3c8e0?w=394&h=296&fit=crop",
        "https://images.unsplash.com/photo-1593692909680-5d7e8e9a2a4f?w=394&h=296&fit=crop",
        "https://images.unsplash.com/photo-1605100804763-247f67b3c8e0?w=394&h=296&fit=crop",
        "https://images.unsplash.com/photo-1620641788421-7a1f88a6c97a?w=394&h=296&fit=crop",
        "https://images.unsplash.com/photo-1582467351835-8e8a8a7c7e0d?w=394&h=296&fit=crop",
        "https://images.unsplash.com/photo-1605100804763-247f67b3c8e0?w=394&h=296&fit=crop",
        "https://images.unsplash.com/photo-1593692909680-5d7e8e9a2a4f?w=394&h=296&fit=crop"
      ]
    },
    {
      title: "Ancient Cities & Hill Country Explorer",
      overnights: ["Sigiriya", "Sigiriya", "Kandy", "Nuwara Eliya", "Ella", "Galle"],
      highlights: [
        "Dambulla Golden Temple",
        "Sigiriya Lion Rock Fortress",
        "Traditional Village Experience",
        "Minneriya National Park Safari",
        "Kandy Cultural Dance Show",
        "Royal Botanical Gardens Peradeniya",
        "Tea Factory Tour & Tasting",
        "Horton Plains & World's End",
        "Nine Arch Bridge & Ella Rock",
        "Galle Fort & Unawatuna Beach"
      ],
      price: "USD 1,180",
      lkrPrice: "LKR 354,000",
      images: [
        "https://images.unsplash.com/photo-1605100804763-247f67b3c8e0?w=394&h=296&fit=crop",
        "https://images.unsplash.com/photo-1593692909680-5d7e8e9a2a4f?w=394&h=296&fit=crop",
        "https://images.unsplash.com/photo-1620641788421-7a1f88a6c97a?w=394&h=296&fit=crop",
        "https://images.unsplash.com/photo-1582467351835-8e8a8a7c7e0d?w=394&h=296&fit=crop",
        "https://images.unsplash.com/photo-1605100804763-247f67b3c8e0?w=394&h=296&fit=crop",
        "https://images.unsplash.com/photo-1593692909680-5d7e8e9a2a4f?w=394&h=296&fit=crop",
        "https://images.unsplash.com/photo-1620641788421-7a1f88a6c97a?w=394&h=296&fit=crop",
        "https://images.unsplash.com/photo-1582467351835-8e8a8a7c7e0d?w=394&h=296&fit=crop",
        "https://images.unsplash.com/photo-1605100804763-247f67b3c8e0?w=394&h=296&fit=crop",
        "https://images.unsplash.com/photo-1593692909680-5d7e8e9a2a4f?w=394&h=296&fit=crop"
      ]
    },
    {
      title: "Wildlife & Adventure Experience",
      overnights: ["Kalpitiya", "Anuradhapura", "Sigiriya", "Kandy", "Nuwara Eliya"],
      highlights: [
        "Dolphin & Whale Watching in Kalpitiya",
        "Water Sports at Kalpitiya Lagoon",
        "Sacred City of Anuradhapura",
        "Mihintale Pilgrimage Site",
        "Ruwanwelisaya Stupa",
        "Polonnaruwa Ancient City",
        "Sigiriya Rock Fortress",
        "Kandy Temple of the Tooth",
        "Nuwara Eliya Tea Country",
        "Horton Plains National Park"
      ],
      price: "USD 1,320",
      lkrPrice: "LKR 396,000",
      images: [
        "https://images.unsplash.com/photo-1605100804763-247f67b3c8e0?w=394&h=296&fit=crop",
        "https://images.unsplash.com/photo-1593692909680-5d7e8e9a2a4f?w=394&h=296&fit=crop",
        "https://images.unsplash.com/photo-1620641788421-7a1f88a6c97a?w=394&h=296&fit=crop",
        "https://images.unsplash.com/photo-1582467351835-8e8a8a7c7e0d?w=394&h=296&fit=crop",
        "https://images.unsplash.com/photo-1605100804763-247f67b3c8e0?w=394&h=296&fit=crop",
        "https://images.unsplash.com/photo-1593692909680-5d7e8e9a2a4f?w=394&h=296&fit=crop",
        "https://images.unsplash.com/photo-1620641788421-7a1f88a6c97a?w=394&h=296&fit=crop",
        "https://images.unsplash.com/photo-1582467351835-8e8a8a7c7e0d?w=394&h=296&fit=crop",
        "https://images.unsplash.com/photo-1605100804763-247f67b3c8e0?w=394&h=296&fit=crop",
        "https://images.unsplash.com/photo-1593692909680-5d7e8e9a2a4f?w=394&h=296&fit=crop"
      ]
    }
  ];

  const features = [
    {
      icon: <Car className="w-8 h-8" />,
      title: "Experienced Local Driver",
      description: "Professional driver with 10+ years experience and extensive knowledge of all Sri Lankan attractions"
    },
    {
      icon: <MapPin className="w-8 h-8" />,
      title: "Customizable Routes",
      description: "Flexible itineraries tailored to your interests, schedule, and budget"
    },
    {
      icon: <Clock className="w-8 h-8" />,
      title: "24/7 Personal Service",
      description: "Available round the clock for airport transfers and emergency assistance"
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "Comfortable AC Vehicles",
      description: "Well-maintained cars with air conditioning for comfortable travel experience"
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <Car className="w-10 h-10 text-emerald-600" />
              <div>
                <h1 className="text-2xl font-bold text-gray-800">Lanka Wheels & Tours</h1>
                <p className="text-gray-600">Premium Car with Driver Services in Sri Lanka</p>
              </div>
            </div>
            <div className="flex items-center space-x-6 text-sm">
              <div className="flex items-center space-x-2">
                <Phone className="w-5 h-5 text-green-600" />
                <span className="font-semibold">+94 72 398 6489</span>
              </div>
              <div className="flex items-center space-x-2">
                <Mail className="w-5 h-5 text-blue-600" />
                <span className="font-semibold">rukshanfx@gmail.com</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-emerald-600 to-blue-600 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">10 Days Sri Lanka Itinerary</h1>
          <p className="text-xl mb-8">With an experienced private driver who knows all the attractions of Sri Lanka</p>
          <div className="flex items-center justify-center space-x-2 bg-white/20 rounded-full px-6 py-2 inline-block">
            <Star className="w-5 h-5 fill-current" />
            <span className="font-semibold">5.0 ★ Rating from 500+ Happy Travelers</span>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-12 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="text-center p-6 bg-gray-50 rounded-lg hover:shadow-lg transition-shadow">
                <div className="text-emerald-600 mb-4">{feature.icon}</div>
                <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Info */}
      <section className="py-8 bg-emerald-50">
        <div className="container mx-auto px-4 text-center">
          <div className="bg-white rounded-lg shadow-md p-6 max-w-4xl mx-auto">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Transparent Pricing - All Inclusive</h2>
            <div className="flex flex-col md:flex-row items-center justify-center space-y-4 md:space-y-0 md:space-x-8">
              <div className="flex items-center space-x-2">
                <IndianRupee className="w-6 h-6 text-emerald-600" />
                <span className="text-lg font-semibold">From USD 1,180 | LKR 354,000</span>
              </div>
              <p className="text-gray-600 text-center md:text-left">
                Includes: Private AC vehicle, experienced driver, fuel, parking, driver accommodation & meals
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Itinerary Tabs */}
      <section className="py-12 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap gap-2 mb-8 justify-center">
            {itineraries.map((itinerary, index) => (
              <button
                key={index}
                onClick={() => setActiveTab(index)}
                className={`px-6 py-3 rounded-full font-medium transition-colors ${
                  activeTab === index
                    ? 'bg-emerald-600 text-white'
                    : 'bg-white text-gray-700 hover:bg-gray-100 shadow'
                }`}
              >
                {itinerary.title}
              </button>
            ))}
          </div>

          {/* Active Itinerary Content */}
          <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-800 mb-2 md:mb-0">{itineraries[activeTab].title}</h2>
              <div className="flex items-center space-x-4">
                <span className="text-xl font-bold text-emerald-600">{itineraries[activeTab].price}</span>
                <span className="text-gray-600">({itineraries[activeTab].lkrPrice})</span>
              </div>
            </div>
            
            {/* Highlights */}
            <div className="mb-8">
              <h3 className="text-lg font-semibold mb-4 text-gray-700">Tour Highlights:</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {itineraries[activeTab].highlights.map((highlight, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <CheckCircle className="w-5 h-5 text-emerald-500 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-600">{highlight}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Overnights */}
            <div className="mb-8">
              <h3 className="text-lg font-semibold mb-4 text-gray-700">Overnight Stays:</h3>
              <div className="flex flex-wrap gap-2">
                {itineraries[activeTab].overnights.map((location, index) => (
                  <span
                    key={index}
                    className="px-4 py-2 bg-emerald-100 text-emerald-800 rounded-full font-medium"
                  >
                    {location}
                  </span>
                ))}
              </div>
            </div>

            {/* Image Gallery */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
              {itineraries[activeTab].images.map((image, index) => (
                <div key={index} className="aspect-square overflow-hidden rounded-lg">
                  <img
                    src={image}
                    alt={`Sri Lanka ${itineraries[activeTab].overnights[Math.floor(index/2)] || 'destination'}`}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                    onError={(e) => {
                      e.target.src = "https://images.unsplash.com/photo-1582467351835-8e8a8a7c7e0d?w=394&h=296&fit=crop";
                    }}
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Final Drop-off */}
          <div className="bg-white rounded-lg shadow-lg p-6 text-center">
            <h3 className="text-xl font-semibold mb-2 text-gray-800">Final Drop-off</h3>
            <p className="text-gray-600">
              Colombo Bandaranaike International Airport (CMB) | Colombo Port | Any Hotel in Colombo or Negombo
            </p>
          </div>
        </div>
      </section>

      {/* Booking Section */}
      <section className="py-16 bg-gradient-to-r from-emerald-600 to-blue-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Book Your 10 Days Sri Lanka Adventure</h2>
          <p className="text-xl mb-8 max-w-3xl mx-auto">
            Experience the perfect blend of Heritage, Culture, Nature, Mountains, Wildlife, and Beaches in Sri Lanka with our professional driver service.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a 
              href="tel:+94723986489" 
              className="bg-white text-emerald-600 px-8 py-3 rounded-full font-semibold hover:bg-gray-100 transition-colors flex items-center justify-center space-x-2"
            >
              <Phone className="w-5 h-5" />
              <span>Call Now: +94 72 398 6489</span>
            </a>
            <a 
              href="mailto:rukshanfx@gmail.com" 
              className="border-2 border-white px-8 py-3 rounded-full font-semibold hover:bg-white/10 transition-colors flex items-center justify-center space-x-2"
            >
              <Mail className="w-5 h-5" />
              <span>Email: rukshanfx@gmail.com</span>
            </a>
          </div>
          <p className="mt-6 text-emerald-100">
            <strong>Available 24/7</strong> - We'll pick you up from Colombo Airport upon arrival!
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-8">
        <div className="container mx-auto px-4 text-center">
          <div className="flex items-center justify-center space-x-3 mb-4">
            <Car className="w-8 h-8 text-emerald-400" />
            <span className="text-xl font-bold">Lanka Wheels & Tours</span>
          </div>
          <p className="text-gray-400 mb-4">
            Professional car with driver services for tourists visiting Sri Lanka - Your trusted local travel partner
          </p>
          <div className="flex items-center justify-center space-x-8 text-sm">
            <div className="flex items-center space-x-2">
              <Phone className="w-4 h-4" />
              <span>+94 72 398 6489</span>
            </div>
            <div className="flex items-center space-x-2">
              <Mail className="w-4 h-4" />
              <span>rukshanfx@gmail.com</span>
            </div>
          </div>
          <p className="text-gray-500 mt-4 text-sm">
            © 2024 Lanka Wheels & Tours. All Rights Reserved. | Sri Lanka Tourism Approved Service Provider
          </p>
        </div>
      </footer>
    </div>
  );
};

export default App;
