"use client";
import { useState, useEffect } from "react";
import { ShoppingBag, Upload, User, Search } from "lucide-react";
import { Toaster } from "react-hot-toast";

// Mock data to see the UI instantly (we will connect the database later)
const MOCK_PRODUCTS = [
  { id: "1", title: "iPhone 13 Pro - 256GB", price: 85000, image_url: "https://images.unsplash.com/photo-1632661674596-df8be070a5c5?w=500&q=80" },
  { id: "2", title: "Sony WH-1000XM4", price: 32000, image_url: "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=500&q=80" },
  { id: "3", title: "Leather Jacket", price: 4500, image_url: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=500&q=80" },
  { id: "4", title: "Mountain Bike", price: 18000, image_url: "https://images.unsplash.com/photo-1532298229144-0ec0c57515c7?w=500&q=80" },
  { id: "5", title: "Vintage Camera", price: 12000, image_url: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=500&q=80" },
  { id: "6", title: "Gaming Chair", price: 22000, image_url: "https://images.unsplash.com/photo-1598550476439-6847785fcea6?w=500&q=80" },
];

export default function Home() {
  const [products, setProducts] = useState(MOCK_PRODUCTS);

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 font-sans">
      <Toaster position="top-right" />
      
      {/* Navbar */}
      <nav className="bg-white border-b sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <h1 className="text-2xl font-extrabold text-blue-600 flex items-center gap-2 cursor-pointer">
            <ShoppingBag /> SokoHub
          </h1>
          
          <div className="hidden md:flex flex-1 mx-8 max-w-xl relative">
            <Search className="absolute left-3 top-2.5 text-gray-400" size={20} />
            <input 
              type="text" 
              placeholder="Search products..." 
              className="w-full bg-gray-100 rounded-full py-2 pl-10 pr-4 outline-none focus:ring-2 focus:ring-blue-500 transition"
            />
          </div>

          <div className="flex gap-4">
            <button className="flex items-center gap-2 text-gray-600 hover:text-blue-600 font-medium transition">
              <User size={18} /> Login
            </button>
            <button className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-full font-medium flex items-center gap-2 transition shadow-md hover:shadow-lg">
              <Upload size={18} /> Sell
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-black mb-4 tracking-tight">
            Buy & Sell Locally with <span className="text-yellow-400">M-Pesa</span>
          </h2>
          <p className="text-lg md:text-xl text-blue-100 max-w-2xl mx-auto mb-8">
            Join thousands of Kenyans trading safely. Register your account for just KES 50 and start trading today.
          </p>
          <button className="bg-white text-blue-700 px-8 py-3 rounded-full font-bold text-lg hover:bg-gray-100 transition shadow-xl hover:-translate-y-1">
            Register Now - KES 50
          </button>
        </div>
      </header>

      {/* Product Grid */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex justify-between items-end mb-8">
          <div>
            <h3 className="text-2xl font-bold text-gray-900">Fresh Listings</h3>
            <p className="text-gray-500 mt-1">Discover what's new near you</p>
          </div>
          <button className="text-blue-600 font-semibold hover:underline">View All</button>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {products.map((product) => (
            <div key={product.id} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-xl hover:-translate-y-1 transition duration-300 group cursor-pointer">
              <div className="h-56 bg-gray-200 relative overflow-hidden">
                <img 
                  src={product.image_url} 
                  alt={product.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-500" 
                />
              </div>
              <div className="p-5">
                <h4 className="text-lg font-bold text-gray-900 truncate mb-2">{product.title}</h4>
                <div className="flex items-center justify-between">
                  <span className="text-xl font-black text-blue-600">KES {product.price.toLocaleString()}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}