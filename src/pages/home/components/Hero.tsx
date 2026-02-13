
export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      <div className="absolute inset-0">
        <img
          src="https://readdy.ai/api/search-image?query=Professional%20financial%20advisor%20consulting%20with%20confident%20client%20in%20modern%20bright%20office%20space%20with%20natural%20lighting%2C%20warm%20atmosphere%20showing%20trust%20and%20success%2C%20clean%20minimalist%20background%20with%20soft%20bokeh%20effect%2C%20professional%20business%20photography%20style&width=1920&height=1080&seq=hero-finance-bg&orientation=landscape"
          alt="Financial Success"
          className="w-full h-full object-cover object-top"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-900/95 via-slate-900/85 to-slate-900/40"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8 py-32 w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="text-white">
            <h1 className="text-6xl lg:text-7xl font-bold leading-tight mb-6">
              Take Control of Your Financial Future
            </h1>
            <p className="text-lg text-gray-300 mb-8 leading-relaxed max-w-xl">
              Expert guidance and personalized strategies to help you achieve financial freedom, build wealth, and secure your family's future.
            </p>
            <div className="flex flex-wrap gap-4">
              <button className="px-8 py-4 bg-orange-500 text-white font-semibold rounded-full hover:bg-orange-600 transition-all flex items-center gap-2 whitespace-nowrap cursor-pointer">
                Start Your Journey
                <i className="ri-arrow-right-line"></i>
              </button>
              <button className="px-8 py-4 border-2 border-white text-white font-semibold rounded-full hover:bg-white hover:text-slate-900 transition-all whitespace-nowrap cursor-pointer">
                Learn More
              </button>
            </div>
          </div>

          <div className="relative hidden lg:block">
            {/* Removed the statistics card */}
          </div>
        </div>
      </div>
    </section>
  );
}
