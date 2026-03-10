import { ShoppingCart, Star, Heart, Truck } from 'lucide-react';

function ProductCard({ product }) {
  const getCategoryColor = (category) => {
    const colors = {
      Electronics: 'text-green-600 bg-green-50 border-green-200',
      Clothing: 'text-green-600 bg-green-50 border-green-200',
      Home: 'text-green-600 bg-green-50 border-green-200'
    };
    return colors[category] || 'text-slate-600 bg-slate-50 border-slate-200';
  };

  return (
    <div className="group bg-white rounded-lg border-2 border-slate-200 hover:border-green-500 hover:shadow-lg transition-all duration-300 overflow-hidden">
      {/* Product Image Area */}
      <div className="relative bg-slate-50 h-56 overflow-hidden">
        <img 
          src={product.image} 
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <button className="absolute top-3 right-3 p-2 rounded-full bg-white shadow-sm hover:shadow-md transition-all duration-200 opacity-0 group-hover:opacity-100">
          <Heart className="w-4 h-4 text-slate-400 hover:text-red-500" />
        </button>
        <div className="absolute top-3 left-3">
          <span className="bg-green-500 text-white text-xs font-semibold px-2 py-1 rounded">
            20% OFF
          </span>
        </div>
      </div>

      {/* Product Info */}
      <div className="p-4">
        {/* Brand & Category */}
        <div className="flex items-center justify-between mb-2">
          <span className={`inline-flex items-center px-2 py-1 rounded text-xs font-medium border ${getCategoryColor(product.category)}`}>
            {product.category}
          </span>
          <span className="text-xs text-slate-500 font-medium">Premium</span>
        </div>

        {/* Product Name */}
        <h3 className="text-base font-medium text-black mb-2 line-clamp-2 leading-tight">
          {product.name}
        </h3>

        {/* Rating & Reviews */}
        <div className="flex items-center gap-1 mb-3">
          <div className="flex items-center">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className={`w-3.5 h-3.5 ${i < 4 ? 'text-yellow-400 fill-current' : 'text-slate-300'}`} />
            ))}
          </div>
          <span className="text-xs text-slate-500">(4.0)</span>
          <span className="text-xs text-slate-400">• 127 reviews</span>
        </div>

        {/* Price */}
        <div className="mb-3">
          <div className="flex items-baseline gap-2">
            <span className="text-xl font-bold text-black">₹{product.price.toLocaleString()}</span>
            <span className="text-sm text-slate-500 line-through">₹{(product.price * 1.25).toLocaleString()}</span>
          </div>
          <div className="flex items-center gap-1 mt-1">
            <Truck className="w-3.5 h-3.5 text-green-600" />
            <span className="text-xs text-green-600 font-medium">Free delivery</span>
          </div>
        </div>

        {/* Add to Cart Button */}
        <button className="w-full bg-black hover:bg-slate-800 text-white font-medium py-2.5 px-4 rounded-lg transition-all duration-200 flex items-center justify-center gap-2 text-sm hover:scale-105">
          <ShoppingCart className="w-4 h-4" />
          Add to Cart
        </button>
      </div>
    </div>
  );
}

export default ProductCard;
