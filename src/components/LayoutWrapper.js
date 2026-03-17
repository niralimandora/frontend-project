"use client";

import Sidebar from './Sidebar';
import { useAuth } from '../context/AuthContext';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

export default function LayoutWrapper({ children, requiredRole }) {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !user) {
      router.push('/');
    } else if (!loading && user && requiredRole && user.role?.toLowerCase() !== requiredRole.toLowerCase()) {
      router.push('/');
    }
  }, [user, loading, router, requiredRole]);

  if (loading) return <div className="min-h-screen flex items-center justify-center bg-gray-50 text-xl text-gray-700">Loading...</div>;
  if (!user || (requiredRole && user.role?.toLowerCase() !== requiredRole.toLowerCase())) return null;

  return (
    <div className="flex h-screen bg-gray-50 font-sans text-gray-900 overflow-hidden">
      <Sidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <main className="flex-1 overflow-x-hidden overflow-y-auto bg-gray-50">
          <div className="container mx-auto px-6 py-8 h-full max-w-7xl">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
