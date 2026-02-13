
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-slate-800 text-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          <div>
            <h3 className="text-4xl font-bold mb-4">FinanceWise</h3>
            <p className="text-gray-300 leading-relaxed mb-6">
              Empowering individuals and families to achieve financial freedom through expert guidance and personalized strategies.
            </p>
            <div className="flex gap-4">
              <a
                href="#"
                className="w-10 h-10 border-2 border-white rounded-full flex items-center justify-center hover:bg-white hover:text-slate-800 transition-all cursor-pointer"
              >
                <i className="ri-linkedin-fill"></i>
              </a>
              <a
                href="#"
                className="w-10 h-10 border-2 border-white rounded-full flex items-center justify-center hover:bg-white hover:text-slate-800 transition-all cursor-pointer"
              >
                <i className="ri-twitter-fill"></i>
              </a>
              <a
                href="#"
                className="w-10 h-10 border-2 border-white rounded-full flex items-center justify-center hover:bg-white hover:text-slate-800 transition-all cursor-pointer"
              >
                <i className="ri-facebook-fill"></i>
              </a>
              <a
                href="#"
                className="w-10 h-10 border-2 border-white rounded-full flex items-center justify-center hover:bg-white hover:text-slate-800 transition-all cursor-pointer"
              >
                <i className="ri-instagram-line"></i>
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-xs uppercase tracking-wider text-gray-400 mb-6 font-semibold">
              Services
            </h4>
            <ul className="space-y-4">
              <li>
                <Link to="/" className="text-white hover:text-orange-400 transition-colors cursor-pointer">
                  Investment Planning
                </Link>
              </li>
              <li>
                <Link to="/" className="text-white hover:text-orange-400 transition-colors cursor-pointer">
                  Retirement Planning
                </Link>
              </li>
              <li>
                <Link to="/" className="text-white hover:text-orange-400 transition-colors cursor-pointer">
                  Debt Management
                </Link>
              </li>
              <li>
                <Link to="/" className="text-white hover:text-orange-400 transition-colors cursor-pointer">
                  Estate Planning
                </Link>
              </li>
              <li>
                <Link to="/" className="text-white hover:text-orange-400 transition-colors cursor-pointer">
                  Tax Optimization
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs uppercase tracking-wider text-gray-400 mb-6 font-semibold">
              Company
            </h4>
            <ul className="space-y-4">
              <li>
                <Link to="/" className="text-white hover:text-orange-400 transition-colors cursor-pointer">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/" className="text-white hover:text-orange-400 transition-colors cursor-pointer">
                  Our Team
                </Link>
              </li>
              <li>
                <Link to="/" className="text-white hover:text-orange-400 transition-colors cursor-pointer">
                  Careers
                </Link>
              </li>
              <li>
                <Link to="/" className="text-white hover:text-orange-400 transition-colors cursor-pointer">
                  Blog
                </Link>
              </li>
              <li>
                <Link to="/" className="text-white hover:text-orange-400 transition-colors cursor-pointer">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <div className="rounded-lg overflow-hidden h-72 w-full">
              <img
                src="https://readdy.ai/api/search-image?query=Modern%20professional%20financial%20office%20interior%20with%20team%20collaboration%2C%20bright%20natural%20lighting%2C%20clean%20contemporary%20workspace%20design%2C%20professional%20business%20environment%20showing%20expertise%20and%20trust%2C%20vertical%20composition&width=300&height=400&seq=footer-office-img&orientation=portrait"
                alt="Our Office"
                className="w-full h-full object-cover object-top"
              />
            </div>
          </div>
        </div>

        <div className="border-t border-slate-700 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-gray-400">
            © 2025 FinanceWise. All rights reserved.
          </p>
          <div className="flex gap-8 text-sm">
            <Link to="/" className="text-gray-400 hover:text-white transition-colors cursor-pointer">
              Privacy Policy
            </Link>
            <Link to="/" className="text-gray-400 hover:text-white transition-colors cursor-pointer">
              Terms of Service
            </Link>
            <a 
              href="https://readdy.ai/?ref=logo" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-gray-400 hover:text-white transition-colors cursor-pointer"
            >
              Powered by Readdy
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
