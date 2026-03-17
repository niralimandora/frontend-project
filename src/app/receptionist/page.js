"use client";

import { useState, useEffect } from 'react';
import LayoutWrapper from '../../components/LayoutWrapper';
import api from '../../api';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, Users, ListVideo, CheckCircle2, FastForward, PlayCircle } from 'lucide-react';

export default function ReceptionistDashboard() {
  const [queue, setQueue] = useState([]);
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);

  useEffect(() => {
    fetchQueue();
  }, [date]);

  const fetchQueue = async () => {
    try {
      const res = await api.get(`/queue?date=${date}`);
      setQueue(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const updateStatus = async (id, status) => {
    try {
      await api.patch(`/queue/${id}`, { status });
      fetchQueue();
    } catch (err) {
      alert(err.response?.data?.error || 'Failed to update status');
    }
  };

  return (
    <LayoutWrapper requiredRole="receptionist">
      <div className="space-y-8 max-w-7xl mx-auto px-4 pb-12">
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6">
           <div className="flex items-center space-x-4">
             <div className="bg-white p-3 rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100">
               <Users className="w-8 h-8 text-blue-600" />
             </div>
             <div>
               <h1 className="text-3xl font-black text-gray-900 tracking-tight">Front Desk</h1>
               <p className="text-gray-500 font-medium">Streamline patient flow and manage daily queues.</p>
             </div>
           </div>
           
           <div className="relative">
             <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <Calendar className="h-5 w-5 text-gray-400" />
             </div>
             <input
               type="date"
               value={date}
               onChange={(e) => setDate(e.target.value)}
               className="block pl-12 pr-4 py-3 bg-white border border-gray-200 rounded-xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] focus:ring-2 focus:ring-blue-500 focus:border-blue-500 font-bold text-gray-700 w-full sm:w-auto transition-shadow"
             />
           </div>
        </motion.div>

        <motion.div 
           initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.1 }}
           className="bg-white rounded-[2rem] shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100 overflow-hidden relative"
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-blue-50 rounded-full blur-3xl -mr-20 -mt-20 z-0"></div>
          
          <div className="px-8 py-6 border-b border-gray-100 bg-white/50 backdrop-blur-xl relative z-10 flex justify-between items-center sticky top-0">
            <div className="flex items-center space-x-3">
              <div className="bg-indigo-100 p-2 rounded-xl"><ListVideo className="w-5 h-5 text-indigo-600" /></div>
              <h2 className="text-xl font-bold text-gray-900">Current Queue</h2>
            </div>
            <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-5 py-2 rounded-full font-bold shadow-lg shadow-blue-500/30">
               {queue.length} Scheduled
            </div>
          </div>
          
          <div className="p-8 relative z-10 bg-gray-50/30 min-h-[500px]">
            <div className="space-y-4">
              <AnimatePresence>
                {queue.length === 0 ? (
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-20 bg-white rounded-2xl border border-dashed border-gray-200 shadow-sm">
                    <div className="bg-gray-50 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4 border border-gray-100 shadow-sm"><Users className="w-8 h-8 text-gray-400" /></div>
                    <p className="text-gray-500 font-bold text-lg mb-1">Queue is empty</p>
                    <p className="text-gray-400 text-sm font-medium">No appointments scheduled for selected date.</p>
                  </motion.div>
                ) : (
                  queue.map((q, i) => (
                    <motion.div 
                       layout
                       initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95 }}
                       transition={{ delay: i * 0.05 }}
                       key={q.id} 
                       className={`flex flex-col md:flex-row justify-between items-start md:items-center p-6 bg-white border border-gray-100 rounded-2xl shadow-sm hover:shadow-md transition-shadow group relative overflow-hidden
                          ${String(q.status).toUpperCase() === 'IN_PROGRESS' ? 'ring-2 ring-blue-500/20 shadow-blue-500/5 hover:shadow-blue-500/10' : ''}
                       `}
                    >
                      <div className={`absolute left-0 top-0 bottom-0 w-1.5 transition-colors ${
                         String(q.status).toUpperCase() === 'IN_PROGRESS' ? 'bg-blue-500' :
                         String(q.status).toUpperCase() === 'WAITING' ? 'bg-amber-400' :
                         String(q.status).toUpperCase() === 'DONE' ? 'bg-emerald-500' : 'bg-gray-300'
                      }`}></div>
                      
                      <div className="flex-1 ml-3">
                         <div className="flex items-center space-x-3 mb-2">
                           <span className="bg-gray-100 text-gray-800 text-xs px-3 py-1 rounded-md font-black tracking-widest uppercase border border-gray-200 shadow-sm">Token {q.tokenNumber}</span>
                           <span className={`text-xs px-3 py-1 rounded-md font-bold uppercase tracking-wider ${
                             String(q.status).toUpperCase() === 'IN_PROGRESS' ? 'bg-blue-50 text-blue-700 border border-blue-200' :
                             String(q.status).toUpperCase() === 'WAITING' ? 'bg-amber-50 text-amber-700 border border-amber-200' :
                             String(q.status).toUpperCase() === 'DONE' ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' : 'bg-gray-100 text-gray-600 border border-gray-200'
                           }`}>
                             {q.status}
                           </span>
                         </div>
                         <h3 className="text-xl font-black text-gray-900 group-hover:text-blue-600 transition-colors">{q.appointment?.patient?.name || 'Patient Overview'}</h3>
                         <div className="text-sm text-gray-500 mt-2 font-semibold flex items-center space-x-2">
                            <span>Target Slot:</span> 
                            <span className="text-gray-900 bg-gray-100 px-2 py-0.5 rounded border border-gray-200 shadow-sm">{q.appointment?.timeSlot}</span>
                         </div>
                      </div>

                      <div className="flex flex-wrap gap-3 w-full md:w-auto mt-6 md:mt-0">
                        {String(q.status).toUpperCase() === 'WAITING' && (
                          <>
                            <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} onClick={() => updateStatus(q.id, 'in_progress')} className="flex-1 md:flex-none flex items-center justify-center px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl shadow-lg shadow-blue-500/30 hover:shadow-blue-500/40 font-bold transition-all">
                              <PlayCircle className="w-5 h-5 mr-2" /> CALL IN
                            </motion.button>
                            <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} onClick={() => updateStatus(q.id, 'skipped')} className="flex-1 md:flex-none flex items-center justify-center px-6 py-3 bg-white text-gray-700 border shadow-sm hover:border-gray-300 hover:bg-gray-50 rounded-xl font-bold transition-all">
                              <FastForward className="w-5 h-5 mr-2" /> SKIP
                            </motion.button>
                          </>
                        )}
                        {String(q.status).toUpperCase() === 'IN_PROGRESS' && (
                          <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} onClick={() => updateStatus(q.id, 'done')} className="w-full md:w-auto flex items-center justify-center px-6 py-3 bg-gradient-to-r from-emerald-500 to-green-600 text-white rounded-xl shadow-lg shadow-emerald-500/30 hover:shadow-emerald-500/40 font-bold transition-all">
                            <CheckCircle2 className="w-5 h-5 mr-2" /> MARK DONE
                          </motion.button>
                        )}
                      </div>
                    </motion.div>
                  ))
                )}
              </AnimatePresence>
            </div>
          </div>
        </motion.div>
      </div>
    </LayoutWrapper>
  );
}
