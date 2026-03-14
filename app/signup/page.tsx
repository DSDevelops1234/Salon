'use client';

import { useState } from 'react';
import { createClient } from '@/utils/supabase/client';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { Eye, EyeOff, User, Mail, Lock, ArrowRight } from 'lucide-react';

export default function SignupPage() {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  
  const supabase = createClient();

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    const { error: authError } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          first_name: firstName,
          last_name: lastName,
        },
        emailRedirectTo: `${window.location.origin}/auth/callback`
      }
    });

    if (authError) {
      setError(authError.message);
      setLoading(false);
    } else {
      setSuccess(true);
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="min-h-screen bg-secondary flex items-center justify-center px-4 pt-32 pb-24">
        <motion.div 
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="bg-white p-12 rounded-[3.5rem] border-8 border-black shadow-[20px_20px_0px_0px_rgba(0,0,0,1)] text-center max-w-lg w-full"
        >
          <div className="w-24 h-24 bg-vibrant-yellow border-4 border-black rounded-[2rem] flex items-center justify-center mx-auto mb-8 rotate-12 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
            <Mail className="w-12 h-12 text-black" strokeWidth={3} />
          </div>
          <h2 className="text-5xl md:text-6xl font-heading font-black text-black uppercase mb-6 leading-none">CHECK EMAIL</h2>
          <p className="text-xl md:text-2xl text-black/70 font-bold mb-10 leading-tight">
            We&apos;ve sent a confirmation link to <span className="text-vibrant-orange">{email}</span>. Click it to activate!
          </p>
          <Link href="/login" className="block w-full">
            <Button className="w-full bg-black hover:bg-vibrant-orange text-white font-heading text-2xl uppercase py-8 rounded-full border-4 border-black transition-all shadow-xl">
              BACK TO LOGIN
            </Button>
          </Link>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-secondary flex items-center justify-center px-4 pt-32 pb-24 relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-20 left-10 w-64 h-64 bg-vibrant-orange rounded-full blur-3xl opacity-20" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-vibrant-yellow rounded-full blur-3xl opacity-20" />

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-xl relative z-10"
      >
        <div className="bg-white border-8 border-black p-8 md:p-14 rounded-[4rem] shadow-[24px_24px_0px_0px_rgba(0,0,0,1)] relative overflow-hidden">
          {/* Header */}
          <div className="text-center mb-10">
            <div className="w-20 h-20 bg-vibrant-orange border-4 border-black rounded-[1.5rem] flex items-center justify-center mx-auto mb-6 rotate-12 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
              <User className="w-10 h-10 text-white" strokeWidth={3} />
            </div>
            <h1 className="text-6xl md:text-7xl font-heading font-black text-black uppercase mb-4 leading-none tracking-tighter">
              JOIN <span className="text-black/20">BARBR</span>
            </h1>
            <p className="text-xl font-bold text-black/50 uppercase tracking-widest">
              Create your premium account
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

          <form onSubmit={handleSignup} className="space-y-6">
            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs font-black uppercase tracking-widest text-black/40 ml-4">
                  First Name
                </label>
                <input
                  type="text"
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  required
                  placeholder="JOHN"
                  className="w-full bg-vibrant-beige border-4 border-black rounded-[1.25rem] p-5 text-lg font-bold text-black placeholder:text-black/10 focus:outline-none focus:bg-white transition-all shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]"
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-black uppercase tracking-widest text-black/40 ml-4">
                  Last Name
                </label>
                <input
                  type="text"
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                  required
                  placeholder="DOE"
                  className="w-full bg-vibrant-beige border-4 border-black rounded-[1.25rem] p-5 text-lg font-bold text-black placeholder:text-black/10 focus:outline-none focus:bg-white transition-all shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-black uppercase tracking-widest text-black/40 ml-4 flex items-center gap-2">
                <Mail className="w-4 h-4" /> Email Address
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                placeholder="YOU@EXAMPLE.COM"
                className="w-full bg-vibrant-beige border-4 border-black rounded-[1.25rem] p-5 text-lg font-bold text-black placeholder:text-black/20 focus:outline-none focus:bg-white transition-all shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]"
              />
            </div>

            <div className="space-y-2">
              <label className="text-xs font-black uppercase tracking-widest text-black/40 ml-4 flex items-center gap-2">
                <Lock className="w-4 h-4" /> Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  minLength={6}
                  placeholder="MIN. 6 CHARACTERS"
                  className="w-full bg-vibrant-beige border-4 border-black rounded-[1.25rem] p-5 text-lg font-bold text-black placeholder:text-black/10 focus:outline-none focus:bg-white transition-all shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] pr-16"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-5 top-1/2 -translate-y-1/2 text-black/40 hover:text-black"
                >
                  {showPassword ? <EyeOff className="w-6 h-6" /> : <Eye className="w-6 h-6" />}
                </button>
              </div>
            </div>

            <Button
              type="submit"
              disabled={loading}
              className="w-full bg-black hover:bg-vibrant-yellow hover:text-black text-white font-heading text-3xl uppercase py-10 rounded-[1.25rem] border-4 border-black transition-all shadow-[10px_10px_0px_0px_rgba(0,0,0,1)] active:shadow-none active:translate-x-1 active:translate-y-1 mt-4"
            >
              {loading ? 'CREATING...' : 'CREATE ACCOUNT'}
              {!loading && <ArrowRight className="w-8 h-8 ml-3" strokeWidth={3} />}
            </Button>
          </form>

          <p className="text-center text-lg font-bold text-black/40 mt-10 uppercase tracking-wide">
            Already a member?{' '}
            <Link href="/login" className="text-vibrant-orange hover:text-black transition-colors underline decoration-4 underline-offset-8">
              Sign In
            </Link>
          </p>
        </div>
      </motion.div>
    </div>
  );
}
