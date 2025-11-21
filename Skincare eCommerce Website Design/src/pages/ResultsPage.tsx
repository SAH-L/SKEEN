import { Link } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { ProductCard } from '../components/ProductCard';
import { products } from '../data/products';
import { Sparkles, TrendingUp, Droplets, Sun, Shield, ArrowRight } from 'lucide-react';

export function ResultsPage() {
  const recommendedProducts = products.slice(0, 4);

  const skinScore = 78;
  const skinMetrics = [
    { label: 'Hydration', value: 82, color: 'bg-gray-900' },
    { label: 'Texture', value: 75, color: 'bg-gray-700' },
    { label: 'Radiance', value: 70, color: 'bg-gray-600' },
    { label: 'Firmness', value: 85, color: 'bg-gray-800' },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="bg-black py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 text-center space-y-6">
          <div className="inline-block px-4 py-1.5 border border-white/20 bg-white/10">
            <span className="text-xs text-white tracking-wider uppercase">Analysis Complete</span>
          </div>

          <h1 className="text-4xl lg:text-5xl text-white tracking-tight">
            Your Personalized
            <br />
            Skin Profile
          </h1>

          <p className="text-lg text-gray-300 max-w-2xl mx-auto">
            Based on our AI analysis, here's what we discovered about your unique skin
          </p>
        </div>
      </section>

      {/* Skin Score */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
            {/* Overall Score */}
            <div className="bg-gray-50 border border-gray-200 p-10 lg:p-16">
              <div className="text-center space-y-8">
                <h2 className="text-3xl text-black tracking-tight">
                  Your Skin Health Score
                </h2>

                <div className="relative w-48 h-48 mx-auto">
                  <svg className="w-48 h-48 transform -rotate-90">
                    <circle
                      cx="96"
                      cy="96"
                      r="88"
                      stroke="currentColor"
                      strokeWidth="8"
                      fill="transparent"
                      className="text-gray-200"
                    />
                    <circle
                      cx="96"
                      cy="96"
                      r="88"
                      stroke="currentColor"
                      strokeWidth="8"
                      fill="transparent"
                      strokeDasharray={`${(skinScore / 100) * 552.92} 552.92`}
                      strokeLinecap="round"
                      className="text-black transition-all duration-1000"
                    />
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center">
                      <div className="text-5xl text-black tracking-tight">
                        {skinScore}
                      </div>
                      <div className="text-sm text-gray-500 mt-1">out of 100</div>
                    </div>
                  </div>
                </div>

                <div className="bg-white border border-gray-200 p-6">
                  <p className="text-gray-700 leading-relaxed">
                    <strong className="text-black">Great news!</strong> Your skin is in good
                    condition. With the right routine, you can improve hydration and radiance even
                    further.
                  </p>
                </div>
              </div>
            </div>

            {/* Metrics */}
            <div className="space-y-8">
              <h3 className="text-2xl text-black tracking-tight mb-8">
                Detailed Analysis
              </h3>

              {skinMetrics.map((metric, index) => (
                <div key={index}>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-sm text-black tracking-wide">{metric.label}</span>
                    <span className="text-sm text-black">{metric.value}/100</span>
                  </div>
                  <div className="h-2 bg-gray-200 overflow-hidden">
                    <div
                      className={`h-full ${metric.color} transition-all duration-1000`}
                      style={{ width: `${metric.value}%` }}
                    />
                  </div>
                </div>
              ))}

              <div className="pt-8 space-y-6">
                <div className="flex items-start gap-4 pb-6 border-b border-gray-200">
                  <Droplets className="w-5 h-5 stroke-[1.5] flex-shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-black mb-2">Hydration</h4>
                    <p className="text-sm text-gray-600 leading-relaxed">
                      Your skin shows good moisture retention. Continue with hydrating serums to
                      maintain this level.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 pb-6 border-b border-gray-200">
                  <Sun className="w-5 h-5 stroke-[1.5] flex-shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-black mb-2">Sun Protection</h4>
                    <p className="text-sm text-gray-600 leading-relaxed">
                      Daily SPF is essential. We recommend products with broad-spectrum protection.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Shield className="w-5 h-5 stroke-[1.5] flex-shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-black mb-2">Barrier Health</h4>
                    <p className="text-sm text-gray-600 leading-relaxed">
                      Your skin barrier is functioning well. Maintain with gentle, non-stripping
                      products.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Recommended Products */}
      <section className="bg-[#FAFAFA] py-16 lg:py-24 border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 border border-gray-200 bg-white mb-6">
              <Sparkles className="w-4 h-4 stroke-[1.5]" />
              <span className="text-xs text-black tracking-wider uppercase">Personalized For You</span>
            </div>

            <h2 className="text-4xl lg:text-5xl text-black tracking-tight mb-6">
              Your Recommended Routine
            </h2>
            <p className="text-lg text-gray-500 max-w-2xl mx-auto">
              Based on your skin analysis, we've selected these products specifically for you
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
            {recommendedProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          <div className="text-center">
            <Link to="/shop">
              <Button className="bg-black hover:bg-gray-800 text-white px-8 py-6 text-sm tracking-wide">
                View Full Catalog
                <ArrowRight className="w-4 h-4 ml-2 stroke-[1.5]" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Routine Guide */}
      <section className="py-16 lg:py-24">
        <div className="max-w-4xl mx-auto px-6 lg:px-12">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl text-black tracking-tight mb-6">
              Your Daily Routine
            </h2>
            <p className="text-lg text-gray-500">
              Follow this simple routine for best results
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            {/* Morning */}
            <div className="space-y-6">
              <div className="flex items-center gap-3 pb-4 border-b border-gray-200">
                <Sun className="w-5 h-5 stroke-[1.5]" />
                <h3 className="text-xl text-black tracking-tight">Morning</h3>
              </div>
              <div className="space-y-4">
                <div className="flex gap-4">
                  <span className="text-sm text-gray-400 w-6">01</span>
                  <div>
                    <p className="text-black mb-1">Gentle Cleanser</p>
                    <p className="text-sm text-gray-500">Remove overnight oils and impurities</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <span className="text-sm text-gray-400 w-6">02</span>
                  <div>
                    <p className="text-black mb-1">Vitamin C Serum</p>
                    <p className="text-sm text-gray-500">Brighten and protect from free radicals</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <span className="text-sm text-gray-400 w-6">03</span>
                  <div>
                    <p className="text-black mb-1">Moisturizer</p>
                    <p className="text-sm text-gray-500">Lock in hydration</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <span className="text-sm text-gray-400 w-6">04</span>
                  <div>
                    <p className="text-black mb-1">SPF 50+</p>
                    <p className="text-sm text-gray-500">Essential sun protection</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Evening */}
            <div className="space-y-6">
              <div className="flex items-center gap-3 pb-4 border-b border-gray-200">
                <TrendingUp className="w-5 h-5 stroke-[1.5]" />
                <h3 className="text-xl text-black tracking-tight">Evening</h3>
              </div>
              <div className="space-y-4">
                <div className="flex gap-4">
                  <span className="text-sm text-gray-400 w-6">01</span>
                  <div>
                    <p className="text-black mb-1">Cleanser</p>
                    <p className="text-sm text-gray-500">Remove makeup and daily buildup</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <span className="text-sm text-gray-400 w-6">02</span>
                  <div>
                    <p className="text-black mb-1">Exfoliating Toner</p>
                    <p className="text-sm text-gray-500">2-3 times per week for texture</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <span className="text-sm text-gray-400 w-6">03</span>
                  <div>
                    <p className="text-black mb-1">Treatment Serum</p>
                    <p className="text-sm text-gray-500">Address specific concerns</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <span className="text-sm text-gray-400 w-6">04</span>
                  <div>
                    <p className="text-black mb-1">Night Cream</p>
                    <p className="text-sm text-gray-500">Repair and restore overnight</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-black py-16 lg:py-20">
        <div className="max-w-4xl mx-auto px-6 lg:px-12 text-center space-y-8">
          <h2 className="text-4xl lg:text-5xl text-white tracking-tight">
            Ready to start your journey?
          </h2>
          <p className="text-lg text-gray-300">
            Get personalized products delivered to your door
          </p>
          <Link to="/shop">
            <Button className="bg-white text-black hover:bg-gray-100 px-8 py-6 text-sm tracking-wide">
              Shop Your Routine
              <ArrowRight className="w-4 h-4 ml-2 stroke-[1.5]" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
