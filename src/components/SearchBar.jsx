import { Search } from 'lucide-react';

function SearchBar({ searchTerm, onSearchChange }) {
  return (
    <div className="relative group">
      <div className="absolute left-4 top-1/2 transform -translate-y-1/2 pointer-events-none">
        <Search className="w-5 h-5 text-slate-400 group-focus-within:text-green-600 transition-colors duration-200" />
      </div>
      <input
        type="text"
        value={searchTerm}
        onChange={(e) => onSearchChange(e.target.value)}
        placeholder="Search for products..."
        className="w-full pl-12 pr-5 py-4 text-base bg-white border-2 border-slate-200 rounded-xl focus:outline-none focus:ring-4 focus:ring-green-100 focus:border-green-500 focus:bg-white hover:border-slate-300 transition-all duration-200 placeholder:text-slate-400"
      />
    </div>
  );
}

export default SearchBar;
