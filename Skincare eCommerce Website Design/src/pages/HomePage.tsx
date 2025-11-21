import { Link } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { ProductCard } from '../components/ProductCard';
import { TestimonialCard } from '../components/TestimonialCard';
import { products } from '../data/products';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import {
  Camera,
  ArrowRight,
} from 'lucide-react';

export function HomePage() {
  const featuredProducts = products.filter((p) => p.featured);

  const testimonials = [
    {
      name: 'Sarah Johnson',
      avatar: 'https://images.unsplash.com/photo-1613381741586-dd07826edc19?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiZWF1dHklMjB3b21hbiUyMHBvcnRyYWl0fGVufDF8fHx8MTc2MzQzNzc4M3ww&ixlib=rb-4.1.0&q=80&w=1080',
      rating: 5,
      text: 'The AI skin scan was incredibly accurate! It recommended exactly what my skin needed, and I saw results in just 2 weeks.',
      skinType: 'Combination Skin',
    },
    {
      name: 'Maya Patel',
      avatar: 'https://images.unsplash.com/photo-1683408640631-2c99fff964d7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxza2luY2FyZSUyMGJlYXV0eSUyMGZhY2V8ZW58MXx8fHwxNzYzNDUxNDM3fDA&ixlib=rb-4.1.0&q=80&w=1080',
      rating: 5,
      text: 'Finally, a skincare brand that actually understands my sensitive skin. The personalized routine has been life-changing!',
      skinType: 'Sensitive Skin',
    },
    {
      name: 'Emma Rodriguez',
      avatar: 'https://images.unsplash.com/photo-1613381741586-dd07826edc19?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiZWF1dHklMjB3b21hbiUyMHBvcnRyYWl0fGVufDF8fHx8MTc2MzQzNzc4M3ww&ixlib=rb-4.1.0&q=80&w=1080',
      rating: 5,
      text: 'SKEEN takes the guesswork out of skincare. My skin has never looked better, and I love the science-backed approach.',
      skinType: 'Oily Skin',
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="bg-[#FAFAFA]">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 py-24 lg:py-32">
          <div className="max-w-3xl mx-auto text-center space-y-8">
            <div className="space-y-4">
              <div className="inline-block px-4 py-1.5 border border-gray-200 bg-white">
                <span className="text-xs text-gray-600 tracking-wider uppercase">AI-Powered Skincare</span>
              </div>

              <h1 className="text-5xl lg:text-7xl text-black tracking-tight leading-[1.1]">
                Personalized skincare,
                <br />
                backed by science
              </h1>

              <p className="text-lg text-gray-500 max-w-2xl mx-auto leading-relaxed">
                Discover products tailored to your unique skin profile through advanced AI analysis
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <Link to="/scan">
                <Button className="bg-black hover:bg-gray-800 text-white px-8 py-6 text-sm tracking-wide">
                  Start Skin Analysis
                </Button>
              </Link>
              <Link to="/shop">
                <Button
                  variant="outline"
                  className="border-black text-black hover:bg-gray-50 px-8 py-6 text-sm tracking-wide"
                >
                  Shop Products
                </Button>
              </Link>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-8 pt-16 max-w-2xl mx-auto">
              <div className="text-center">
                <div className="text-3xl text-black tracking-tight mb-1">98%</div>
                <div className="text-xs text-gray-500 uppercase tracking-wider">Accuracy</div>
              </div>
              <div className="text-center border-x border-gray-200">
                <div className="text-3xl text-black tracking-tight mb-1">50K+</div>
                <div className="text-xs text-gray-500 uppercase tracking-wider">Users</div>
              </div>
              <div className="text-center">
                <div className="text-3xl text-black tracking-tight mb-1">4.9★</div>
                <div className="text-xs text-gray-500 uppercase tracking-wider">Rating</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Hero Image */}
      <section className="bg-white">
        <div className="max-w-5xl mx-auto px-6 lg:px-12 py-16">
          <div className="aspect-[16/9] bg-gray-100 overflow-hidden">
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1683408640631-2c99fff964d7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxza2luY2FyZSUyMGJlYXV0eSUyMGZhY2V8ZW58MXx8fHwxNzYzNDUxNDM3fDA&ixlib=rb-4.1.0&q=80&w=1080"
              alt="AI Skin Analysis"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="bg-white py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="text-center mb-20">
            <h2 className="text-4xl lg:text-5xl text-black tracking-tight mb-6">
              How it works
            </h2>
            <p className="text-lg text-gray-500 max-w-2xl mx-auto">
              Three simple steps to your personalized routine
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-16">
            <div className="text-center">
              <div className="w-12 h-12 border border-black flex items-center justify-center mx-auto mb-8">
                <span className="text-sm">01</span>
              </div>
              <h3 className="text-xl text-black mb-4 tracking-tight">
                Analyze
              </h3>
              <p className="text-gray-500 leading-relaxed">
                Upload a photo or take our quiz. Our AI analyzes your unique skin profile in seconds.
              </p>
            </div>

            <div className="text-center">
              <div className="w-12 h-12 border border-black flex items-center justify-center mx-auto mb-8">
                <span className="text-sm">02</span>
              </div>
              <h3 className="text-xl text-black mb-4 tracking-tight">
                Discover
              </h3>
              <p className="text-gray-500 leading-relaxed">
                Receive a detailed skin report with personalized insights about your skin type and concerns.
              </p>
            </div>

            <div className="text-center">
              <div className="w-12 h-12 border border-black flex items-center justify-center mx-auto mb-8">
                <span className="text-sm">03</span>
              </div>
              <h3 className="text-xl text-black mb-4 tracking-tight">
                Transform
              </h3>
              <p className="text-gray-500 leading-relaxed">
                Shop products tailored to your needs. Science-backed results guaranteed.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Content Section */}
      <section className="bg-[#FAFAFA] py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="aspect-square bg-gray-100 overflow-hidden">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1599847987657-881f11b92a75?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxza2luY2FyZSUyMHJvdXRpbmV8ZW58MXx8fHwxNzYzNDQ4OTYxfDA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Skincare Science"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="space-y-8">
              <h2 className="text-4xl lg:text-5xl text-black tracking-tight leading-[1.1]">
                Your skin,<br />your science
              </h2>

              <p className="text-lg text-gray-500 leading-relaxed">
                Every person's skin is unique. That's why we use advanced AI and dermatological science to create a routine that's 100% personalized to you.
              </p>

              <div className="space-y-6 pt-4">
                <div className="flex items-start gap-4">
                  <div className="w-1 h-1 bg-black rounded-full mt-2.5 flex-shrink-0" />
                  <div>
                    <h4 className="text-black mb-2">AI-Powered Analysis</h4>
                    <p className="text-sm text-gray-500 leading-relaxed">
                      Our technology identifies 12+ skin attributes in real-time
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-1 h-1 bg-black rounded-full mt-2.5 flex-shrink-0" />
                  <div>
                    <h4 className="text-black mb-2">Dermatologist Approved</h4>
                    <p className="text-sm text-gray-500 leading-relaxed">
                      All formulations developed with leading skin experts
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-1 h-1 bg-black rounded-full mt-2.5 flex-shrink-0" />
                  <div>
                    <h4 className="text-black mb-2">Clinically Proven</h4>
                    <p className="text-sm text-gray-500 leading-relaxed">
                      See visible improvements in as little as 2 weeks
                    </p>
                  </div>
                </div>
              </div>

              <Link to="/scan">
                <Button className="bg-black hover:bg-gray-800 text-white px-8 py-6 text-sm tracking-wide mt-4">
                  Start Analysis
                  <ArrowRight className="w-4 h-4 ml-2 stroke-[1.5]" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="bg-white py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl text-black tracking-tight mb-6">
              Featured products
            </h2>
            <p className="text-lg text-gray-500">
              Our most-loved, AI-recommended essentials
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            {featuredProducts.slice(0, 3).map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          <div className="text-center">
            <Link to="/shop">
              <Button
                variant="outline"
                className="border-black text-black hover:bg-gray-50 px-8 py-6 text-sm tracking-wide"
              >
                View All Products
                <ArrowRight className="w-4 h-4 ml-2 stroke-[1.5]" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-[#FAFAFA] py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl text-black tracking-tight mb-6">
              What our customers say
            </h2>
            <p className="text-lg text-gray-500">
              Real results from real people
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <TestimonialCard key={index} {...testimonial} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-white py-24 lg:py-32">
        <div className="max-w-4xl mx-auto px-6 lg:px-12">
          <div className="bg-black p-12 lg:p-20 text-center">
            <h2 className="text-4xl lg:text-5xl text-white tracking-tight mb-6">
              Ready to transform your skin?
            </h2>
            <p className="text-lg text-gray-300 mb-10 max-w-2xl mx-auto">
              Join 50,000+ people who have discovered their perfect skincare routine
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/scan">
                <Button className="bg-white text-black hover:bg-gray-100 px-8 py-6 text-sm tracking-wide">
                  <Camera className="w-4 h-4 mr-2 stroke-[1.5]" />
                  Start Your Analysis
                </Button>
              </Link>
              <Link to="/shop">
                <Button
                  variant="outline"
                  className="border-white text-white hover:bg-white/10 px-8 py-6 text-sm tracking-wide"
                >
                  Browse Products
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}