import React from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Trash2,
  Plus,
  Minus,
  ArrowRight,
  ShoppingBag,
  Info,
  ShieldCheck,
} from "lucide-react";
import { useSelector, useDispatch } from "react-redux";
import {
  selectCartItems,
  selectCartTotal,
  removeFromCart,
  updateQuantity,
} from "../redux/cartSlice";

const Cart = () => {
  const cart = useSelector(selectCartItems);
  const cartTotal = useSelector(selectCartTotal);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  if (cart.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] px-6 text-[#1a1a1a]">
        <ShoppingBag className="h-12 w-12 mb-6 stroke-1" />
        <h2 className="text-[18px] font-bold uppercase tracking-[0.2em] mb-4 text-center">
          Votre panier est vide
        </h2>
        <Link to="/" className="btn-black text-[12px] px-12">
          Découvrir les nouveautés
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-[#fdfdf8] min-h-screen py-12">
      <div className="max-w-[1400px] mx-auto px-6">
        <h1 className="text-[20px] font-black uppercase tracking-[0.2em] mb-12 border-b border-gray-100 pb-6">
          Panier
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          <div className="lg:col-span-8 space-y-8">
            {cart.map((item) => (
              <div
                key={item.id}
                className="flex space-x-6 pb-8 border-b border-gray-100 group"
              >
                <Link
                  to={`/product/${item.id}`}
                  className="w-32 aspect-[3/4] bg-white flex items-center justify-center p-4 flex-shrink-0"
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    className="max-h-full max-w-full object-contain"
                  />
                </Link>

                <div className="flex-grow flex flex-col justify-between py-1">
                  <div className="flex justify-between items-start">
                    <div>
                      <Link
                        to={`/product/${item.id}`}
                        className="text-[14px] font-bold uppercase tracking-tight hover:opacity-70 transition-opacity line-clamp-1"
                      >
                        {item.title}
                      </Link>
                      <p className="text-[11px] text-gray-400 uppercase tracking-widest mt-1">
                        Taille: M
                      </p>
                    </div>
                    <button
                      onClick={() => dispatch(removeFromCart(item.id))}
                      className="text-gray-400 hover:text-black transition-colors"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>

                  <div className="flex items-center justify-between mt-6">
                    <div className="flex items-center space-x-4 border border-gray-200 px-3 py-2">
                      <button
                        onClick={() =>
                          dispatch(updateQuantity({ id: item.id, delta: -1 }))
                        }
                        className="hover:opacity-60 transition-opacity"
                      >
                        <Minus className="h-3 w-3" />
                      </button>
                      <span className="text-[13px] font-bold w-4 text-center">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() =>
                          dispatch(updateQuantity({ id: item.id, delta: 1 }))
                        }
                        className="hover:opacity-60 transition-opacity"
                      >
                        <Plus className="h-3 w-3" />
                      </button>
                    </div>
                    <span className="text-[16px] font-black">
                      {item.price.toFixed(2)} €
                    </span>
                  </div>
                </div>
              </div>
            ))}

            <div className="pt-8 space-y-6">
              <div className="flex items-center space-x-4 text-[12px] tracking-tight text-gray-600">
                <ShieldCheck className="h-5 w-5 text-green-600" />
                <span>
                  Paiement 100% sécurisé et protection de vos données
                  personnelles
                </span>
              </div>
              <div className="flex items-center space-x-4 text-[12px] tracking-tight text-gray-600">
                <Info className="h-5 w-5 text-blue-600" />
                <span>
                  Retours gratuits sous 30 jours pour tous les membres du club
                </span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-4">
            <div className="bg-[#f2f1eb] p-8 sticky top-24 space-y-8">
              <h2 className="text-[14px] font-black uppercase tracking-[0.2em]">
                Résumé de la commande
              </h2>

              <div className="space-y-4 border-b border-gray-200 pb-6 text-[13px]">
                <div className="flex justify-between">
                  <span className="text-gray-500">Sous-total</span>
                  <span className="font-bold">{cartTotal.toFixed(2)} €</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Livraison</span>
                  <span className="text-green-600 font-bold">OFFERTE</span>
                </div>
                <div className="flex justify-between text-[11px] text-gray-400 uppercase tracking-widest pt-4">
                  <span>Dont TVA incluse</span>
                  <span>{(cartTotal * 0.2).toFixed(2)} €</span>
                </div>
              </div>

              <div className="flex justify-between items-center text-[18px] font-black uppercase tracking-tighter">
                <span>Total</span>
                <span>{cartTotal.toFixed(2)} €</span>
              </div>

              <button
                onClick={() => navigate("/checkout")}
                className="w-full btn-black text-[14px] flex items-center justify-center space-x-3"
              >
                <span>VALIDER MA COMMANDE</span>
                <ArrowRight className="h-4 w-4" />
              </button>

              <div className="space-y-4 pt-4 text-[11px] text-gray-500 text-center uppercase tracking-widest">
                <p>Besoin d'aide ? 01 84 80 04 05</p>
                <div className="flex justify-center space-x-4 opacity-50 grayscale">
                  <span className="font-bold border px-1">VISA</span>
                  <span className="font-bold border px-1">MASTERCARD</span>
                  <span className="font-bold border px-1">PAYPAL</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
