"use client";
import { useState, useEffect } from "react";
import { ShoppingBag, Upload, User, Search, Loader2, X, Phone, LogOut } from "lucide-react";
import { Toaster, toast } from "react-hot-toast";
import { supabase } from "../supabase"; 
import Link from "next/link";

export default function Home() {
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  
  // Auth State
  const [user, setUser] = useState<any>(null);

  // Modal State
  const [showModal, setShowModal] = useState(false);
  const [phone, setPhone] = useState("");
  const [isPaying, setIsPaying] = useState(false);
  const [paymentSent, setPaymentSent] = useState(false);

  useEffect(() => {
    // Fetch Products
    async function fetchProducts() {
      const { data, error } = await supabase
        .from('products')
        .select('*')
        .eq('is_sold', false)
        .order('created_at', { ascending: false });

      if (!error && data) {
        setProducts(data);
      }
      setLoading(false);
    }
    fetchProducts();

    // Check Auth Session
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user || null);
    });

    const { data: authListener } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user || null);
    });

    return () => authListener.subscription.unsubscribe();
  }, []);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    toast.success("Logged out");
  };

  const handleMpesaPayment = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsPaying(true);

    if (!user) {
      toast.error("You must be logged in to register.");
      setIsPaying(false);
      return;
    }

    let formattedPhone = phone;
    if (phone.startsWith("0")) formattedPhone = "254" + phone.slice(1);
    if (phone.startsWith("+")) formattedPhone = phone.slice(1);

    try {
      const res = await fetch("/api/mpesa", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ 
          phone: formattedPhone, 
          amount: 50,
          userId: user.id // <-- Send the user ID to the backend!
        }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Payment failed");

      setPaymentSent(true);
      toast.success("STK Push sent! Check your phone.");
    } catch (error: any) {
      toast.error(error.message);
    } finally {
      setIsPaying(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 font-sans relative">
      <Toaster position="top-right" />
      
      {/* Registration Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/60 z-[100] flex items-center justify-center p-4 backdrop-blur-sm">
          <div className="bg-white rounded-2xl p-8 max-w-md w-full shadow-2xl relative">
            <button 
              onClick={() => { setShowModal(false); setPaymentSent(false); setPhone(""); }}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-700"
            >
              <X size={24} />
            </button>
            
            <div className="text-center mb-6">
              <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Phone className="text-green-600" size={32} />
              </div>
              <h2 className="text-2xl font-bold text-gray-900">Activate Account</h2>
              <p className="text-gray-500 mt-2">Pay KES 50 via M-Pesa to start buying on SokoHub.</p>
            </div>

            {paymentSent ? (
              <div className="text-center py-6">
                <div className="bg-green-50 text-green-700 p-4 rounded-xl mb-4">
                  <p className="font-bold">Check your phone!</p>
                  <p className="text-sm mt-1">Enter your M-Pesa PIN to complete the payment.</p>
                </div>
                <button 
                  onClick={() => { setShowModal(false); setPaymentSent(false); setPhone(""); }}
                  className="w-full bg-gray-100 text-gray-700 font-bold py-3 rounded-xl hover:bg-gray-200 transition"
                >
                  Close
                </button>
              </div>
            ) : (
              <form onSubmit={handleMpesaPayment}>
                <label className="block text-sm font-medium text-gray-700 mb-2">M-Pesa Phone Number</label>
                <input
                  type="tel"
                  placeholder="e.g. 0712345678"
                  required
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none transition mb-4"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                />
                <button
                  type="submit"
                  disabled={isPaying}
                  className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-4 rounded-xl transition flex justify-center items-center shadow-lg shadow-green-600/30 disabled:opacity-70"
                >
                  {isPaying ? <Loader2 className="animate-spin" /> : "Pay KES 50 with M-Pesa"}
                </button>
              </form>
            )}
          </div>
        </div>
      )}

      {/* Navbar */}
      <nav className="bg-white border-b sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <Link href="/" className="text-2xl font-extrabold text-blue-600 flex items-center gap-2 cursor-pointer">
            <ShoppingBag /> SokoHub
          </Link>
          
          <div className="hidden md:flex flex-1 mx-8 max-w-xl relative">
            <Search className="absolute left-3 top-2.5 text-gray-400" size={20} />
            <input 
              type="text" 
              placeholder="Search products..." 
              className="w-full bg-gray-100 rounded-full py-2 pl-10 pr-4 outline-none focus:ring-2 focus:ring-blue-500 transition"
            />
          </div>

          <div className="flex gap-4 items-center">
            {user ? (
              <button 
                onClick={handleLogout}
                className="flex items-center gap-2 text-gray-600 hover:text-red-600 font-medium transition"
              >
                <LogOut size={18} /> Logout
              </button>
            ) : (
              <Link 
                href="/login" 
                className="flex items-center gap-2 text-gray-600 hover:text-blue-600 font-medium transition"
              >
                <User size={18} /> Login
              </Link>
            )}
            
            <Link 
              href="/sell" 
              className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-full font-medium flex items-center gap-2 transition shadow-md hover:shadow-lg"
            >
              <Upload size={18} /> Sell
            </Link>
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
          <button 
            onClick={() => setShowModal(true)}
            className="bg-white text-blue-700 px-8 py-3 rounded-full font-bold text-lg hover:bg-gray-100 transition shadow-xl hover:-translate-y-1"
          >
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
        </div>
        
        {loading ? (
          <div className="flex justify-center items-center py-20">
            <Loader2 className="animate-spin text-blue-600" size={40} />
          </div>
        ) : products.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-2xl border border-dashed border-gray-300">
            <h4 className="text-xl font-bold text-gray-700 mb-2">No products yet</h4>
            <p className="text-gray-500 mb-6">Be the first to list an item on SokoHub!</p>
            <Link href="/sell" className="inline-block bg-blue-600 text-white px-6 py-2 rounded-full font-medium hover:bg-blue-700 transition">
              Upload an Item
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {products.map((product) => (
              <div key={product.id} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-xl hover:-translate-y-1 transition duration-300 group cursor-pointer">
                <div className="h-56 bg-gray-200 relative overflow-hidden">
                  {product.image_url ? (
                    <img 
                      src={product.image_url} 
                      alt={product.title} 
                      className="w-full h-full object-cover group-hover:scale-105 transition duration-500" 
                    />
                  ) : (
                    <div className="flex items-center justify-center h-full text-gray-400">No Image</div>
                  )}
                </div>
                <div className="p-5">
                  <h4 className="text-lg font-bold text-gray-900 truncate mb-2">{product.title}</h4>
                  <div className="flex items-center justify-between">
                    <span className="text-xl font-black text-blue-600">KES {Number(product.price).toLocaleString()}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}