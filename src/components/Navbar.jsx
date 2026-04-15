import React from "react";
import { Link, NavLink } from "react-router-dom";
import { ShoppingBag, User, Heart, Search, Globe } from "lucide-react";
import { useSelector } from "react-redux";
import { selectCartItemsCount } from "../redux/cartSlice";

const Navbar = () => {
  const cartItemsCount = useSelector(selectCartItemsCount);

  return (
    <header className="w-full">
      {/* Promo Banner */}
      <div className="bg-black text-white text-[11px] py-2 text-center uppercase tracking-widest">
        Abonnez-vous à la newsletter et profitez de -10% sur votre commande <Link to="#" className="underline font-bold ml-1">S'inscrire</Link>
      </div>

      {/* Main Header */}
      <nav className="bg-[#f2f1eb] border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-[1400px] mx-auto px-6 h-20 flex items-center justify-between">
          
          {/* Left: Logo & Main Nav */}
          <div className="flex items-center space-x-12">
            <Link to="/" className="flex flex-col items-center">
              <span className="text-2xl font-black tracking-[0.2em] uppercase leading-none">DREAM MARKET</span>
              <span className="text-[10px] tracking-[0.4em] uppercase font-light mt-0.5">EST. 2026</span>
            </Link>

            <div className="hidden lg:flex items-center space-x-8">
              <NavLink 
                to="/category/women" 
                className={({ isActive }) => `text-[13px] font-bold uppercase tracking-widest hover:opacity-70 transition-opacity ${isActive ? 'border-b-2 border-black pb-1' : ''}`}
              >
                FEMME <span className="text-[10px] ml-1">⌄</span>
              </NavLink>
              <NavLink 
                to="/category/men" 
                className={({ isActive }) => `text-[13px] font-bold uppercase tracking-widest hover:opacity-70 transition-opacity ${isActive ? 'border-b-2 border-black pb-1' : ''}`}
              >
                HOMME <span className="text-[10px] ml-1">⌄</span>
              </NavLink>
            </div>
          </div>

          {/* Middle: Search Bar */}
          <div className="flex-grow max-w-md mx-12 hidden md:block">
            <div className="relative group">
              <input 
                type="text" 
                placeholder="Rechercher dans notre catalogue" 
                className="w-full bg-white px-4 py-2.5 text-[13px] border border-transparent focus:border-gray-300 outline-none transition-all placeholder:text-gray-400"
              />
              <Search className="absolute right-4 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-500" />
            </div>
          </div>

          {/* Right: Icons */}
          <div className="flex items-center space-x-6">
            <button className="hover:opacity-60 transition-opacity">
              <Globe className="h-5 w-5" />
            </button>
            <button className="hover:opacity-60 transition-opacity">
              <User className="h-5 w-5" />
            </button>
            <button className="hover:opacity-60 transition-opacity">
              <Heart className="h-5 w-5" />
            </button>
            <Link to="/cart" className="relative hover:opacity-60 transition-opacity">
              <ShoppingBag className="h-5 w-5" />
              {cartItemsCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-black text-white text-[9px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
                  {cartItemsCount}
                </span>
              )}
            </Link>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
