export default function Statistics() {
  const stats = [
    { number: '$125M+', label: 'Assets Managed' },
    { number: '98%', label: 'Client Satisfaction' },
    { number: '15+', label: 'Years Experience' }
  ];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-6xl font-bold text-orange-500 mb-3">
                {stat.number}
              </div>
              <div className="text-sm uppercase tracking-wider text-gray-600 font-medium">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}