"use client";

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '../context/AuthContext';
import { Activity, Mail, Lock, LogIn } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { login, user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && user) {
      redirectBasedOnRole(user.role);
    }
  }, [user, loading]);

  const redirectBasedOnRole = (role) => {
    switch (role?.toLowerCase()) {
      case 'admin':
        router.push('/admin');
        break;
      case 'patient':
        router.push('/patient');
        break;
      case 'receptionist':
        router.push('/receptionist');
        break;
      case 'doctor':
        router.push('/doctor');
        break;
      default:
        break;
    }
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    setIsSubmitting(true);

    const result = await login(email, password);
    setIsSubmitting(false);

    if (result.success) {
      redirectBasedOnRole(result.role);
    } else {
      setError(result.message);
    }
  };

  if (loading) return null;

  return (
    <div className="min-h-screen flex flex-col justify-center items-center bg-[url('https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&q=80')] bg-cover bg-center bg-no-repeat relative">
      <div className="absolute inset-0 bg-blue-950/80 backdrop-blur-sm"></div>
      
      <motion.div 
        initial={{ opacity: 0, scale: 0.9, y: 30 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.6, type: "spring", bounce: 0.3 }}
        className="w-full max-w-md bg-white/95 backdrop-blur-2xl rounded-[2rem] shadow-[0_0_50px_rgba(0,0,0,0.3)] overflow-hidden relative z-10 border border-white/20"
      >
        <div className="p-8 sm:p-10">
          <motion.div 
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="flex justify-center mb-6"
          >
             <div className="bg-gradient-to-tr from-blue-600 to-indigo-500 p-4 rounded-2xl text-white shadow-xl shadow-blue-500/30 ring-4 ring-blue-50">
                <Activity size={36} strokeWidth={2.5} />
             </div>
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-3xl font-black text-center text-gray-900 mb-2 tracking-tight"
          >
            CMS Portal
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="text-center text-gray-500 mb-8 font-medium"
          >
            Sign in to access your clinic
          </motion.p>

          {error && (
            <motion.div 
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              className="mb-6 bg-red-50/80 backdrop-blur-md border-l-4 border-red-500 p-4 rounded-r-lg shadow-sm"
            >
              <p className="text-sm font-medium text-red-700">{error}</p>
            </motion.div>
          )}

          <form onSubmit={handleLogin} className="space-y-5">
            <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.5 }}>
              <label className="block text-sm font-bold text-gray-700 mb-2 ml-1">Email Address</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <Mail className="h-5 w-5 text-gray-400" />
                </div>
                <input
                  type="email"
                  required
                  className="block w-full pl-11 pr-4 py-3.5 border-2 border-gray-100 bg-gray-50/50 rounded-xl focus:ring-0 focus:bg-white focus:border-blue-500 transition-colors duration-200"
                  placeholder="enrollment@darshan.ac.in"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.6 }}>
              <label className="block text-sm font-bold text-gray-700 mb-2 ml-1">Password</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <Lock className="h-5 w-5 text-gray-400" />
                </div>
                <input
                  type="password"
                  required
                  className="block w-full pl-11 pr-4 py-3.5 border-2 border-gray-100 bg-gray-50/50 rounded-xl focus:ring-0 focus:bg-white focus:border-blue-500 transition-colors duration-200"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>
            </motion.div>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
              type="submit"
              disabled={isSubmitting}
              className="mt-2 w-full flex justify-center items-center py-4 px-4 rounded-xl shadow-lg shadow-blue-500/30 text-[15px] font-bold text-white bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 disabled:opacity-70 transition-all duration-300"
            >
              {isSubmitting ? (
                 <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                 <>
                   Secure Sign In <LogIn className="ml-2 w-4 h-4" />
                 </>
              )}
            </motion.button>
          </form>

          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="mt-8 text-center text-xs text-gray-400 font-medium"
          >
            CMS Project Integration - Secured Portal
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
}
