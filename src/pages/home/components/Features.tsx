
export default function Features() {
  const features = [
    {
      icon: 'ri-shield-check-line',
      title: 'Wealth Protection & Growth',
      description: 'Comprehensive strategies to protect your assets while maximizing growth potential through diversified investment portfolios and risk management.',
      link: 'Learn More',
      primary: true
    },
    {
      icon: 'ri-pie-chart-line',
      title: 'Retirement Planning',
      description: 'Build a secure retirement with personalized plans that ensure you can enjoy your golden years without financial worry.',
      link: 'Explore',
      primary: false
    },
    {
      icon: 'ri-bank-line',
      title: 'Debt Management',
      description: 'Strategic solutions to eliminate debt efficiently while building a strong financial foundation for your future.',
      link: 'Get Started',
      primary: false
    }
  ];

  return (
    <section className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 mb-16">
          <div>
            <h2 className="text-5xl lg:text-6xl font-serif font-bold text-slate-900 leading-tight">
              Comprehensive Financial Solutions
            </h2>
          </div>
          <div className="flex items-center">
            <p className="text-gray-600 text-lg leading-relaxed">
              We provide holistic financial planning services tailored to your unique goals, helping you navigate every stage of your financial journey with confidence and clarity.
            </p>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className={`bg-white rounded-2xl p-8 border-2 border-gray-200 hover:border-orange-500 transition-all hover:shadow-xl flex flex-col ${
                feature.primary ? 'lg:col-span-1' : ''
              }`}
            >
              <div className="w-16 h-16 bg-orange-500 rounded-2xl flex items-center justify-center mb-6">
                <i className={`${feature.icon} text-3xl text-white`}></i>
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-4">
                {feature.title}
              </h3>
              <p className="text-gray-600 leading-relaxed mb-6 flex-grow">
                {feature.description}
              </p>
              <a
                href="#"
                className="inline-flex items-center gap-2 text-orange-600 font-semibold hover:gap-3 transition-all cursor-pointer mt-auto"
              >
                {feature.link}
                <i className="ri-arrow-right-line"></i>
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
