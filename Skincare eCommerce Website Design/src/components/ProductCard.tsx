import { Star, ShoppingBag } from 'lucide-react';
import { Button } from './ui/button';
import { Product } from '../data/products';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface ProductCardProps {
  product: Product;
  onAddToCart?: (product: Product) => void;
}

export function ProductCard({ product, onAddToCart }: ProductCardProps) {
  return (
    <div className="group bg-white border border-gray-100 overflow-hidden transition-all duration-300 hover:shadow-sm">
      {/* Image */}
      <div className="relative aspect-square overflow-hidden bg-gray-50">
        <ImageWithFallback
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
        />
        {product.featured && (
          <div className="absolute top-4 right-4 px-3 py-1 bg-black text-white text-xs tracking-wide">
            Featured
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-6">
        <div className="mb-3">
          <span className="text-xs text-gray-500 uppercase tracking-wider">
            {product.category}
          </span>
        </div>

        <h3 className="mb-2 text-black line-clamp-2">
          {product.name}
        </h3>

        <p className="text-sm text-gray-500 mb-4 line-clamp-2">
          {product.description}
        </p>

        {/* Rating */}
        <div className="flex items-center gap-2 mb-6">
          <div className="flex items-center gap-1">
            <Star className="w-3.5 h-3.5 fill-black text-black" />
            <span className="text-sm text-black">{product.rating}</span>
          </div>
          <span className="text-xs text-gray-400">({product.reviews})</span>
        </div>

        {/* Price and CTA */}
        <div className="flex items-center justify-between pt-4 border-t border-gray-100">
          <span className="text-xl text-black">
            ₹{product.price}
          </span>
          <Button
            onClick={() => onAddToCart?.(product)}
            className="bg-black hover:bg-gray-800 text-white px-4 py-2 text-sm tracking-wide"
          >
            Add to Cart
          </Button>
        </div>
      </div>
    </div>
  );
}