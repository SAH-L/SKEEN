import { useState } from 'react';
import { ProductCard } from '../components/ProductCard';
import { Button } from '../components/ui/button';
import { products, categories, skinConcerns, skinTypes } from '../data/products';
import { Filter, X, ChevronDown } from 'lucide-react';

export function ShopPage() {
  const [selectedCategory, setSelectedCategory] = useState('All Products');
  const [selectedConcerns, setSelectedConcerns] = useState<string[]>([]);
  const [selectedSkinTypes, setSelectedSkinTypes] = useState<string[]>([]);
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 200]);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  // Filter products
  const filteredProducts = products.filter((product) => {
    const categoryMatch =
      selectedCategory === 'All Products' || product.category === selectedCategory;

    const concernMatch =
      selectedConcerns.length === 0 ||
      selectedConcerns.some((concern) => product.concerns.includes(concern));

    const skinTypeMatch =
      selectedSkinTypes.length === 0 ||
      selectedSkinTypes.some((type) => product.skinType.includes(type));

    const priceMatch = product.price >= priceRange[0] && product.price <= priceRange[1];

    return categoryMatch && concernMatch && skinTypeMatch && priceMatch;
  });

  const toggleConcern = (concern: string) => {
    setSelectedConcerns((prev) =>
      prev.includes(concern) ? prev.filter((c) => c !== concern) : [...prev, concern]
    );
  };

  const toggleSkinType = (type: string) => {
    setSelectedSkinTypes((prev) =>
      prev.includes(type) ? prev.filter((t) => t !== type) : [...prev, type]
    );
  };

  const clearFilters = () => {
    setSelectedCategory('All Products');
    setSelectedConcerns([]);
    setSelectedSkinTypes([]);
    setPriceRange([0, 200]);
  };

  const activeFilterCount =
    (selectedCategory !== 'All Products' ? 1 : 0) +
    selectedConcerns.length +
    selectedSkinTypes.length;

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <section className="bg-[#FAFAFA] py-16 lg:py-20 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="text-center space-y-4 max-w-2xl mx-auto">
            <h1 className="text-4xl lg:text-5xl text-black tracking-tight">
              Shop Skincare
            </h1>
            <p className="text-lg text-gray-500">
              Science-backed products tailored to your unique skin needs
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          {/* Mobile Filter Toggle */}
          <div className="lg:hidden mb-8">
            <Button
              onClick={() => setMobileFiltersOpen(!mobileFiltersOpen)}
              variant="outline"
              className="w-full border-black text-black hover:bg-gray-50 text-sm tracking-wide"
            >
              <Filter className="w-4 h-4 mr-2 stroke-[1.5]" />
              Filters {activeFilterCount > 0 && `(${activeFilterCount})`}
              <ChevronDown className="w-4 h-4 ml-auto stroke-[1.5]" />
            </Button>
          </div>

          <div className="flex flex-col lg:flex-row gap-12">
            {/* Sidebar - Desktop */}
            <aside className={`lg:block w-full lg:w-64 flex-shrink-0 ${mobileFiltersOpen ? 'block' : 'hidden'}`}>
              <div className="space-y-8">
                {/* Filter Header */}
                <div className="flex items-center justify-between pb-4 border-b border-gray-200">
                  <h3 className="text-sm text-black tracking-wide uppercase">
                    Filters
                  </h3>
                  {activeFilterCount > 0 && (
                    <button
                      onClick={clearFilters}
                      className="text-xs text-gray-500 hover:text-black tracking-wide uppercase"
                    >
                      Clear All
                    </button>
                  )}
                </div>

                {/* Category Filter */}
                <div>
                  <h4 className="text-sm text-black mb-4 tracking-wide">Category</h4>
                  <div className="space-y-3">
                    {categories.map((category) => (
                      <button
                        key={category}
                        onClick={() => setSelectedCategory(category)}
                        className={`block w-full text-left text-sm transition-colors ${
                          selectedCategory === category
                            ? 'text-black'
                            : 'text-gray-500 hover:text-black'
                        }`}
                      >
                        {category}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="border-t border-gray-200" />

                {/* Skin Concerns */}
                <div>
                  <h4 className="text-sm text-black mb-4 tracking-wide">Skin Concerns</h4>
                  <div className="space-y-3">
                    {skinConcerns.slice(0, 8).map((concern) => (
                      <label
                        key={concern}
                        className="flex items-center gap-3 cursor-pointer group"
                      >
                        <input
                          type="checkbox"
                          checked={selectedConcerns.includes(concern)}
                          onChange={() => toggleConcern(concern)}
                          className="w-4 h-4 border-gray-300 text-black focus:ring-0 focus:ring-offset-0"
                        />
                        <span className="text-sm text-gray-500 group-hover:text-black transition-colors">
                          {concern}
                        </span>
                      </label>
                    ))}
                  </div>
                </div>

                <div className="border-t border-gray-200" />

                {/* Skin Type */}
                <div>
                  <h4 className="text-sm text-black mb-4 tracking-wide">Skin Type</h4>
                  <div className="space-y-3">
                    {skinTypes.slice(0, 6).map((type) => (
                      <label
                        key={type}
                        className="flex items-center gap-3 cursor-pointer group"
                      >
                        <input
                          type="checkbox"
                          checked={selectedSkinTypes.includes(type)}
                          onChange={() => toggleSkinType(type)}
                          className="w-4 h-4 border-gray-300 text-black focus:ring-0 focus:ring-offset-0"
                        />
                        <span className="text-sm text-gray-500 group-hover:text-black transition-colors">
                          {type}
                        </span>
                      </label>
                    ))}
                  </div>
                </div>
              </div>
            </aside>

            {/* Products Grid */}
            <div className="flex-1">
              {/* Results Count */}
              <div className="mb-8 pb-6 border-b border-gray-200">
                <p className="text-sm text-gray-500">
                  {filteredProducts.length} {filteredProducts.length === 1 ? 'product' : 'products'}
                </p>
              </div>

              {/* Grid */}
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>

              {/* No Results */}
              {filteredProducts.length === 0 && (
                <div className="text-center py-20">
                  <p className="text-gray-500 mb-4">No products match your filters</p>
                  <Button
                    onClick={clearFilters}
                    variant="outline"
                    className="border-black text-black hover:bg-gray-50 text-sm tracking-wide"
                  >
                    Clear Filters
                  </Button>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
