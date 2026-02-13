export default function CTA() {
  return (
    <section className="relative py-32 overflow-hidden">
      <div className="absolute inset-0">
        <img
          src="https://readdy.ai/api/search-image?query=Professional%20financial%20consultation%20meeting%20in%20modern%20bright%20office%2C%20handshake%20between%20advisor%20and%20client%2C%20warm%20welcoming%20atmosphere%20with%20natural%20sunlight%2C%20clean%20professional%20business%20environment%20showing%20trust%20and%20partnership%2C%20soft%20focus%20background&width=1920&height=800&seq=cta-consultation-bg&orientation=landscape"
          alt="Start Your Journey"
          className="w-full h-full object-cover object-top"
        />
        <div className="absolute inset-0 bg-slate-900/70"></div>
      </div>

      <div className="relative max-w-4xl mx-auto px-6 text-center">
        <h2 className="text-6xl font-bold text-white uppercase tracking-wide mb-6">
          Start Your Journey Today
        </h2>
        <p className="text-xl text-white mb-12 leading-relaxed max-w-2xl mx-auto">
          Take the first step towards financial freedom. Schedule a complimentary consultation with our expert advisors.
        </p>
        <button className="inline-flex items-center gap-4 px-10 py-5 bg-orange-500 text-white font-bold rounded-full hover:bg-orange-600 transition-all hover:scale-105 shadow-2xl whitespace-nowrap cursor-pointer">
          <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center">
            <i className="ri-calendar-line text-xl text-orange-500"></i>
          </div>
          <span className="uppercase tracking-wide">Book Free Consultation</span>
          <i className="ri-arrow-right-up-line text-2xl"></i>
        </button>
      </div>
    </section>
  );
}
