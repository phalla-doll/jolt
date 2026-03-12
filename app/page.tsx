import Image from "next/image";
import { Search, ShoppingBag, User, Heart, SlidersHorizontal } from "lucide-react";

export default function Home() {
  const products = [
    {
      id: 1,
      name: "Jaq Liquer Jacket",
      price: "$139.00",
      image: "https://picsum.photos/seed/jacket1/400/500",
      isFavorite: true,
      isLimited: false,
    },
    {
      id: 2,
      name: "Blizzard Blocker Jacket",
      price: "$129.00",
      image: "https://picsum.photos/seed/jacket2/400/500",
      isFavorite: false,
      isLimited: false,
    },
    {
      id: 3,
      name: "Nanga Sandal",
      price: "$150.00",
      image: "https://picsum.photos/seed/jacket3/400/500",
      isFavorite: false,
      isLimited: true,
    },
    {
      id: 4,
      name: "Frontier Jacket",
      price: "$139.00",
      image: "https://picsum.photos/seed/jacket4/400/500",
      isFavorite: false,
      isLimited: false,
    },
  ];

  return (
    <div className="min-h-screen bg-white text-zinc-900 font-sans selection:bg-zinc-900 selection:text-white">
      {/* Top Banner */}
      <div className="bg-[#111111] text-zinc-300 text-[11px] py-2.5 flex justify-center items-center gap-3 font-medium tracking-wide">
        <p>New Season Coming! Discount 10% for all product! Check out now!</p>
        <span className="bg-white/10 px-2 py-0.5 rounded text-[10px] font-mono text-white">20:48</span>
      </div>

      {/* Navbar */}
      <nav className="max-w-[1440px] mx-auto px-6 md:px-12 py-6 flex items-center justify-between">
        <div className="text-2xl font-bold tracking-tight">Jolt</div>
        
        <div className="hidden md:flex items-center gap-8 text-[14px] text-zinc-500">
          <a href="#" className="text-zinc-900 font-medium">Categories</a>
          <a href="#" className="hover:text-zinc-900 transition-colors">Collections</a>
          <a href="#" className="hover:text-zinc-900 transition-colors">Store</a>
          <a href="#" className="hover:text-zinc-900 transition-colors">Blog</a>
          <a href="#" className="hover:text-zinc-900 transition-colors">Find Store</a>
        </div>

        <div className="flex items-center gap-6 text-[14px] font-medium text-zinc-900">
          <button className="flex items-center gap-2 hover:text-zinc-500 transition-colors">
            <Search className="w-4 h-4" strokeWidth={1.5} />
            <span className="hidden sm:inline">Search</span>
          </button>
          <button className="flex items-center gap-2 hover:text-zinc-500 transition-colors">
            <ShoppingBag className="w-4 h-4" strokeWidth={1.5} />
            <span className="hidden sm:inline">Chart (0)</span>
          </button>
          <button className="flex items-center gap-2 hover:text-zinc-500 transition-colors">
            <User className="w-4 h-4" strokeWidth={1.5} />
            <span className="hidden sm:inline">Login</span>
          </button>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-[1440px] mx-auto px-6 md:px-12 py-12 md:py-20">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <h1 className="text-4xl md:text-5xl font-medium mb-5 tracking-tight text-zinc-900">Collections</h1>
          <p className="text-zinc-500 text-[15px] leading-relaxed">
            Check this latest drop on this week! Our new arrivals are built to withstand your activities while keeping you looking your best!
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 mb-10">
          <button className="px-7 py-2.5 rounded-full bg-zinc-900 text-white text-[13px] font-medium transition-transform active:scale-95">
            Jackets
          </button>
          {["T-Shirts", "Bottoms", "Footwear", "Knitwear", "Accesories"].map((filter) => (
            <button key={filter} className="px-7 py-2.5 rounded-full bg-zinc-100/80 text-zinc-600 hover:bg-zinc-200 hover:text-zinc-900 transition-all text-[13px] font-medium active:scale-95">
              {filter}
            </button>
          ))}
          <button className="p-2.5 rounded-full bg-zinc-100/80 text-zinc-600 hover:bg-zinc-200 hover:text-zinc-900 transition-all active:scale-95 ml-1">
            <SlidersHorizontal className="w-4 h-4" strokeWidth={1.5} />
          </button>
        </div>

        {/* Product Count */}
        <div className="text-center text-zinc-400 text-[13px] font-medium mb-12">
          ( 128 Products Available )
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-10">
          {products.map((product) => (
            <div key={product.id} className="group cursor-pointer flex flex-col">
              {/* Image Container */}
              <div className="relative aspect-[4/5] bg-[#F6F6F6] rounded-[20px] mb-4 overflow-hidden">
                {product.isLimited && (
                  <div className="absolute top-4 left-4 z-10 bg-black/10 backdrop-blur-md text-zinc-800 text-[11px] px-3 py-1 rounded-full font-medium">
                    Limited
                  </div>
                )}
                <button className="absolute top-4 right-4 z-10 w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-sm hover:scale-105 transition-transform">
                  <Heart 
                    className={`w-3.5 h-3.5 ${product.isFavorite ? 'fill-red-500 text-red-500' : 'text-zinc-400'}`} 
                    strokeWidth={product.isFavorite ? 0 : 2}
                  />
                </button>
                <div className="absolute inset-0 p-6 flex items-center justify-center">
                  <div className="relative w-full h-full">
                    <Image
                      src={product.image}
                      alt={product.name}
                      fill
                      className="object-contain mix-blend-darken group-hover:scale-105 transition-transform duration-700 ease-out"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                </div>
              </div>

              {/* Product Info */}
              <div className="flex items-center justify-between px-1">
                <div className="flex flex-col gap-1">
                  <h3 className="text-[14px] font-medium text-zinc-900">{product.name}</h3>
                  <p className="text-[14px] text-zinc-500">{product.price}</p>
                </div>
                <button className="w-8 h-8 rounded-full border border-zinc-200 flex items-center justify-center hover:bg-zinc-900 hover:text-white hover:border-zinc-900 transition-all">
                  <ShoppingBag className="w-3.5 h-3.5" strokeWidth={1.5} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
