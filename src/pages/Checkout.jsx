import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { CheckCircle, ArrowLeft, ChevronRight } from "lucide-react";
import { useSelector, useDispatch } from "react-redux";
import {
  selectCartItems,
  selectCartTotal,
  clearCart,
} from "../redux/cartSlice";

const Checkout = () => {
  const cart = useSelector(selectCartItems);
  const cartTotal = useSelector(selectCartTotal);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [orderPlaced, setOrderPlaced] = useState(false);

  const handlePlaceOrder = (e) => {
    e.preventDefault();
    setOrderPlaced(true);
    setTimeout(() => {
      dispatch(clearCart());
      navigate("/");
    }, 5000);
  };

  if (orderPlaced) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[70vh] px-6 text-[#1a1a1a]">
        <div className="w-20 h-20 bg-black text-white rounded-full flex items-center justify-center mb-8 animate-bounce">
          <CheckCircle className="h-10 w-10" />
        </div>
        <h2 className="text-[24px] font-black uppercase tracking-[0.2em] mb-4 text-center">
          Merci pour votre commande !
        </h2>
        <p className="text-[13px] text-gray-500 text-center mb-8 max-w-md uppercase tracking-widest">
          Votre commande a été validée. Vous recevrez un e-mail de confirmation
          d'ici quelques instants.
        </p>
        <p className="text-[11px] font-bold text-gray-400 uppercase tracking-widest animate-pulse">
          Redirection vers l'accueil dans 5 secondes...
        </p>
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh]">
        <h2 className="text-[18px] font-bold uppercase tracking-[0.2em] mb-6">
          Aucun article à régler
        </h2>
        <Link to="/" className="btn-black text-[12px]">
          Retour à la boutique
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-[#fdfdf8] min-h-screen">
      <div className="max-w-[1400px] mx-auto px-6 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          
          <div className="lg:col-span-7 space-y-12">
            <section>
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-[16px] font-black uppercase tracking-[0.2em]">
                  Contact
                </h2>
                <div className="text-[11px] uppercase tracking-widest space-x-4">
                  <button className="underline hover:text-gray-500">
                    Se connecter
                  </button>
                  <button className="underline hover:text-gray-500">
                    Créer un compte
                  </button>
                </div>
              </div>
              <input
                type="email"
                placeholder="E-mail"
                className="w-full bg-white border border-gray-200 px-4 py-3 text-[13px] focus:border-black outline-none transition-colors"
              />
              <label className="flex items-start space-x-3 mt-4 cursor-pointer group">
                <input type="checkbox" className="mt-1 accent-black" />
                <span className="text-[11px] text-gray-500 leading-relaxed uppercase tracking-tight group-hover:text-black transition-colors">
                  Je rejoins la newsletter Brentiny pour profiter de
                  collections, d'offres exclusives et de petites attentions.
                </span>
              </label>
            </section>

            <section>
              <h2 className="text-[16px] font-black uppercase tracking-[0.2em] mb-6">
                Adresse de livraison
              </h2>
              <form
                onSubmit={handlePlaceOrder}
                className="grid grid-cols-2 gap-4"
              >
                <div className="col-span-2">
                  <select className="w-full bg-white border border-gray-200 px-4 py-3 text-[13px] focus:border-black outline-none appearance-none">
                    <option>France</option>
                    <option>Belgique</option>
                    <option>Suisse</option>
                  </select>
                </div>
                <input
                  type="text"
                  placeholder="Nom"
                  className="bg-white border border-gray-200 px-4 py-3 text-[13px] focus:border-black outline-none"
                  required
                />
                <input
                  type="text"
                  placeholder="Prénom"
                  className="bg-white border border-gray-200 px-4 py-3 text-[13px] focus:border-black outline-none"
                  required
                />
                <div className="col-span-2 relative">
                  <input
                    type="text"
                    placeholder="Adresse"
                    className="w-full bg-white border border-gray-200 px-4 py-3 text-[13px] focus:border-black outline-none"
                    required
                  />
                </div>
                <input
                  type="text"
                  placeholder="Code postal"
                  className="bg-white border border-gray-200 px-4 py-3 text-[13px] focus:border-black outline-none"
                  required
                />
                <input
                  type="text"
                  placeholder="Ville"
                  className="bg-white border border-gray-200 px-4 py-3 text-[13px] focus:border-black outline-none"
                  required
                />

                <div className="col-span-2 pt-8">
                  <button
                    type="submit"
                    className="w-full btn-black text-[14px]"
                  >
                    PAYER {cartTotal.toFixed(2)} €
                  </button>
                </div>
              </form>
            </section>
          </div>

          
          <div className="lg:col-span-5">
            <div className="bg-[#f2f1eb] p-8 space-y-8 sticky top-24">
              <h2 className="text-[14px] font-black uppercase tracking-[0.2em] border-b border-gray-200 pb-4">
                Panier
              </h2>

              <div className="max-h-[400px] overflow-y-auto space-y-6 pr-2 custom-scrollbar">
                {cart.map((item) => (
                  <div key={item.id} className="flex space-x-4 items-center">
                    <div className="w-16 h-20 bg-white flex items-center justify-center p-2 relative flex-shrink-0">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="max-h-full max-w-full object-contain"
                      />
                      <span className="absolute -top-2 -right-2 bg-black text-white text-[9px] w-5 h-5 rounded-full flex items-center justify-center font-bold">
                        {item.quantity}
                      </span>
                    </div>
                    <div className="flex-grow">
                      <h4 className="text-[12px] font-bold uppercase tracking-tight line-clamp-2">
                        {item.title}
                      </h4>
                      <p className="text-[10px] text-gray-400 uppercase tracking-widest mt-1">
                        M / Rouille
                      </p>
                    </div>
                    <span className="text-[13px] font-black">
                      {(item.price * item.quantity).toFixed(2)} €
                    </span>
                  </div>
                ))}
              </div>

              <div className="space-y-4 pt-6 border-t border-gray-200">
                <div className="flex space-x-2">
                  <input
                    type="text"
                    placeholder="Code de réduction ou carte cadeau"
                    className="flex-grow bg-white border border-gray-200 px-4 py-2 text-[12px] outline-none focus:border-black"
                  />
                  <button className="bg-white border border-gray-200 px-6 py-2 text-[12px] font-bold hover:bg-black hover:text-white transition-colors">
                    Valider
                  </button>
                </div>

                <div className="space-y-2 text-[13px]">
                  <div className="flex justify-between text-gray-500">
                    <span>Sous-total:</span>
                    <span className="font-bold text-black">
                      {cartTotal.toFixed(2)} €
                    </span>
                  </div>
                  <div className="flex justify-between text-gray-500">
                    <span>Livraison:</span>
                    <span className="font-bold text-black">9,99 €</span>
                  </div>
                  <div className="flex justify-between text-[18px] font-black pt-4 border-t border-gray-200">
                    <span>Total</span>
                    <span>{(cartTotal + 9.99).toFixed(2)} €</span>
                  </div>
                  <p className="text-[10px] text-gray-400 uppercase tracking-widest text-right">
                    Dont {((cartTotal + 9.99) * 0.2).toFixed(2)} € de TVA
                    incluse
                  </p>
                </div>
              </div>

              <div className="pt-4">
                <h3 className="text-[12px] font-black uppercase tracking-[0.2em] mb-4">
                  Vous aimerez aussi
                </h3>
                <div className="grid grid-cols-2 gap-4">
                  <div className="flex space-x-3 items-center opacity-60 hover:opacity-100 transition-opacity cursor-pointer">
                    <div className="w-12 h-16 bg-white p-2">
                      <img
                        src={cart[0]?.image}
                        alt="rec"
                        className="h-full w-full object-contain"
                      />
                    </div>
                    <div className="text-[10px] uppercase font-bold tracking-tight">
                      Jean Skinny
                      <br />
                      39,00 €
                    </div>
                  </div>
                  <div className="flex space-x-3 items-center opacity-60 hover:opacity-100 transition-opacity cursor-pointer">
                    <div className="w-12 h-16 bg-white p-2">
                      <img
                        src={cart[1]?.image || cart[0]?.image}
                        alt="rec"
                        className="h-full w-full object-contain"
                      />
                    </div>
                    <div className="text-[10px] uppercase font-bold tracking-tight">
                      Robe Longue
                      <br />
                      53,91 €
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
