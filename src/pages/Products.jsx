import { useState, useEffect } from 'react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext'; // <-- Auth state check karne ke liye import
import { useLocation, useNavigate } from 'react-router-dom'; // <-- Navigate use karne ke liye

export default function Products() {
    const [products, setProducts] = useState([]);
    const [filteredProducts, setFilteredProducts] = useState([]);
    const [activeFilter, setActiveFilter] = useState('All');
    
    const { addToCart } = useCart();
    const { user } = useAuth(); // <-- Current login user ka data nikala
    const location = useLocation();
    const navigate = useNavigate(); // <-- Redirect karne ke liye hooks

    // 1. Fetch all products from MySQL Database
    useEffect(() => {
        fetch('http://localhost:5000/api/products')
            .then(res => res.json())
            .then(data => {
                setProducts(data);
                
                if (location.state && location.state.selectedCategory) {
                    const type = location.state.selectedCategory;
                    setActiveFilter(type);
                    const filtered = data.filter(p => p.name.toLowerCase().includes(type.toLowerCase()));
                    setFilteredProducts(filtered);
                } else {
                    setFilteredProducts(data);
                }
            })
            .catch(err => console.error("Error fetching items:", err));
    }, [location.state]);

    // 2. Filter Handler for Tabs
    const filterHandler = (filterType) => {
        setActiveFilter(filterType);
        if (filterType === 'All') {
            setFilteredProducts(products);
        } else {
            const filtered = products.filter(p => p.name.toLowerCase().includes(filterType.toLowerCase()));
            setFilteredProducts(filtered);
        }
    };

    // 3. Secure Add To Cart Function
    const handleAddToCart = (product) => {
        if (!user) {
            // 🚨 Agar user login nahi hai, toh add nahi hoga aur login par bhej dega
            alert("Please Login first to add products to your cart box!");
            navigate('/login');
            return;
        }
        // ✅ Agar login hai, toh successfully add ho jayega
        addToCart(product);
    };

    const tabs = [
        { label: 'All Collection', key: 'All' },
        { label: 'Chelsea Boots', key: 'Boots' },
        { label: 'Sneakers', key: 'Sneakers' },
        { label: 'Trainers', key: 'Trainers' },
        { label: 'Formal Shoes', key: 'Formal' }
    ];

    return (
        <div className="max-w-7xl mx-auto px-6 py-12">
            <h2 className="text-3xl font-black uppercase tracking-widest mb-6 border-b-4 border-black pb-2 inline-block">
                Catalog
            </h2>

            {/* Dynamic Filter Navigation Tabs */}
            <div className="flex flex-wrap gap-2 mb-10 border-b border-zinc-200 pb-4">
                {tabs.map((tab) => (
                    <button
                        key={tab.key}
                        onClick={() => filterHandler(tab.key)}
                        className={`px-4 py-2 text-xs font-black uppercase tracking-wider border transition rounded-sm ${
                            activeFilter === tab.key
                                ? 'bg-black text-white border-black'
                                : 'bg-white text-zinc-600 border-zinc-200 hover:border-black hover:text-black'
                        }`}
                    >
                        {tab.label}
                    </button>
                ))}
            </div>

            {/* Products Display Grid */}
            {filteredProducts.length === 0 ? (
                <div className="text-center py-12">
                    <p className="text-zinc-500 font-bold">No products found for this shoe type.</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
                    {filteredProducts.map(product => (
                        <div key={product.id} className="bg-white border border-zinc-200 rounded p-4 shadow-sm hover:shadow-xl transition flex flex-col justify-between group">
                            <div className="w-full h-72 bg-zinc-100 rounded overflow-hidden mb-4">
                                <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition duration-300" />
                            </div>
                            <div>
                                <h3 className="text-sm font-black text-zinc-900 tracking-tight uppercase">{product.name}</h3>
                                <div className="flex justify-between items-center mt-2">
                                    <p className="text-lg font-black text-black">₹{product.price}</p>
                                    <span className="bg-zinc-100 text-[10px] font-black uppercase tracking-widest px-2 py-0.5 rounded text-zinc-600 border border-zinc-200">
                                        {product.category}
                                    </span>
                                </div>
                                <button 
                                    onClick={() => handleAddToCart(product)} // <-- Secure function triggered
                                    className="w-full mt-4 bg-black text-white font-bold py-3 px-4 uppercase text-xs tracking-widest hover:bg-zinc-800 transition rounded-sm"
                                >
                                    Add to Cart
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}