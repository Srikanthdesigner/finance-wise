
import { useState } from 'react';

export default function Testimonials() {
  const testimonials = [
    {
      quote: "I never thought I could retire early, but with their strategic planning and investment advice, I'm on track to retire at 55. They showed me how to maximize my 401k and build multiple income streams. It's been absolutely life-changing.",
      author: "Sarah & Michael Thompson",
      title: "Small Business Owners",
      image: "https://readdy.ai/api/search-image?query=Professional%20confident%20couple%20in%20their%2040s%20smiling%20warmly%2C%20business%20casual%20attire%2C%20natural%20lighting%20portrait%20photography%2C%20clean%20warm%20beige%20background%2C%20authentic%20genuine%20expression%20showing%20success%20and%20happiness&width=400&height=500&seq=testimonial-couple-1&orientation=portrait"
    },
    {
      quote: "After my divorce, I was terrified about my financial future. The team helped me rebuild from scratch—created a budget, negotiated better rates on my bills, and taught me how to invest wisely. Today I own my own home and have a six-month emergency fund.",
      author: "Jennifer Martinez",
      title: "Healthcare Professional",
      image: "https://readdy.ai/api/search-image?query=Professional%20woman%20in%20her%2030s%20confident%20smile%2C%20business%20attire%2C%20natural%20lighting%20portrait%20photography%2C%20clean%20warm%20beige%20background%2C%20authentic%20genuine%20expression%20showing%20relief%20and%20confidence&width=400&height=500&seq=testimonial-woman-2&orientation=portrait"
    },
    {
      quote: "I was making good money but had nothing to show for it. They helped me understand where my money was going and create a system that actually works. Now I'm saving 30% of my income and my investment portfolio has doubled in three years.",
      author: "David Chen",
      title: "Software Engineer",
      image: "https://readdy.ai/api/search-image?query=Professional%20Asian%20man%20in%20his%2030s%20confident%20smile%2C%20business%20casual%20attire%2C%20natural%20lighting%20portrait%20photography%2C%20clean%20warm%20beige%20background%2C%20authentic%20genuine%20expression%20showing%20success%20and%20determination&width=400&height=500&seq=testimonial-man-3&orientation=portrait"
    }
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
  };

  return (
    <section className="py-24 bg-orange-50">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-5 gap-12 items-center">
          <div className="lg:col-span-2">
            <div className="rounded-3xl overflow-hidden h-[500px] w-full">
              <img
                src={testimonials[currentIndex].image}
                alt={testimonials[currentIndex].author}
                className="w-full h-full object-cover object-top"
              />
            </div>
          </div>

          <div className="lg:col-span-3">
            <div className="mb-6">
              <span className="text-xs uppercase tracking-wider text-gray-500 font-medium">
                (Client Success Story)
              </span>
            </div>
            <h2 className="text-5xl font-bold text-slate-900 mb-16">
              From Debt to <span className="text-gray-400">Financial Freedom</span>
            </h2>

            <blockquote className="mb-12">
              <p className="text-xl text-gray-700 leading-relaxed mb-8">
                "{testimonials[currentIndex].quote}"
              </p>
              <footer>
                <div className="font-bold text-slate-900 text-lg">
                  — {testimonials[currentIndex].author}
                </div>
                <div className="text-gray-600 mt-1">
                  {testimonials[currentIndex].title}
                </div>
              </footer>
            </blockquote>

            <div className="flex gap-4">
              <button
                onClick={handlePrev}
                className="w-12 h-12 rounded-full border-2 border-gray-300 flex items-center justify-center hover:border-slate-900 hover:bg-slate-900 hover:text-white transition-all cursor-pointer"
              >
                <i className="ri-arrow-left-line"></i>
              </button>
              <button
                onClick={handleNext}
                className="w-12 h-12 rounded-full bg-slate-900 text-white flex items-center justify-center hover:bg-slate-800 transition-all cursor-pointer"
              >
                <i className="ri-arrow-right-line"></i>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
