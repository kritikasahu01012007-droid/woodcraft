import React from 'react';
import { Instagram, Facebook, Twitter, Linkedin, Send } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-wood-dark text-white pt-24 pb-12">
      <div className="container mx-auto px-6 md:px-12">
        
        <div className="flex flex-col lg:flex-row justify-between gap-16 mb-24">
          {/* Newsletter */}
          <div className="lg:w-1/3">
            <h3 className="text-2xl font-bold mb-6">Don't miss out</h3>
            <p className="text-gray-400 mb-8">Sign up for the latest beauty news, product samples and coupons.</p>
            <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
              <div>
                <label className="text-xs uppercase tracking-wider text-gray-500 mb-1 block">Email Address</label>
                <div className="relative">
                  <input 
                    type="email" 
                    placeholder="Enter your email address" 
                    className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 focus:outline-none focus:border-white/30 text-white placeholder-gray-600 transition-colors"
                  />
                  <button className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white">
                    <Send size={16} />
                  </button>
                </div>
              </div>
              <div className="flex items-start gap-3">
                 <input type="checkbox" className="mt-1 bg-transparent border-gray-600" />
                 <p className="text-xs text-gray-500">
                   This site is protected by reCAPTCHA and the Google Privacy Policy and Terms of Service apply.
                 </p>
              </div>
            </form>
          </div>

          {/* Links Grid */}
          <div className="lg:w-1/2 grid grid-cols-2 md:grid-cols-3 gap-8">
            <div>
              <h4 className="font-bold text-sm uppercase tracking-wider mb-6">Company</h4>
              <ul className="space-y-4 text-sm text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">About</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Experts and spokesmodels</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-sm uppercase tracking-wider mb-6">Customer Service</h4>
              <ul className="space-y-4 text-sm text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">Contact us</a></li>
                <li><a href="#" className="hover:text-white transition-colors">My account</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Store locator</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Redeem rewards</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-sm uppercase tracking-wider mb-6">More to Explore</h4>
              <ul className="space-y-4 text-sm text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">Beauty Magazine</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Tools and consultations</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Offers</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Loreal paris</a></li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex gap-6">
            <a href="#" className="p-2 rounded-full bg-white/5 hover:bg-white/20 transition-colors"><Instagram size={18} /></a>
            <a href="#" className="p-2 rounded-full bg-white/5 hover:bg-white/20 transition-colors"><Facebook size={18} /></a>
            <a href="#" className="p-2 rounded-full bg-white/5 hover:bg-white/20 transition-colors"><Twitter size={18} /></a>
            <a href="#" className="p-2 rounded-full bg-white/5 hover:bg-white/20 transition-colors"><Linkedin size={18} /></a>
          </div>
          
          <div className="flex flex-wrap justify-center gap-6 text-xs text-gray-500">
            <a href="#" className="hover:text-white">Site Map</a>
            <a href="#" className="hover:text-white">Privacy</a>
            <a href="#" className="hover:text-white">Terms</a>
            <a href="#" className="hover:text-white">User Content Permission Terms</a>
            <a href="#" className="hover:text-white">Makeup.com</a>
            <a href="#" className="hover:text-white">Skincare.com</a>
          </div>
          
          <div className="text-xs text-gray-600">
            © 2024 L'Oreal Paris. Back to top.
          </div>
        </div>
      </div>
    </footer>
  );
};