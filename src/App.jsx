import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer'; // <-- New Import
import Home from './pages/Home';
import Products from './pages/Products';
import Cart from './pages/Cart';
import Login from './pages/Login';
import Signup from './pages/Signup';

export default function App() {
    return (
        <AuthProvider>
            <CartProvider>
                <Router>
                    {/* flex flex-col min-h-screen footer ko hamesha bottom me push rakhega */}
                    <div className="flex flex-col min-h-screen bg-zinc-50 text-black selection:bg-black selection:text-white antialiased">
                        <Navbar />
                        <main className="flex-grow">
                            <Routes>
                                <Route path="/" element={<Home />} />
                                <Route path="/products" element={<Products />} />
                                <Route path="/cart" element={<Cart />} />
                                <Route path="/login" element={<Login />} />
                                <Route path="/signup" element={<Signup />} />
                            </Routes>
                        </main>
                        <Footer /> {/* <-- Footer Appended At The Bottom */}
                    </div>
                </Router>
            </CartProvider>
        </AuthProvider>
    );
}