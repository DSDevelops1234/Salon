'use client';

import { useState } from 'react';
import { createClient } from '@/utils/supabase/client';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { Eye, EyeOff, Lock, Mail, ArrowRight } from 'lucide-react';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const supabase = createClient();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    const { error: authError } = await supabase.auth.signInWithPassword({
      email,
      password
    });

    if (authError) {
      setError(authError.message);
      setLoading(false);
    } else {
      router.push('/');
      router.refresh();
    }
  };

  const handleGoogleLogin = async () => {
    await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: {
        redirectTo: `${window.location.origin}/auth/callback`
      }
    });
  };

  return (
    <div className="min-h-screen bg-secondary flex items-center justify-center px-4 pt-32 pb-24 relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-20 right-10 w-64 h-64 bg-vibrant-orange rounded-full blur-3xl opacity-20" />
      <div className="absolute bottom-20 left-10 w-96 h-96 bg-vibrant-yellow rounded-full blur-3xl opacity-20" />

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-xl relative z-10"
      >
        <div className="bg-white border-8 border-black p-8 md:p-16 rounded-[4rem] shadow-[24px_24px_0px_0px_rgba(0,0,0,1)] relative overflow-hidden">
          {/* Header */}
          <div className="text-center mb-12">
            <div className="w-20 h-20 bg-vibrant-yellow border-4 border-black rounded-[1.5rem] flex items-center justify-center mx-auto mb-6 -rotate-6 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
              <Lock className="w-10 h-10 text-black" strokeWidth={3} />
            </div>
            <h1 className="text-6xl md:text-7xl font-heading font-black text-black uppercase mb-4 leading-none tracking-tighter">
              WELCOME <span className="text-vibrant-orange">BACK</span>
            </h1>
            <p className="text-xl font-bold text-black/50 uppercase tracking-widest">
              Signin to your BARBR account
            </p>
          </div>

          {error && (
            <motion.div 
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-8 p-6 bg-red-500 text-white rounded-[1.5rem] border-4 border-black font-bold text-center"
            >
              {error}
            </motion.div>
          )}

          <form onSubmit={handleLogin} className="space-y-8">
            <div className="space-y-3">
              <label className="text-sm font-black uppercase tracking-widest text-black/40 ml-4 flex items-center gap-2">
                <Mail className="w-4 h-4" /> Email Address
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                placeholder="YOU@EXAMPLE.COM"
                className="w-full bg-vibrant-beige border-4 border-black rounded-[1.5rem] p-6 text-xl font-bold text-black placeholder:text-black/20 focus:outline-none focus:bg-white transition-all shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]"
              />
            </div>

            <div className="space-y-3">
              <label className="text-sm font-black uppercase tracking-widest text-black/40 ml-4 flex items-center gap-2">
                <Lock className="w-4 h-4" /> Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  placeholder="••••••••"
                  className="w-full bg-vibrant-beige border-4 border-black rounded-[1.5rem] p-6 text-xl font-bold text-black placeholder:text-black/20 focus:outline-none focus:bg-white transition-all shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] pr-16"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-6 top-1/2 -translate-y-1/2 text-black/40 hover:text-black transition-colors"
                >
                  {showPassword ? <EyeOff className="w-8 h-8" /> : <Eye className="w-8 h-8" />}
                </button>
              </div>
            </div>

            <Button
              type="submit"
              disabled={loading}
              className="w-full bg-black hover:bg-vibrant-orange text-white font-heading text-3xl uppercase py-10 rounded-[1.5rem] border-4 border-black transition-all shadow-[10px_10px_0px_0px_rgba(255,100,50,1)] active:shadow-none active:translate-x-1 active:translate-y-1"
            >
              {loading ? 'SIGNING IN...' : 'SIGN IN'}
              {!loading && <ArrowRight className="w-8 h-8 ml-3" strokeWidth={3} />}
            </Button>
          </form>

          <div className="my-10 flex items-center gap-6">
            <div className="flex-1 h-1 bg-black/10 rounded-full" />
            <span className="text-black/30 text-sm font-black uppercase tracking-widest">OR</span>
            <div className="flex-1 h-1 bg-black/10 rounded-full" />
          </div>

          <Button
            onClick={handleGoogleLogin}
            className="w-full bg-white hover:bg-black hover:text-white text-black font-heading text-2xl uppercase py-8 rounded-[1.5rem] border-4 border-black transition-all shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]"
          >
            <svg className="w-8 h-8 mr-4" viewBox="0 0 24 24"><path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z"/><path fill="currentColor" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/><path fill="currentColor" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/><path fill="currentColor" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/></svg>
            GOOGLE LOGIN
          </Button>

          <p className="text-center text-xl font-bold text-black/40 mt-12 uppercase tracking-wide">
            New here?{' '}
            <Link href="/signup" className="text-vibrant-orange hover:text-black transition-colors underline decoration-4 underline-offset-8">
              Create Account
            </Link>
          </p>
        </div>
      </motion.div>
    </div>
  );
}
