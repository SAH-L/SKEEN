import { Star } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface TestimonialCardProps {
  name: string;
  avatar: string;
  rating: number;
  text: string;
  skinType: string;
}

export function TestimonialCard({ name, avatar, rating, text, skinType }: TestimonialCardProps) {
  return (
    <div className="bg-gray-50 p-8 border border-gray-100">
      {/* Rating */}
      <div className="flex gap-1 mb-6">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star
            key={i}
            className={`w-4 h-4 ${
              i < rating ? 'fill-black text-black' : 'text-gray-300'
            }`}
          />
        ))}
      </div>

      {/* Testimonial */}
      <p className="text-gray-700 mb-8 leading-relaxed">"{text}"</p>

      {/* Author */}
      <div className="flex items-center gap-4 pt-6 border-t border-gray-200">
        <div className="w-12 h-12 rounded-full overflow-hidden bg-gray-200">
          <ImageWithFallback
            src={avatar}
            alt={name}
            className="w-full h-full object-cover"
          />
        </div>
        <div>
          <div className="text-black text-sm">{name}</div>
          <div className="text-xs text-gray-500">{skinType}</div>
        </div>
      </div>
    </div>
  );
}
