import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import {
  Loader2,
  ArrowLeft,
  Heart,
  ChevronRight,
  Share2,
  Info,
} from "lucide-react";
import { useDispatch } from "react-redux";
import { addToCart } from "../redux/cartSlice";

const API_URL = "https://fakestoreapi.com";

const ProductDetail = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedSize, setSelectedSize] = useState("M");
  const dispatch = useDispatch();

  useEffect(() => {
    const fetchProduct = async () => {
      setLoading(true);
      try {
        const response = await fetch(`${API_URL}/products/${id}`);
        const data = await response.json();
        setProduct(data);
      } catch (error) {
        console.error("Error fetching product:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-[60vh]">
        <Loader2 className="h-8 w-8 text-black animate-spin" />
      </div>
    );
  }

  if (!product) return null;

  return (
    <div className="bg-[#fdfdf8] min-h-screen">
      <div className="max-w-[1400px] mx-auto px-6 py-6 flex items-center space-x-2 text-[11px] uppercase tracking-widest text-gray-400">
        <Link to="/" className="hover:text-black">
          Accueil
        </Link>
        <ChevronRight className="h-3 w-3" />
        <span className="text-black">{product.category}</span>
      </div>

      <div className="max-w-[1400px] mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 pb-20">
        <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-white aspect-[3/4] flex items-center justify-center p-12 relative">
            <img
              src={product.image}
              alt={product.title}
              className="max-h-full max-w-full object-contain"
            />
            <button className="absolute top-4 right-4 p-2 hover:opacity-60">
              <Share2 className="h-4 w-4" />
            </button>
          </div>
          <div className="bg-white aspect-[3/4] flex items-center justify-center p-12">
            <img
              src={product.image}
              alt={product.title}
              className="max-h-full max-w-full object-contain opacity-50 grayscale"
            />
          </div>
          <div className="bg-white aspect-[3/4] flex items-center justify-center p-12">
            <img
              src={product.image}
              alt={product.title}
              className="max-h-full max-w-full object-contain scale-150 origin-center"
            />
          </div>
          <div className="bg-white aspect-[3/4] flex items-center justify-center p-12">
            <img
              src={product.image}
              alt={product.title}
              className="max-h-full max-w-full object-contain rotate-12"
            />
          </div>
        </div>

        <div className="lg:col-span-4 lg:sticky lg:top-24 h-fit space-y-8">
          <div>
            <h1 className="text-[20px] font-bold tracking-tight mb-2 uppercase">
              {product.title}
            </h1>
            <p className="text-[12px] text-gray-500 uppercase tracking-widest mb-4">
              Référence: 56{product.id}72
            </p>
            <div className="text-[24px] font-black tracking-tighter">
              {product.price.toFixed(2)} €
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-widest">
              <span>Taille</span>
              <button className="underline text-gray-400">
                Guide des tailles
              </button>
            </div>
            <div className="flex space-x-2">
              {["S", "M", "L", "XL"].map((size) => (
                <button
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  className={`w-12 h-12 text-[13px] border transition-all flex items-center justify-center ${
                    selectedSize === size
                      ? "border-black bg-black text-white"
                      : "border-gray-200 hover:border-black"
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
            <p className="text-[11px] text-red-600 font-bold flex items-center">
              <span className="w-2 h-2 bg-red-600 rounded-full mr-2"></span>
              Plus que quelques unités en stock
            </p>
          </div>

          <div className="flex space-x-2">
            <button
              onClick={() => dispatch(addToCart(product))}
              className="flex-grow btn-black text-[14px]"
            >
              AJOUTER AU PANIER
            </button>
            <button className="p-4 border border-gray-200 hover:border-black transition-colors">
              <Heart className="h-5 w-5" />
            </button>
          </div>

          <div className="pt-8 border-t border-gray-100 space-y-4">
            <div className="flex items-center space-x-4 text-[12px] tracking-tight">
              <Info className="h-4 w-4 text-gray-400" />
              <span>Livraison express disponible estimée le 10/04/2026</span>
            </div>
            <div className="bg-[#f2f1eb] p-4 text-[11px] font-bold uppercase tracking-widest text-center">
              Payez en 3 ou 4* fois avec{" "}
              <span className="text-black">scalapay</span>
            </div>
          </div>

          <div className="space-y-4 pt-4">
            <details className="group border-b border-gray-100 pb-4 cursor-pointer">
              <summary className="flex items-center justify-between list-none text-[12px] font-bold uppercase tracking-widest">
                Description{" "}
                <ChevronRight className="h-4 w-4 group-open:rotate-90 transition-transform" />
              </summary>
              <p className="text-[13px] text-gray-600 mt-4 leading-relaxed">
                {product.description}
              </p>
            </details>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
