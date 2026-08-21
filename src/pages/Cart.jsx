import { useCart } from '../context/CartContext';

export default function Cart() {
    const { cart, removeFromCart, cartTotal, clearCart } = useCart();

    if (cart.length === 0) {
        return (
            <div className="min-h-[75vh] flex flex-col items-center justify-center bg-zinc-50">
                <h2 className="text-3xl font-black uppercase tracking-wider mb-2">Cart is Empty</h2>
                <p className="text-zinc-500 font-medium">Add products to your box to review them here.</p>
            </div>
        );
    }

    return (
        <div className="max-w-4xl mx-auto px-6 py-12">
            <h2 className="text-3xl font-black uppercase tracking-wider mb-8">Your Cart Box</h2>
            <div className="space-y-4">
                {cart.map(item => (
                    <div key={item.id} className="flex items-center justify-between border-b border-zinc-200 pb-4 bg-white p-4 rounded shadow-sm">
                        <div className="flex items-center gap-4">
                            <img src={item.image} alt={item.name} className="w-20 h-20 object-cover rounded bg-zinc-50 border" />
                            <div>
                                <h3 className="text-base font-bold text-zinc-900">{item.name}</h3>
                                <p className="text-xs font-semibold text-zinc-500 mt-0.5">Quantity: {item.quantity}</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-6">
                            <span className="text-lg font-black">₹{item.price * item.quantity}</span>
                            <button onClick={() => removeFromCart(item.id)} className="text-red-600 hover:text-red-800 text-xs font-black uppercase tracking-wider">Delete</button>
                        </div>
                    </div>
                ))}
            </div>
            <div className="mt-8 flex flex-col items-end gap-4 border-t-2 border-zinc-200 pt-6">
                <div className="text-right">
                    <span className="text-zinc-500 uppercase font-bold text-sm tracking-wider mr-2">Subtotal:</span>
                    <span className="text-3xl font-black">₹{cartTotal}</span>
                </div>
                <div className="flex gap-4 w-full sm:w-auto">
                    <button onClick={clearCart} className="border-2 border-zinc-300 px-6 py-3 font-bold uppercase text-xs tracking-wider hover:bg-zinc-100 transition w-1/2 sm:w-auto">Reset</button>
                    <button onClick={() => alert("Order Placed Successfully!")} className="bg-black text-white px-8 py-3 font-black uppercase text-xs tracking-widest hover:bg-zinc-800 transition shadow-lg w-1/2 sm:w-auto">Checkout</button>
                </div>
            </div>
        </div>
    );
}