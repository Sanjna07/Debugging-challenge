import { Search } from 'lucide-react';

function EmptyState() {
  return (
    <div className="col-span-full flex items-center justify-center py-16">
      <div className="text-center bg-white rounded-2xl p-12 shadow-lg border-2 border-slate-200">
        <div className="inline-flex items-center justify-center w-20 h-20 bg-green-50 rounded-2xl mb-6">
          <Search className="w-10 h-10 text-green-600" />
        </div>
        <h3 className="text-2xl font-bold text-black mb-3">No products found</h3>
        <p className="text-slate-600 max-w-sm mx-auto">
          We couldn't find any products matching your search. Try adjusting your filters or search term.
        </p>
      </div>
    </div>
  );
}

export default EmptyState;
