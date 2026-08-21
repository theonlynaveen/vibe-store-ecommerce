import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';

export default function Login() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            // 🌐 MySQL database se email aur hashed password match karne ke liye request
            const response = await fetch('http://localhost:5000/api/auth/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, password })
            });
            
            const data = await response.json();
            
            if (response.ok) {
                login(data);
                alert("Login successful via MySQL Authentication!");
                navigate('/');
            } else {
                alert(data.message); // Invalid email ya password ka error
            }
        } catch (error) {
            console.error("Login network error:", error);
            alert("Backend server se connect nahi ho pa raha hai!");
        }
    };

    return (
        <div className="min-h-[80vh] flex items-center justify-center bg-zinc-50 px-4">
            <form onSubmit={handleSubmit} className="bg-white p-8 border border-zinc-200 shadow-2xl rounded w-full max-w-md">
                <h2 className="text-3xl font-black text-center uppercase tracking-widest mb-6">Sign In</h2>
                <div className="space-y-4">
                    <div>
                        <label className="block text-xs font-black uppercase tracking-widest text-zinc-700 mb-2">Email</label>
                        <input type="email" value={email} onChange={e => setEmail(e.target.value)} className="w-full border border-zinc-300 rounded p-3 text-sm focus:outline-none focus:border-black" placeholder="name@example.com" required />
                    </div>
                    <div>
                        <label className="block text-xs font-black uppercase tracking-widest text-zinc-700 mb-2">Password</label>
                        <input type="password" value={password} onChange={e => setPassword(e.target.value)} className="w-full border border-zinc-300 rounded p-3 text-sm focus:outline-none focus:border-black" placeholder="••••••••" required />
                    </div>
                    <button type="submit" className="w-full bg-black text-white font-black py-4 uppercase text-xs tracking-widest hover:bg-zinc-800 transition shadow-md mt-2">Enter</button>
                </div>
                <p className="mt-4 text-center text-xs font-medium text-zinc-600">New member? <Link to="/signup" className="font-black underline text-black">Create Account</Link></p>
            </form>
        </div>
    );
}