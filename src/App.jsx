import { useState } from 'react';
import { ShoppingBag } from 'lucide-react';
import SearchBar from './components/SearchBar';
import CategoryFilter from './components/CategoryFilter';
import ProductGrid from './components/ProductGrid';
import EmptyState from './components/EmptyState';

const products = [
  { 
    id: 1, 
    name: "MacBook Pro 14-inch", 
    category: "Electronics", 
    price: 60000,
    image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400&h=300&fit=crop"
  },
  { 
    id: 2, 
    name: "Sony WH-1000XM4 Headphones", 
    category: "Electronics", 
    price: 2000,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=300&fit=crop"
  },
  { 
    id: 3, 
    name: "Premium Cotton T-shirt", 
    category: "Clothing", 
    price: 800,
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=300&fit=crop"
  },
  { 
    id: 4, 
    name: "Nike Air Max Sneakers", 
    category: "Clothing", 
    price: 2500,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=300&fit=crop"
  },
  { 
    id: 5, 
    name: "Ceramic Coffee Mug", 
    category: "Home", 
    price: 300,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS4gPp5VnK214iNm3MzUsuLoai9M8NcqZ6AnQ&s"
  },
  { 
    id: 6, 
    name: "iPhone 15 Pro", 
    category: "Electronics", 
    price: 45000,
    image: "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=400&h=300&fit=crop"
  },
  { 
    id: 7, 
    name: "Denim Jacket", 
    category: "Clothing", 
    price: 1500,
    image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400&h=300&fit=crop"
  },
  { 
    id: 8, 
    name: "Modern Table Lamp", 
    category: "Home", 
    price: 1200,
    image: "https://www.homedecorcompany.in/cdn/shop/files/112E6948-6D04-4538-B02D-D0BBDC016971.png?v=1750587440"
  },
  { 
    id: 9, 
    name: "Wireless Gaming Mouse", 
    category: "Electronics", 
    price: 800,
    image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400&h=300&fit=crop"
  },
  { 
    id: 10, 
    name: "Decorative Plant Pot", 
    category: "Home", 
    price: 450,
    image: "https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=400&h=300&fit=crop"
  }
];

function App() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = ['All', 'Electronics', 'Clothing', 'Home'];

  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
        <div className="mb-12 sm:mb-16">
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="p-3 bg-black rounded-2xl shadow-lg">
              <ShoppingBag className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-4xl sm:text-5xl font-bold text-black">
              Shop<span className="text-green-600">Hub</span>
            </h1>
          </div>
          <p className="text-center text-slate-600 text-lg">
            Discover premium products across multiple categories
          </p>
        </div>

        <div className="bg-slate-50 rounded-3xl p-8 mb-12 shadow-lg border border-slate-200">
          <div className="mb-8">
            <label className="block text-black text-sm font-semibold mb-4 tracking-wide">
              SEARCH PRODUCTS
            </label>
            <SearchBar searchTerm={searchTerm} onSearchChange={setSearchTerm} />
          </div>

          <div>
            <label className="block text-black text-sm font-semibold mb-4 tracking-wide">
              FILTER BY CATEGORY
            </label>
            <CategoryFilter
              categories={categories}
              selectedCategory={selectedCategory}
              onCategoryChange={setSelectedCategory}
            />
          </div>
        </div>

        {filteredProducts.length > 0 ? (
          <>
            <div className="mb-6 flex items-center justify-between">
              <h2 className="text-black text-xl font-bold">
                Results <span className="text-green-600">({filteredProducts.length})</span>
              </h2>
            </div>
            <ProductGrid products={filteredProducts} />
          </>
        ) : (
          <EmptyState />
        )}
      </div>
    </div>
  );
}

export default App;