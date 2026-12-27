import React, { useState } from 'react';
import { KeyRound } from 'lucide-react';
import { supabase } from '../lib/supabaseClient';

export default function AdminLogin({ onLoggedIn }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    const { data, error: err } = await supabase.auth.signInWithPassword({ email, password });
    setLoading(false);
    if (err) {
      setError(err.message);
    } else if (data?.session) {
      onLoggedIn(data.session);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-[#FBF7F0]">
      <div className="max-w-md w-full bg-white rounded-3xl p-8 shadow-xl border border-amber-200">
        <div className="w-14 h-14 mx-auto rounded-2xl bg-[#4A0E17] text-amber-300 flex items-center justify-center mb-4">
          <KeyRound className="w-7 h-7" />
        </div>
        <h1 className="text-2xl font-serif font-bold text-center text-[#4A0E17]">Wedding Admin Login</h1>
        <form onSubmit={handleLogin} className="mt-6 space-y-4">
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Admin Email" required className="w-full rounded-xl border border-stone-300 px-3.5 py-2.5 text-sm" />
          <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Password" required className="w-full rounded-xl border border-stone-300 px-3.5 py-2.5 text-sm" />
          {error && <p className="text-xs text-red-600">{error}</p>}
          <button type="submit" disabled={loading} className="w-full py-3 rounded-full bg-[#5A101E] text-amber-100 font-bold text-sm">
            {loading ? 'Signing in...' : 'Sign In'}
          </button>
        </form>
      </div>
    </div>
  );
}
