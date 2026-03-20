'use client'; // Next.js'te hook kullandığımız için bu şart!

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation'; 
// HATA BURADAYDI: Yol '@/' işareti ile kök dizindeki lib klasörüne yönlendirildi
import { supabase } from '@/lib/supabase'; 

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [loading, setLoading] = useState(false);
  
  const router = useRouter(); 

  // EKLENEN KISIM: Zaten giriş yapmış kullanıcıyı beklemeden panele yönlendir
  useEffect(() => {
    const checkSession = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      if (session) {
        router.push('/dashboard'); // Oturum varsa direkt yönlendir
      }
    };
    checkSession();
  }, [router]);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg('');

    // Supabase'e giriş isteği
    const { data, error } = await supabase.auth.signInWithPassword({
      email: email,
      password: password,
    });

    if (error) {
      setErrorMsg('Giriş başarısız. E-posta veya şifrenizi kontrol edin.');
      setLoading(false);
    } else {
      // Giriş başarılıysa Next.js ile /dashboard sayfasına yönlendir
      router.push('/dashboard'); 
    }
  };

  return (
    // Arka planı koyu lacivert (slate-900) ve ekranı tam kaplayan ana kapsayıcı
    <div className="min-h-screen flex items-center justify-center bg-slate-900 font-sans p-4">
      
      {/* Formun bulunduğu, hafif saydam ve kenarlıklı koyu kart */}
      <div className="bg-slate-800/40 backdrop-blur-md p-8 sm:p-10 rounded-2xl shadow-2xl border border-white/10 w-full max-w-[400px]">
        
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-white tracking-tight">Rezidans.ai</h2>
          <p className="text-slate-400 text-sm mt-2">CRM Paneline Giriş Yapın</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-5">
          
          <div className="space-y-2 text-left">
            <label className="block text-sm font-semibold text-slate-300">E-posta Adresi</label>
            <input 
              type="email" 
              placeholder="ornek@sirket.com" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              // Tailwind input stilleri: koyu arkaplan, odaklanıldığında indigo renkli parlama
              className="w-full px-4 py-3 bg-slate-900/50 border border-white/10 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition-all"
            />
          </div>

          <div className="space-y-2 text-left">
            <label className="block text-sm font-semibold text-slate-300">Şifre</label>
            <input 
              type="password" 
              placeholder="••••••••" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full px-4 py-3 bg-slate-900/50 border border-white/10 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition-all"
            />
          </div>

          {/* Hata mesajı tasarımı (Kırmızımtırak tonlar) */}
          {errorMsg && (
            <div className="text-rose-400 bg-rose-500/10 border border-rose-500/20 p-3 rounded-lg text-sm text-center">
              {errorMsg}
            </div>
          )}

          {/* Giriş Butonu tasarımı (İndigo tonları) */}
          <button 
            type="submit" 
            disabled={loading} 
            className="w-full py-3 mt-2 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold rounded-xl transition-colors disabled:opacity-50 disabled:cursor-not-allowed shadow-md"
          >
            {loading ? 'Giriş Yapılıyor...' : 'Giriş Yap'}
          </button>
          
        </form>
      </div>
    </div>
  );
}