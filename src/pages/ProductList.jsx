import React, { useState, useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { Loader2, Heart } from "lucide-react";

const API_URL = "https://fakestoreapi.com";

const ProductList = () => {
  const { categoryName } = useParams();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  
  const categoryMap = {
    women: "women's clothing",
    men: "men's clothing",
  };

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        let url = `${API_URL}/products`;
        if (categoryName && categoryMap[categoryName]) {
          url = `${API_URL}/products/category/${categoryMap[categoryName]}`;
        }

        const res = await fetch(url);
        const data = await res.json();
        setProducts(data);
      } catch (error) {
        console.error("Error fetching data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [categoryName]);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-[60vh]">
        <Loader2 className="h-8 w-8 text-black animate-spin" />
      </div>
    );
  }

  return (
    <div className="bg-[#fdfdf8]">
      
      {!categoryName && (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2">
            <Link
              to="/category/women"
              className="relative h-[600px] group overflow-hidden cursor-pointer"
            >
              <img
                src="https://images.unsplash.com/photo-1581044777550-4cfa60707c03?q=80&w=1972&auto=format&fit=crop"
                alt="Femme"
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <button className="bg-white px-12 py-3 text-[14px] font-bold uppercase tracking-widest hover:bg-black hover:text-white transition-colors duration-300">
                  FEMME
                </button>
              </div>
            </Link>
            <Link
              to="/category/men"
              className="relative h-[600px] group overflow-hidden cursor-pointer border-l border-white"
            >
              <img
                src="https://images.unsplash.com/photo-1488161628813-04466f872be2?q=80&w=1964&auto=format&fit=crop"
                alt="Homme"
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <button className="bg-white px-12 py-3 text-[14px] font-bold uppercase tracking-widest hover:bg-black hover:text-white transition-colors duration-300">
                  HOMME
                </button>
              </div>
            </Link>
          </div>

          
          <div className="max-w-[1400px] mx-auto px-6 mt-20">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
              <div className="space-y-6">
                <h2 className="text-[32px] font-black uppercase tracking-[0.2em] leading-tight">
                  Nouvelle Collection Femme
                </h2>
                <p className="text-[14px] text-gray-500 uppercase tracking-widest">
                  Découvrez les dernières tendances de la saison.
                </p>
                <Link
                  to="/category/women"
                  className="inline-block btn-black text-[12px] px-12"
                >
                  Voir la sélection
                </Link>
              </div>
              <div className="relative aspect-[4/5] overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1525507119028-ed4c629a60a3?q=80&w=1935&auto=format&fit=crop"
                  alt="Nouvelle Collection Femme"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-1000"
                />
              </div>
            </div>
          </div>
        </>
      )}

      
      <div className="max-w-[1400px] mx-auto px-6 py-20">
        <h2 className="text-[18px] font-black uppercase tracking-[0.2em] mb-12 border-b border-gray-100 pb-6">
          {categoryName
            ? categoryName === "women"
              ? "Collections Femme"
              : "Collections Homme"
            : "Toutes les nouveautés"}
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-x-6 gap-y-12">
          {products.map((product) => (
            <div key={product.id} className="group flex flex-col">
              <Link
                to={`/product/${product.id}`}
                className="relative aspect-[3/4] bg-white overflow-hidden mb-4"
              >
                <img
                  src={product.image}
                  alt={product.title}
                  className="w-full h-full object-contain p-4 group-hover:scale-105 transition-transform duration-700"
                />
                <span className="badge-new">NOUVEAU</span>
                <button className="absolute bottom-4 right-4 bg-white/80 p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity hover:bg-white">
                  <Heart className="h-4 w-4" />
                </button>
              </Link>

              <div className="flex flex-col space-y-1">
                <Link
                  to={`/product/${product.id}`}
                  className="text-[13px] text-gray-800 hover:opacity-70 transition-opacity line-clamp-2 min-h-[40px]"
                >
                  {product.title}
                </Link>
                <span className="text-[14px] font-black tracking-tight">
                  {product.price.toFixed(2)} €
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProductList;
