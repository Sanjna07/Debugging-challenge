function CategoryFilter({ categories, selectedCategory, onCategoryChange }) {
  return (
    <div className="flex flex-wrap gap-3">
      {categories.map((category) => (
        <button
          key={category}
          onClick={() => onCategoryChange(category)}
          className={`px-6 py-3 rounded-xl font-semibold transition-all duration-200 ${
            selectedCategory === category
              ? 'bg-black text-white shadow-lg scale-105'
              : 'bg-white text-black border-2 border-slate-200 hover:border-green-500 hover:shadow-md hover:scale-105'
          }`}
        >
          {category}
        </button>
      ))}
    </div>
  );
}

export default CategoryFilter;
