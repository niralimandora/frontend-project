"use client";

import { useAuth } from '../context/AuthContext';
import { useRouter } from 'next/navigation';
import { LogOut, Home, Users, Calendar, List, PlusCircle, FileText, Activity } from 'lucide-react';
import Link from 'next/link';
import { motion } from 'framer-motion';

export default function Sidebar() {
  const { user, logout } = useAuth();
  const router = useRouter();

  if (!user) return null;

  const role = user.role?.toLowerCase();

  const getLinks = () => {
    switch (role) {
      case 'admin':
        return [
          { name: 'Dashboard', path: '/admin', icon: <Home size={20} /> },
        ];
      case 'patient':
        return [
          { name: 'Dashboard', path: '/patient', icon: <Home size={20} /> },
        ];
      case 'receptionist':
        return [
          { name: 'Dashboard', path: '/receptionist', icon: <Home size={20} /> },
        ];
      case 'doctor':
        return [
          { name: 'Dashboard', path: '/doctor', icon: <Activity size={20} /> },
        ];
      default:
        return [];
    }
  };

  return (
    <motion.div 
      initial={{ x: -300 }}
      animate={{ x: 0 }}
      className="h-screen w-72 bg-gradient-to-b from-gray-900 to-slate-900 text-white flex flex-col shadow-[10px_0_30px_-15px_rgba(0,0,0,0.5)] relative z-20"
    >
      <div className="p-8 border-b border-white/10 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/10 rounded-full blur-3xl -mr-10 -mt-10"></div>
        <div className="flex items-center space-x-3 mb-2">
           <div className="bg-gradient-to-br from-blue-500 to-indigo-600 p-2.5 rounded-xl shadow-lg shadow-blue-500/30">
             <Activity className="w-6 h-6 text-white" />
           </div>
           <h2 className="text-2xl font-black bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-300">
             CMS System
           </h2>
        </div>
        <div className="mt-6">
          <p className="text-gray-200 font-bold text-[15px]">{user.clinicName}</p>
          <p className="text-blue-400 text-xs mt-1 tracking-widest font-bold">CODE: {user.clinicCode}</p>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto py-6 px-4 space-y-2">
        {getLinks().map((link, i) => (
          <motion.div
            key={link.name}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 * i }}
          >
            <Link 
              href={link.path} 
              className="group flex items-center px-4 py-3.5 text-gray-400 hover:text-white hover:bg-white/5 rounded-2xl transition-all duration-300 relative overflow-hidden"
            >
              <div className="absolute left-0 w-1 h-0 bg-blue-500 rounded-r-full group-hover:h-1/2 transition-all opacity-0 group-hover:opacity-100"></div>
              <span className="mr-4 text-gray-500 group-hover:text-blue-400 transition-colors drop-shadow-sm">{link.icon}</span>
              <span className="font-bold tracking-wide">{link.name}</span>
            </Link>
          </motion.div>
        ))}
      </div>

      <div className="p-6 border-t border-white/10 bg-black/20">
        <div className="flex items-center mb-6 text-sm text-gray-300">
          <div className="bg-gradient-to-br from-indigo-500 to-purple-600 h-12 w-12 rounded-full flex items-center justify-center mr-4 shadow-lg ring-2 ring-white/10 font-black text-xl text-white">
            {user.name.charAt(0)}
          </div>
          <div className="flex-1 min-w-0">
            <p className="font-bold text-white truncate text-base">{user.name}</p>
            <span className="inline-block mt-1 px-2.5 py-0.5 bg-blue-500/20 text-blue-300 text-[10px] rounded-md font-bold tracking-widest uppercase border border-blue-500/20">
              {user.role}
            </span>
          </div>
        </div>
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={logout}
          className="flex justify-center items-center w-full text-red-200 hover:text-white bg-red-500/10 hover:bg-red-500/20 hover:shadow-[0_0_15px_rgba(239,68,68,0.2)] border border-red-500/20 transition-all px-4 py-3 rounded-xl font-bold tracking-wide"
        >
          <LogOut size={18} className="mr-2" />
          Secure Logout
        </motion.button>
      </div>
    </motion.div>
  );
}
