import React from "react";
import { Link } from "react-router-dom";
import {
  Facebook,
  Instagram,
  Twitter,
  Youtube,
  Mail,
  Phone,
  MapPin,
  CreditCard,
  ShieldCheck,
  Truck,
} from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-[#f2f1eb] border-t border-gray-200 pt-16 pb-8 text-[#1a1a1a]">
      <div className="max-w-[1400px] mx-auto px-6">
        {/* Top Benefits Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pb-16 border-b border-gray-200">
          <div className="flex items-center space-x-4">
            <div className="bg-white p-3 rounded-full">
              <Truck className="h-6 w-6 stroke-1" />
            </div>
            <div>
              <h4 className="text-[12px] font-bold uppercase tracking-widest">
                Livraison Offerte
              </h4>
              <p className="text-[11px] text-gray-500 uppercase tracking-tighter">
                Dès 50€ d'achat en point relais
              </p>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <div className="bg-white p-3 rounded-full">
              <ShieldCheck className="h-6 w-6 stroke-1" />
            </div>
            <div>
              <h4 className="text-[12px] font-bold uppercase tracking-widest">
                Paiement Sécurisé
              </h4>
              <p className="text-[11px] text-gray-500 uppercase tracking-tighter">
                CB, PayPal, Scalapay (3x ou 4x)
              </p>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <div className="bg-white p-3 rounded-full">
              <Mail className="h-6 w-6 stroke-1" />
            </div>
            <div>
              <h4 className="text-[12px] font-bold uppercase tracking-widest">
                Service Client
              </h4>
              <p className="text-[11px] text-gray-500 uppercase tracking-tighter">
                Réponse en moins de 24h
              </p>
            </div>
          </div>
        </div>

        {/* Links Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-12 py-16">
          <div className="col-span-2 lg:col-span-1">
            <Link to="/" className="flex flex-col items-start mb-6">
              <span className="text-xl font-black tracking-[0.2em] uppercase leading-none">DREAM MARKET</span>
              <span className="text-[9px] tracking-[0.4em] uppercase font-light mt-0.5">EST. 2026</span>
            </Link>
            <p className="text-[12px] text-gray-500 leading-relaxed uppercase tracking-tight">
              Inspiré par vos rêves, conçu pour votre style. Votre destination mode incontournable.
            </p>
          </div>

          <div>
            <h4 className="text-[13px] font-black uppercase tracking-[0.2em] mb-6">
              Boutique
            </h4>
            <ul className="space-y-3 text-[12px] uppercase tracking-widest text-gray-500">
              <li>
                <Link
                  to="/category/women"
                  className="hover:text-black transition-colors"
                >
                  Femme
                </Link>
              </li>
              <li>
                <Link
                  to="/category/men"
                  className="hover:text-black transition-colors"
                >
                  Homme
                </Link>
              </li>
              <li>
                <Link to="/" className="hover:text-black transition-colors">
                  Nouveautés
                </Link>
              </li>
              <li>
                <Link to="/" className="hover:text-black transition-colors">
                  Promotions
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-[13px] font-black uppercase tracking-[0.2em] mb-6">
              Aide
            </h4>
            <ul className="space-y-3 text-[12px] uppercase tracking-widest text-gray-500">
              <li>
                <Link to="/" className="hover:text-black transition-colors">
                  Suivi de commande
                </Link>
              </li>
              <li>
                <Link to="/" className="hover:text-black transition-colors">
                  Livraison
                </Link>
              </li>
              <li>
                <Link to="/" className="hover:text-black transition-colors">
                  Retours
                </Link>
              </li>
              <li>
                <Link to="/" className="hover:text-black transition-colors">
                  FAQ
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-[13px] font-black uppercase tracking-[0.2em] mb-6">
              Légal
            </h4>
            <ul className="space-y-3 text-[12px] uppercase tracking-widest text-gray-500">
              <li>
                <Link to="/" className="hover:text-black transition-colors">
                  CGV
                </Link>
              </li>
              <li>
                <Link to="/" className="hover:text-black transition-colors">
                  Mentions légales
                </Link>
              </li>
              <li>
                <Link to="/" className="hover:text-black transition-colors">
                  Confidentialité
                </Link>
              </li>
              <li>
                <Link to="/" className="hover:text-black transition-colors">
                  Cookies
                </Link>
              </li>
            </ul>
          </div>

          <div className="col-span-2 md:col-span-1 lg:col-span-1">
            <h4 className="text-[13px] font-black uppercase tracking-[0.2em] mb-6">
              Social
            </h4>
            <div className="flex space-x-4">
              <a
                href="#"
                className="p-2 bg-white rounded-full hover:bg-black hover:text-white transition-all"
              >
                <Facebook className="h-4 w-4" />
              </a>
              <a
                href="#"
                className="p-2 bg-white rounded-full hover:bg-black hover:text-white transition-all"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href="#"
                className="p-2 bg-white rounded-full hover:bg-black hover:text-white transition-all"
              >
                <Twitter className="h-4 w-4" />
              </a>
              <a
                href="#"
                className="p-2 bg-white rounded-full hover:bg-black hover:text-white transition-all"
              >
                <Youtube className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-gray-200 pt-8 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <p className="text-[10px] uppercase tracking-[0.2em] text-gray-400">
            &copy; {new Date().getFullYear()} DREAM MARKET. TOUS DROITS
            RÉSERVÉS.
          </p>
          <div className="flex items-center space-x-6 opacity-40 grayscale h-4">
            <span className="text-[10px] font-bold border px-1">VISA</span>
            <span className="text-[10px] font-bold border px-1">
              MASTERCARD
            </span>
            <span className="text-[10px] font-bold border px-1">PAYPAL</span>
            <span className="text-[10px] font-bold border px-1">AMEX</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
