
export default function Services() {
  const services = [
    {
      icon: 'ri-line-chart-line',
      title: 'Investment Planning',
      description: 'Build a diversified portfolio aligned with your risk tolerance and financial goals for long-term wealth creation.',
      gradient: 'from-orange-500 to-amber-500'
    },
    {
      icon: 'ri-home-heart-line',
      title: 'Estate Planning',
      description: 'Protect your legacy and ensure your assets are distributed according to your wishes with comprehensive estate strategies.',
      gradient: 'from-amber-500 to-yellow-500'
    },
    {
      icon: 'ri-graduation-cap-line',
      title: 'Education Funding',
      description: 'Plan ahead for your children\'s education with tax-advantaged savings strategies and investment options.',
      gradient: 'from-yellow-500 to-orange-600'
    },
    {
      icon: 'ri-shield-star-line',
      title: 'Insurance Solutions',
      description: 'Comprehensive coverage analysis to protect you and your family from unexpected financial hardships.',
      gradient: 'from-orange-600 to-red-500'
    },
    {
      icon: 'ri-calculator-line',
      title: 'Tax Optimization',
      description: 'Strategic tax planning to minimize your tax burden and maximize your after-tax returns year after year.',
      gradient: 'from-red-500 to-rose-500'
    },
    {
      icon: 'ri-briefcase-line',
      title: 'Business Planning',
      description: 'Specialized financial strategies for business owners including succession planning and exit strategies.',
      gradient: 'from-rose-500 to-orange-500'
    }
  ];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold text-slate-900 mb-4">
            Our Services
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Comprehensive financial solutions designed to address every aspect of your financial life
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-white rounded-xl p-8 border border-gray-200 hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 cursor-pointer"
            >
              <div className={`w-16 h-16 rounded-full bg-gradient-to-br ${service.gradient} flex items-center justify-center mb-6`}>
                <i className={`${service.icon} text-3xl text-white`}></i>
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-4">
                {service.title}
              </h3>
              <p className="text-gray-600 leading-relaxed mb-6">
                {service.description}
              </p>
              <a
                href="#"
                className="inline-flex items-center text-orange-600 font-semibold hover:gap-2 transition-all cursor-pointer"
              >
                Explore
                <i className="ri-arrow-right-line ml-1"></i>
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
