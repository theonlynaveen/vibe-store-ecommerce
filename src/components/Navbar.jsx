import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
    const { cartCount } = useCart();
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    return (
        <nav className="bg-black text-white px-8 py-4 flex justify-between items-center shadow-lg sticky top-0 z-50">
            <Link to="/" className="text-2xl font-black tracking-widest uppercase">VIBE STORE</Link>
            <div className="flex gap-6 items-center font-semibold text-sm tracking-wider uppercase">
                <Link to="/" className="hover:text-zinc-400 transition">Home</Link>
                {/* state reset karke products page kholega */}
                <Link to="/products" state={{ selectedCategory: 'All' }} className="hover:text-zinc-400 transition">Products</Link>
                <Link to="/cart" className="hover:text-zinc-400 transition bg-zinc-900 px-3 py-1.5 rounded border border-zinc-800">
                    Cart Box ({cartCount})
                </Link>
                {user ? (
                    <div className="flex items-center gap-4 border-l border-zinc-800 pl-4">
                        <span className="text-emerald-400 lowercase text-xs font-mono">{user.email}</span>
                        <button onClick={() => { logout(); navigate('/login'); }} className="bg-red-700 hover:bg-red-800 text-white px-3 py-1 rounded text-xs transition uppercase font-bold">Logout</button>
                    </div>
                ) : (
                    <Link to="/login" className="border border-white hover:bg-white hover:text-black px-4 py-1.5 rounded transition font-bold">Login</Link>
                )}
            </div>
        </nav>
    );
}