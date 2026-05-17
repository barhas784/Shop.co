import Link from "next/link";
import { Twitter, Facebook, Instagram, Github } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-200">
      {/* Newsletter */}
      <div className="bg-black text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 py-12 flex flex-col md:flex-row items-center justify-between gap-6">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black font-display max-w-sm leading-tight">
            STAY UPTO DATE ABOUT OUR LATEST OFFERS
          </h2>
          <div className="flex flex-col gap-3 w-full md:w-auto min-w-[320px]">
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
                <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </span>
              <input
                type="email"
                placeholder="Enter your email address"
                className="w-full pl-10 pr-4 py-3 rounded-full bg-white/10 text-white placeholder-gray-400 border border-white/20 focus:outline-none focus:border-white text-sm"
              />
            </div>
            <button className="w-full bg-white text-black py-3 rounded-full font-semibold text-sm hover:bg-gray-100 transition-colors">
              Subscribe to Newsletter
            </button>
          </div>
        </div>
      </div>

      {/* Links */}
      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-12">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-8">
          {/* Brand */}
          <div className="col-span-2 sm:col-span-3 lg:col-span-1">
            <Link href="/" className="text-2xl font-black tracking-widest font-display">SHOP.CO</Link>
            <p className="mt-3 text-sm text-gray-500 leading-relaxed">
              We have clothes that suits your style and which you&apos;re proud to wear. From women to men.
            </p>
            <div className="flex items-center gap-3 mt-5">
              {[Twitter, Facebook, Instagram, Github].map((Icon, i) => (
                <a key={i} href="#" className="w-8 h-8 border border-gray-300 rounded-full flex items-center justify-center text-gray-500 hover:text-black hover:border-black transition-colors">
                  <Icon size={14} />
                </a>
              ))}
            </div>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-semibold text-sm tracking-widest uppercase mb-4">Company</h4>
            <ul className="space-y-3 text-sm text-gray-500">
              {["About", "Features", "Works", "Career"].map((item) => (
                <li key={item}><Link href="#" className="hover:text-black">{item}</Link></li>
              ))}
            </ul>
          </div>

          {/* Help */}
          <div>
            <h4 className="font-semibold text-sm tracking-widest uppercase mb-4">Help</h4>
            <ul className="space-y-3 text-sm text-gray-500">
              {["Customer Support", "Delivery Details", "Terms & Conditions", "Privacy Policy"].map((item) => (
                <li key={item}><Link href="#" className="hover:text-black">{item}</Link></li>
              ))}
            </ul>
          </div>

          {/* FAQ */}
          <div>
            <h4 className="font-semibold text-sm tracking-widest uppercase mb-4">FAQ</h4>
            <ul className="space-y-3 text-sm text-gray-500">
              {["Account", "Manage Deliveries", "Orders", "Payments"].map((item) => (
                <li key={item}><Link href="#" className="hover:text-black">{item}</Link></li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="font-semibold text-sm tracking-widest uppercase mb-4">Resources</h4>
            <ul className="space-y-3 text-sm text-gray-500">
              {["Free eBooks", "Development Tutorial", "How to - Blog", "Youtube Playlist"].map((item) => (
                <li key={item}><Link href="#" className="hover:text-black">{item}</Link></li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-gray-400">Shop.co © 2000-2023, All Rights Reserved</p>
          <div className="flex items-center gap-3">
            {["VISA", "MC", "PayPal", "Pay", "G Pay"].map((p) => (
              <span key={p} className="px-3 py-1.5 bg-gray-100 rounded text-xs font-medium text-gray-500">{p}</span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
