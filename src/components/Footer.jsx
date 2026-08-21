import { Link } from 'react-router-dom';

export default function Footer() {
    return (
        <footer className="bg-black text-white border-t border-zinc-900 mt-auto">
            <div className="max-w-7xl mx-auto px-8 py-12 grid grid-cols-1 md:grid-cols-3 gap-8">
                
                {/* Brand & Moto */}
                <div>
                    <h3 className="text-xl font-black tracking-widest uppercase mb-4">VIBE STORE</h3>
                    <p className="text-zinc-500 text-sm font-medium max-w-sm leading-relaxed">
                        Engineered for raw performance, self-respect, and absolute discipline. Premium footwear built to last.
                    </p>
                </div>

                {/* Quick Links */}
                <div>
                    <h4 className="text-sm font-black uppercase tracking-widest text-zinc-400 mb-4">Shop Pages</h4>
                    <div className="flex flex-col gap-2.5 text-sm font-semibold">
                        <Link to="/" className="hover:text-zinc-400 transition w-fit">Home</Link>
                        <Link to="/products" className="hover:text-zinc-400 transition w-fit">Products Catalog</Link>
                        <Link to="/cart" className="hover:text-zinc-400 transition w-fit">Shopping Cart Box</Link>
                    </div>
                </div>

                {/* Contact & Support */}
                <div>
                    <h4 className="text-sm font-black uppercase tracking-widest text-zinc-400 mb-4">Contact Info</h4>
                    <div className="text-sm font-medium text-zinc-500 space-y-2">
                        <p>📍 Location: Jaipur, Rajasthan, India</p>
                        <p>✉️ Email: support@vibestore.com</p>
                        <p>💪 Focus: Continuous Self-Improvement</p>
                    </div>
                </div>

            </div>

            {/* Bottom Copyright Strip */}
            <div className="border-t border-zinc-900 px-8 py-6 flex flex-col sm:flex-row justify-between items-center gap-4 max-w-7xl mx-auto text-xs text-zinc-600 font-bold tracking-wider uppercase">
                <p>&copy; {new Date().getFullYear()} Vibe Store. All Rights Reserved.</p>
                <p>Designed by Naveen Sahu</p>
            </div>
        </footer>
    );
}