import { useNavigate } from 'react-router-dom';

export default function Home() {
    const navigate = useNavigate();

    // Humare database ke items se match karti hui premium categories
    const categories = [
        {
            name: "Chelsea Boots",
            desc: "Premium suede & leather classic boots",
            image: "https://images.unsplash.com/photo-1608256246200-53e635b5b65f?w=500",
            searchKey: "Boots"
        },
        {
            name: "Athletic Sneakers",
            desc: "Sport athletic & streetwear shoes",
            image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500",
            searchKey: "Sneakers"
        },
        {
            name: "Workout Trainers",
            desc: "High-performance gym trainers",
            image: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=500",
            searchKey: "Trainers"
        },
        {
            name: "Formal Oxfords",
            desc: "Classic formal dress shoes",
            image: "https://images.unsplash.com/photo-1449505278894-297fdb3edbc1?w=500",
            searchKey: "Formal"
        }
    ];

    const handleCategoryClick = (searchKey) => {
        // Yeh category state ke saath Products page par bhejega
        navigate('/products', { state: { selectedCategory: searchKey } });
    };

    return (
        <div className="bg-zinc-50 min-h-screen pb-16">
            {/* Hero Section */}
            <div className="min-h-[50vh] flex flex-col items-center justify-center text-center px-4 py-12">
                <h1 className="text-5xl md:text-7xl font-black tracking-tighter text-black mb-4 uppercase">
                    DISCIPLINE & STYLE.
                </h1>
                <p className="text-zinc-600 max-w-lg mb-6 text-sm md:text-base font-medium tracking-wide">
                    Engineered for raw performance and absolute focus. Select your discipline below.
                </p>
            </div>

            {/* Shoe Types Categories Grid */}
            <div className="max-w-7xl mx-auto px-6">
                <h2 className="text-2xl font-black uppercase tracking-widest mb-8 text-center">
                    Browse By Shoe Type
                </h2>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
                    {categories.map((cat, index) => (
                        <div 
                            key={index} 
                            onClick={() => handleCategoryClick(cat.searchKey)}
                            className="bg-white border border-zinc-200 rounded overflow-hidden shadow-sm hover:shadow-xl transition cursor-pointer group flex flex-col justify-between"
                        >
                            <div className="w-full h-64 bg-zinc-100 overflow-hidden">
                                <img 
                                    src={cat.image} 
                                    alt={cat.name} 
                                    className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                                />
                            </div>
                            <div className="p-4 bg-white border-t border-zinc-100 flex-grow flex flex-col justify-between">
                                <div>
                                    <h3 className="text-lg font-black text-black uppercase tracking-tight">{cat.name}</h3>
                                    <p className="text-xs font-medium text-zinc-500 mt-1">{cat.desc}</p>
                                </div>
                                <span className="mt-4 text-xs font-bold uppercase tracking-wider text-black group-hover:underline inline-block">
                                    Explore Type &rarr;
                                </span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}