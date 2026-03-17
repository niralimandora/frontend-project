"use client";

import { useState, useEffect } from 'react';
import LayoutWrapper from '../../components/LayoutWrapper';
import api from '../../api';
import { motion, AnimatePresence } from 'framer-motion';
import { Building2, Users as UsersIcon, UserPlus, Fingerprint, Mail, Phone, Lock, Hash } from 'lucide-react';

export default function AdminDashboard() {
  const [clinic, setClinic] = useState(null);
  const [users, setUsers] = useState([]);
  const [newUser, setNewUser] = useState({ name: '', email: '', password: '', role: 'patient', phone: '' });

  useEffect(() => {
    fetchClinic();
    fetchUsers();
  }, []);

  const fetchClinic = async () => {
    try {
      const res = await api.get('/admin/clinic');
      setClinic(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const fetchUsers = async () => {
    try {
      const res = await api.get('/admin/users');
      setUsers(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleCreateUser = async (e) => {
    e.preventDefault();
    try {
      await api.post('/admin/users', newUser);
      alert('User created successfully');
      fetchUsers();
      setNewUser({ name: '', email: '', password: '', role: 'patient', phone: '' });
    } catch (err) {
      alert(err.response?.data?.error || 'Failed to create user');
    }
  };

  const containerVars = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.1 } }
  };
  const itemVars = {
    hidden: { opacity: 0, y: 15 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <LayoutWrapper requiredRole="admin">
      <div className="space-y-8 max-w-7xl mx-auto px-2 pb-12">
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="flex items-center space-x-4">
           <div className="bg-white p-3 rounded-2xl shadow-sm border border-gray-100">
             <Building2 className="w-8 h-8 text-blue-600" />
           </div>
           <div>
             <h1 className="text-3xl font-black text-gray-900 tracking-tight">Admin Portal</h1>
             <p className="text-gray-500 font-medium">Manage your clinic users and access overview.</p>
           </div>
        </motion.div>

        {clinic && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-[2rem] shadow-xl shadow-blue-900/5 border border-gray-100 overflow-hidden relative"
          >
             <div className="absolute top-0 right-0 w-64 h-64 bg-blue-50 rounded-full blur-3xl -mr-20 -mt-20 z-0"></div>
             <div className="relative z-10 p-8 sm:p-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
               <div className="flex items-start space-x-6 w-full md:w-auto">
                  <div className="bg-gradient-to-br from-blue-500 to-indigo-600 w-16 h-16 rounded-2xl shadow-lg flex items-center justify-center shrink-0">
                     <span className="text-white font-black text-xl">{clinic.name.charAt(0)}</span>
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900 mb-1">{clinic.name}</h2>
                    <div className="flex items-center space-x-2 bg-gray-100 px-3 py-1 rounded-lg w-max">
                      <Hash className="w-4 h-4 text-gray-500" />
                      <span className="text-sm font-bold tracking-widest text-gray-700">{clinic.code}</span>
                    </div>
                  </div>
               </div>
               
               <div className="grid grid-cols-2 gap-4 w-full md:w-auto">
                 <div className="bg-blue-50 px-6 py-4 rounded-2xl border border-blue-100 text-center">
                   <p className="text-xs font-bold text-blue-500 uppercase tracking-widest">Total Doctors</p>
                   <p className="text-3xl font-black text-blue-700 mt-1">{users.filter(u => u.role?.toLowerCase() === 'doctor').length}</p>
                 </div>
                 <div className="bg-indigo-50 px-6 py-4 rounded-2xl border border-indigo-100 text-center">
                   <p className="text-xs font-bold text-indigo-500 uppercase tracking-widest">Total Patients</p>
                   <p className="text-3xl font-black text-indigo-700 mt-1">{users.filter(u => u.role?.toLowerCase() === 'patient').length}</p>
                 </div>
               </div>
             </div>
          </motion.div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <motion.div 
            initial="hidden" animate="show" variants={{ hidden: { opacity: 0, x: -20 }, show: { opacity: 1, x: 0 } }}
            className="lg:col-span-4 bg-white p-8 rounded-[2rem] shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100 h-max"
          >
            <div className="flex items-center space-x-3 mb-8">
              <div className="bg-blue-100 p-2 rounded-xl"><UserPlus className="w-5 h-5 text-blue-600" /></div>
              <h2 className="text-xl font-bold">Register User</h2>
            </div>
            
            <form onSubmit={handleCreateUser} className="space-y-5">
              <div className="space-y-4">
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none"><Fingerprint className="h-5 w-5 text-gray-400" /></div>
                  <input type="text" placeholder="Full Name" className="block w-full pl-11 pr-4 py-3 bg-gray-50 border-transparent rounded-xl focus:bg-white focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all font-medium" required value={newUser.name} onChange={e => setNewUser({...newUser, name: e.target.value})} />
                </div>
                
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none"><Mail className="h-5 w-5 text-gray-400" /></div>
                  <input type="email" placeholder="Email Address" className="block w-full pl-11 pr-4 py-3 bg-gray-50 border-transparent rounded-xl focus:bg-white focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all font-medium" required value={newUser.email} onChange={e => setNewUser({...newUser, email: e.target.value})} />
                </div>
                
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none"><Lock className="h-5 w-5 text-gray-400" /></div>
                  <input type="password" placeholder="Secure Password" className="block w-full pl-11 pr-4 py-3 bg-gray-50 border-transparent rounded-xl focus:bg-white focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all font-medium" required value={newUser.password} onChange={e => setNewUser({...newUser, password: e.target.value})} />
                </div>

                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none"><Phone className="h-5 w-5 text-gray-400" /></div>
                  <input type="text" placeholder="Phone Number" className="block w-full pl-11 pr-4 py-3 bg-gray-50 border-transparent rounded-xl focus:bg-white focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all font-medium" value={newUser.phone} onChange={e => setNewUser({...newUser, phone: e.target.value})} />
                </div>

                <select className="block w-full px-4 py-3.5 bg-gray-50 border-transparent rounded-xl focus:bg-white focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all font-bold text-gray-700" value={newUser.role} onChange={e => setNewUser({...newUser, role: e.target.value})}>
                  <option value="patient">🧑‍⚕️ Patient</option>
                  <option value="receptionist">📋 Receptionist</option>
                  <option value="doctor">🩺 Doctor</option>
                  <option value="admin">🏢 Admin</option>
                </select>
              </div>

              <motion.button 
                whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
                type="submit" 
                className="w-full mt-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-3.5 rounded-xl font-bold shadow-lg shadow-blue-500/30 hover:shadow-blue-500/40 transition-shadow"
              >
                Create Account
              </motion.button>
            </form>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }}
            className="lg:col-span-8 bg-white p-8 rounded-[2rem] shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100 flex flex-col h-[700px]"
          >
            <div className="flex justify-between items-center mb-6 pb-4 border-b border-gray-100">
              <div className="flex items-center space-x-3">
                <div className="bg-indigo-100 p-2 rounded-xl"><UsersIcon className="w-5 h-5 text-indigo-600" /></div>
                <h2 className="text-xl font-bold">Directory</h2>
              </div>
              <span className="bg-gray-100 text-gray-600 px-4 py-1.5 rounded-full text-sm font-bold">{users.length} Users</span>
            </div>

            <div className="flex-1 overflow-y-auto pr-2 custom-scrollbar">
              <motion.div variants={containerVars} initial="hidden" animate="show" className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <AnimatePresence>
                  {users.map(u => (
                    <motion.div key={u.id} variants={itemVars} layout className="group p-5 bg-white rounded-2xl border border-gray-100 hover:border-blue-200 shadow-sm hover:shadow-md transition-all">
                      <div className="flex justify-between items-start">
                        <div className="flex items-center space-x-4">
                          <div className={`w-12 h-12 rounded-xl flex items-center justify-center font-black text-lg ${u.role === 'admin' ? 'bg-purple-100 text-purple-700' : u.role === 'doctor' ? 'bg-indigo-100 text-indigo-700' : u.role === 'receptionist' ? 'bg-orange-100 text-orange-700' : 'bg-green-100 text-green-700'}`}>
                            {u.name.charAt(0)}
                          </div>
                          <div>
                            <p className="font-bold text-gray-900 group-hover:text-blue-600 transition-colors">{u.name}</p>
                            <p className="text-xs font-semibold text-gray-500 flex items-center mt-1"><Mail className="w-3 h-3 mr-1"/> {u.email}</p>
                          </div>
                        </div>
                      </div>
                      <div className="mt-4 pt-3 border-t border-gray-50 flex justify-between items-center">
                        <p className="text-xs text-gray-400 font-medium">{u.phone || 'No phone'}</p>
                        <span className={`px-3 py-1 text-xs rounded-lg font-bold uppercase tracking-wider ${u.role === 'admin' ? 'bg-purple-50 text-purple-600' : u.role === 'doctor' ? 'bg-indigo-50 text-indigo-600' : u.role === 'receptionist' ? 'bg-orange-50 text-orange-600' : 'bg-green-50 text-green-600'}`}>
                          {u.role}
                        </span>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
      <style dangerouslySetInnerHTML={{__html:`
        .custom-scrollbar::-webkit-scrollbar { width: 6px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background-color: #e5e7eb; border-radius: 20px; }
      `}}/>
    </LayoutWrapper>
  );
}
