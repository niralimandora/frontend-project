"use client";

import { useState, useEffect } from 'react';
import LayoutWrapper from '../../components/LayoutWrapper';
import api from '../../api';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar as CalendarIcon, Clock, FileText, Activity, ChevronRight, CheckCircle2, Clock3 } from 'lucide-react';

export default function PatientDashboard() {
  const [appointments, setAppointments] = useState([]);
  const [date, setDate] = useState('');
  const [slot, setSlot] = useState('');
  const [selectedAppt, setSelectedAppt] = useState(null);
  const [prescriptions, setPrescriptions] = useState([]);
  const [reports, setReports] = useState([]);

  useEffect(() => {
    fetchAppointments();
    fetchPrescriptions();
    fetchReports();
  }, []);

  const fetchAppointments = async () => {
    try {
      const res = await api.get('/appointments/my');
      setAppointments(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const fetchPrescriptions = async () => {
    try {
      const res = await api.get('/prescriptions/my');
      setPrescriptions(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const fetchReports = async () => {
    try {
      const res = await api.get('/reports/my');
      setReports(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const activeAppointments = appointments.filter(a => ['queued', 'in_progress', 'waiting'].includes(String(a.status).toLowerCase()));
  const pastAppointments = appointments.filter(a => ['done', 'cancelled', 'skipped'].includes(String(a.status).toLowerCase()));

  const handleBook = async (e) => {
    e.preventDefault();
    try {
      await api.post('/appointments', { appointmentDate: date, timeSlot: slot });
      alert('Appointment booked successfully');
      fetchAppointments();
      setDate('');
      setSlot('');
    } catch (err) {
      alert(err.response?.data?.error || 'Failed to book appointment');
    }
  };

  const viewDetails = async (id) => {
    try {
      const res = await api.get(`/appointments/${id}`);
      setSelectedAppt(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const timeSlots = ["09:00-09:15", "09:15-09:30", "09:30-09:45", "09:45-10:00", "10:00-10:15", "10:15-10:30", "10:30-10:45", "10:45-11:00", "11:00-11:15", "11:15-11:30", "11:30-11:45", "11:45-12:00", "12:00-12:15", "12:15-12:30", "12:30-12:45", "12:45-13:00", "13:00-13:15", "13:15-13:30", "13:30-13:45", "13:45-14:00", "14:00-14:15", "14:15-14:30", "14:30-14:45", "14:45-15:00", "15:00-15:15", "15:15-15:30", "15:30-15:45", "15:45-16:00", "16:00-16:15", "16:15-16:30", "16:30-16:45", "16:45-17:00"];

  return (
    <LayoutWrapper requiredRole="patient">
      <div className="space-y-8 max-w-7xl mx-auto px-4 pb-12">
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="flex items-center space-x-4">
           <div className="bg-white p-3 rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100">
             <Activity className="w-8 h-8 text-blue-600" />
           </div>
           <div>
             <h1 className="text-3xl font-black text-gray-900 tracking-tight">Health Portal</h1>
             <p className="text-gray-500 font-medium">Manage your appointments, reports, and prescriptions.</p>
           </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <motion.div 
            initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 }}
            className="lg:col-span-4 bg-white p-8 rounded-[2rem] shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100 h-max"
          >
            <div className="flex items-center space-x-3 mb-8">
              <div className="bg-blue-100 p-2 rounded-xl"><CalendarIcon className="w-5 h-5 text-blue-600" /></div>
              <h2 className="text-xl font-bold">Book Visit</h2>
            </div>
            
            <form onSubmit={handleBook} className="space-y-6">
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2 ml-1">Select Date</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <CalendarIcon className="h-5 w-5 text-gray-400" />
                  </div>
                  <input 
                    type="date" 
                    required 
                    min={new Date().toISOString().split('T')[0]}
                    className="block w-full pl-12 pr-4 py-3.5 bg-gray-50 border-transparent rounded-xl focus:bg-white focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all font-bold text-gray-700" 
                    value={date} 
                    onChange={e => setDate(e.target.value)} 
                  />
                </div>
              </div>
              <div>
                 <label className="block text-sm font-bold text-gray-700 mb-2 ml-1">Time Slot</label>
                 <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <Clock className="h-5 w-5 text-gray-400" />
                  </div>
                  <select 
                    required 
                    className="block w-full pl-12 pr-4 py-3.5 bg-gray-50 border-transparent rounded-xl focus:bg-white focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all font-bold text-gray-700 appearance-none" 
                    value={slot} 
                    onChange={e => setSlot(e.target.value)}
                  >
                    <option value="" disabled>Select a timeslot</option>
                    {timeSlots.map(t => <option key={t} value={t}>{t}</option>)}
                  </select>
                </div>
              </div>
              <motion.button 
                whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
                type="submit" 
                className="w-full mt-2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-3.5 rounded-xl font-bold shadow-lg shadow-blue-500/30 hover:shadow-blue-500/40 transition-shadow"
              >
                Confirm Booking
              </motion.button>
            </form>
          </motion.div>

          <div className="lg:col-span-8 space-y-8">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.2 }}
              className="bg-white p-8 rounded-[2rem] shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100 relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-green-50 rounded-full blur-3xl -mr-10 -mt-10 z-0"></div>
              <div className="relative z-10 flex items-center space-x-3 mb-6">
                 <div className="bg-emerald-100 p-2 rounded-xl"><Activity className="w-5 h-5 text-emerald-600" /></div>
                 <h2 className="text-xl font-bold text-gray-900">Active Queue</h2>
              </div>
              
              {activeAppointments.length === 0 ? (
                <div className="text-center py-12 bg-gray-50 rounded-2xl border border-dashed border-gray-200 relative z-10">
                  <p className="text-gray-500 font-medium">No upcoming or active appointments.</p>
                </div>
              ) : (
                <div className="space-y-4 relative z-10">
                  {activeAppointments.map(a => (
                    <motion.div 
                      key={a.id} 
                      whileHover={{ scale: 1.01 }}
                      className="p-5 bg-gradient-to-br from-emerald-50 to-green-50 border border-emerald-100 rounded-2xl flex justify-between items-center shadow-sm"
                    >
                      <div className="flex items-center space-x-5">
                         <div className="bg-white p-4 rounded-xl shadow-sm border border-emerald-100 text-center min-w-[80px]">
                            <p className="text-xs font-bold text-emerald-500 uppercase tracking-wider mb-1">Token</p>
                            <p className="text-2xl font-black text-emerald-700 leading-none">{a.queueEntry?.tokenNumber || '...'}</p>
                         </div>
                         <div>
                           <p className="font-bold text-gray-900 text-lg">{new Date(a.appointmentDate).toDateString()}</p>
                           <p className="text-sm font-semibold text-emerald-700 flex items-center mt-1">
                             <Clock className="w-4 h-4 mr-1"/> {a.timeSlot}
                           </p>
                         </div>
                      </div>
                      <div className="text-right">
                        <span className="px-4 py-1.5 bg-white text-emerald-700 border border-emerald-200 shadow-sm rounded-full font-bold uppercase tracking-wider text-xs inline-block">
                          {a.status}
                        </span>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </motion.div>

            <motion.div 
               initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
               className="grid grid-cols-1 md:grid-cols-2 gap-8"
            >
              <div className="bg-white p-8 rounded-[2rem] shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100 flex flex-col h-[400px]">
                <div className="flex items-center space-x-3 mb-6 pb-4 border-b border-gray-50">
                   <div className="bg-indigo-100 p-2 rounded-xl"><FileText className="w-5 h-5 text-indigo-600" /></div>
                   <h2 className="text-xl font-bold">Past Records</h2>
                </div>
                <div className="flex-1 overflow-y-auto pr-2 custom-scrollbar">
                  <div className="space-y-3">
                    {pastAppointments.length === 0 ? (
                       <p className="text-gray-400 font-medium text-sm text-center py-4">No past records.</p>
                    ) : pastAppointments.map(a => (
                      <div key={a.id} className="p-4 bg-gray-50 border border-gray-100 rounded-xl hover:border-indigo-100 transition-colors group cursor-pointer" onClick={() => viewDetails(a.id)}>
                        <div className="flex justify-between items-center mb-2">
                           <p className="font-bold text-gray-900">{new Date(a.appointmentDate).toLocaleDateString()}</p>
                           <ChevronRight className="w-4 h-4 text-gray-400 group-hover:text-indigo-500 group-hover:translate-x-1 transition-all"/>
                        </div>
                        <div className="flex items-center justify-between">
                           <p className="text-xs font-semibold text-gray-500 flex items-center"><Clock3 className="w-3 h-3 mr-1"/> {a.timeSlot}</p>
                           <span className="text-[10px] font-bold uppercase tracking-wider text-gray-400">{a.status}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="bg-white p-8 rounded-[2rem] shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100 flex flex-col h-[400px]">
                <div className="flex items-center justify-between mb-6 pb-4 border-b border-gray-50">
                   <div className="flex items-center space-x-3">
                     <div className="bg-blue-100 p-2 rounded-xl"><Activity className="w-5 h-5 text-blue-600" /></div>
                     <h2 className="text-xl font-bold">Prescriptions</h2>
                   </div>
                   <span className="bg-blue-50 text-blue-600 font-bold px-3 py-1 rounded-full text-xs">{prescriptions.length} Docs</span>
                </div>
                <div className="flex-1 overflow-y-auto pr-2 custom-scrollbar">
                  <div className="space-y-3">
                    {prescriptions.length === 0 ? <p className="text-gray-500 text-sm font-medium text-center py-4">No prescriptions issued.</p> : prescriptions.map(p => (
                      <div key={p.id} className="p-4 border border-blue-50 bg-gradient-to-r from-blue-50/50 to-indigo-50/50 rounded-xl relative overflow-hidden group">
                        <div className="absolute left-0 top-0 bottom-0 w-1 bg-blue-400 rounded-l-xl opacity-50 group-hover:opacity-100 transition-opacity"></div>
                        <p className="font-bold text-gray-800 text-sm truncate">{p.notes || 'Routine Prescription'}</p>
                        <p className="text-xs text-blue-600 font-bold mt-2 flex items-center">
                           <CheckCircle2 className="w-3 h-3 mr-1" /> {p.medicines?.length || 0} Medicines logged
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        <AnimatePresence>
          {selectedAppt && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
              <motion.div 
                 initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} 
                 className="absolute inset-0 bg-blue-950/60 backdrop-blur-md" 
                 onClick={() => setSelectedAppt(null)} 
              />
              <motion.div 
                 initial={{ opacity: 0, scale: 0.95, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95, y: 20 }}
                 className="bg-white rounded-[2rem] shadow-2xl w-full max-w-2xl max-h-[85vh] overflow-hidden relative z-10 flex flex-col border border-white/20"
              >
                <div className="flex justify-between items-center p-6 sm:p-8 border-b border-gray-100 bg-gray-50 relative overflow-hidden">
                  <div className="absolute right-0 top-0 w-32 h-32 bg-blue-100 rounded-full blur-3xl -mr-10 -mt-10 z-0"></div>
                  <div className="relative z-10">
                    <h2 className="text-2xl font-black text-gray-900 tracking-tight">Visit Details</h2>
                    <p className="text-sm font-bold text-blue-600 mt-1 uppercase tracking-widest">{new Date(selectedAppt.appointmentDate).toDateString()}</p>
                  </div>
                  <button onClick={() => setSelectedAppt(null)} className="relative z-10 w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-sm border border-gray-200 hover:bg-red-50 hover:text-red-500 transition-colors focus:outline-none">
                    <span className="text-xl font-bold leading-none">&times;</span>
                  </button>
                </div>

                <div className="p-6 sm:p-8 overflow-y-auto custom-scrollbar flex-1 bg-white">
                  {selectedAppt.prescription ? (
                    <div className="mb-8">
                      <div className="flex items-center space-x-3 mb-4">
                        <div className="bg-indigo-100 p-2 rounded-xl"><FileText className="w-4 h-4 text-indigo-600" /></div>
                        <h3 className="text-xl font-bold text-gray-900">Doctor's Prescription</h3>
                      </div>
                      <div className="bg-indigo-50/50 p-6 rounded-2xl border border-indigo-100">
                        {selectedAppt.prescription.notes && (
                           <div className="mb-5 bg-white p-4 rounded-xl border border-indigo-100/50 shadow-sm">
                              <span className="block text-xs font-bold text-indigo-400 uppercase tracking-widest mb-1">Notes</span>
                              <p className="text-gray-800 font-medium">{selectedAppt.prescription.notes}</p>
                           </div>
                        )}
                        <span className="block text-xs font-bold text-indigo-400 uppercase tracking-widest mb-3 ml-1">Medicines ({selectedAppt.prescription.medicines?.length || 0})</span>
                        <ul className="space-y-3">
                          {selectedAppt.prescription.medicines?.map((m, i) => (
                            <li key={i} className="flex flex-wrap sm:flex-nowrap justify-between items-center bg-white px-5 py-4 rounded-xl shadow-sm border border-indigo-50">
                              <span className="font-bold text-gray-900 w-full sm:w-1/3 mb-2 sm:mb-0">{m.name}</span>
                              <span className="bg-indigo-50 text-indigo-700 px-3 py-1 rounded-lg font-bold text-sm w-max">{m.dosage}</span>
                              <span className="text-gray-500 font-semibold text-sm mt-2 sm:mt-0 w-full sm:w-auto sm:text-right">{m.duration} Days Cycle</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  ) : <div className="p-6 bg-gray-50 rounded-2xl border border-dashed border-gray-200 text-center mb-8"><p className="text-gray-500 font-medium">No prescription generated.</p></div>}

                  {selectedAppt.report ? (
                    <div>
                      <div className="flex items-center space-x-3 mb-4">
                        <div className="bg-teal-100 p-2 rounded-xl"><Activity className="w-4 h-4 text-teal-600" /></div>
                        <h3 className="text-xl font-bold text-gray-900">Medical Report</h3>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="bg-white p-5 rounded-2xl border border-teal-100 shadow-sm col-span-1 md:col-span-2 relative overflow-hidden">
                           <div className="absolute left-0 top-0 bottom-0 w-1 bg-teal-400"></div>
                           <span className="block text-xs font-bold text-teal-500 uppercase tracking-widest mb-1">Diagnosis</span>
                           <p className="font-bold text-gray-900 text-lg">{selectedAppt.report.diagnosis}</p>
                        </div>
                        {selectedAppt.report.testRecommended && (
                           <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm relative overflow-hidden">
                             <div className="absolute left-0 top-0 bottom-0 w-1 bg-orange-400"></div>
                             <span className="block text-xs font-bold text-orange-400 uppercase tracking-widest mb-1">Tests Required</span>
                             <p className="font-bold text-gray-800">{selectedAppt.report.testRecommended}</p>
                           </div>
                        )}
                        {selectedAppt.report.remarks && (
                           <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm relative overflow-hidden col-span-1 md:col-span-2">
                             <div className="absolute left-0 top-0 bottom-0 w-1 bg-blue-400"></div>
                             <span className="block text-xs font-bold text-blue-400 uppercase tracking-widest mb-1">Doctor Remarks</span>
                             <p className="font-medium text-gray-700">{selectedAppt.report.remarks}</p>
                           </div>
                        )}
                      </div>
                    </div>
                  ) : <div className="p-6 bg-gray-50 rounded-2xl border border-dashed border-gray-200 text-center"><p className="text-gray-500 font-medium">No medical report attached.</p></div>}
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </div>
    </LayoutWrapper>
  );
}
