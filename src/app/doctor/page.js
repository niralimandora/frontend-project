"use client";

import { useState, useEffect } from 'react';
import LayoutWrapper from '../../components/LayoutWrapper';
import api from '../../api';
import { motion, AnimatePresence } from 'framer-motion';
import { Stethoscope, Activity, ClipboardList, PlusCircle, CheckCircle2, ChevronRight, Hash, Clock } from 'lucide-react';

export default function DoctorDashboard() {
  const [queue, setQueue] = useState([]);
  const [selectedPatient, setSelectedPatient] = useState(null);
  const [activeTab, setActiveTab] = useState('prescription');
  const [medicines, setMedicines] = useState([{ name: '', dosage: '', duration: '' }]);
  const [notes, setNotes] = useState('');
  const [diagnosis, setDiagnosis] = useState('');
  const [tests, setTests] = useState('');
  const [remarks, setRemarks] = useState('');

  useEffect(() => {
    fetchQueue();
  }, []);

  const fetchQueue = async () => {
    try {
      const res = await api.get('/doctor/queue');
      setQueue(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const addMedicine = () => setMedicines([...medicines, { name: '', dosage: '', duration: '' }]);
  const updateMedicine = (index, field, value) => {
    const newMeds = [...medicines];
    newMeds[index][field] = value;
    setMedicines(newMeds);
  };
  const removeMedicine = (index) => setMedicines(medicines.filter((_, i) => i !== index));

  const submitPrescription = async (e) => {
    e.preventDefault();
    try {
      await api.post(`/prescriptions/${selectedPatient.appointmentId}`, { medicines, notes });
      alert('Prescription submitted successfully');
      fetchQueue();
      closeModal();
    } catch (err) {
      alert(err.response?.data?.error || 'Failed to submit prescription');
    }
  };

  const submitReport = async (e) => {
    e.preventDefault();
    try {
      await api.post(`/reports/${selectedPatient.appointmentId}`, { diagnosis, testRecommended: tests, remarks });
      alert('Report submitted successfully');
      fetchQueue();
      closeModal();
    } catch (err) {
      alert(err.response?.data?.error || 'Failed to submit report');
    }
  };

  const closeModal = () => {
    setSelectedPatient(null);
    setMedicines([{ name: '', dosage: '', duration: '' }]);
    setNotes('');
    setDiagnosis('');
    setTests('');
    setRemarks('');
  };

  return (
    <LayoutWrapper requiredRole="doctor">
      <div className="space-y-8 max-w-7xl mx-auto px-4 pb-12">
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6">
           <div className="flex items-center space-x-4">
             <div className="bg-white p-3 rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100 flex items-center justify-center">
               <Stethoscope className="w-8 h-8 text-blue-600" />
             </div>
             <div>
               <h1 className="text-3xl font-black text-gray-900 tracking-tight">Physician Portal</h1>
               <p className="text-gray-500 font-medium">Manage today's clinical examinations and reports.</p>
             </div>
           </div>
        </motion.div>

        <motion.div 
           initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.1 }}
           className="bg-white rounded-[2rem] shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100 overflow-hidden relative"
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-50 rounded-full blur-3xl -mr-20 -mt-20 z-0"></div>
          
          <div className="px-8 py-6 border-b border-gray-100 bg-white/50 backdrop-blur-xl relative z-10 flex flex-wrap justify-between items-center sticky top-0 gap-4">
            <div className="flex items-center space-x-3">
              <div className="bg-blue-100 p-2 rounded-xl"><ClipboardList className="w-5 h-5 text-blue-600" /></div>
              <h2 className="text-xl font-bold text-gray-900">Today's Queue</h2>
            </div>
            <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-5 py-2.5 rounded-full font-bold shadow-lg shadow-blue-500/30 flex items-center space-x-2">
               <span className="w-2 h-2 rounded-full bg-blue-300 animate-pulse"></span>
               <span>{queue.length} Patients</span>
            </div>
          </div>
          
          <div className="p-8 relative z-10 bg-gray-50/50 min-h-[500px]">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <AnimatePresence>
                {queue.length === 0 ? (
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="col-span-full text-center py-20 bg-white rounded-[1.5rem] border border-dashed border-gray-200 shadow-sm">
                    <div className="bg-indigo-50 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4 border border-indigo-100 shadow-sm"><Stethoscope className="w-8 h-8 text-indigo-400" /></div>
                    <p className="text-gray-600 font-bold text-lg mb-1">Queue is empty</p>
                    <p className="text-gray-400 text-sm font-medium">No patients waiting in queue today.</p>
                  </motion.div>
                ) : (
                  queue.map((q, i) => (
                    <motion.div 
                       layout
                       initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95 }}
                       transition={{ delay: i * 0.05 }}
                       key={q.id} 
                       className={`flex flex-col justify-between p-6 bg-white border border-gray-100 rounded-[1.5rem] shadow-sm hover:shadow-xl hover:border-blue-200 transition-all group relative overflow-hidden h-[260px]
                          ${String(q.status).toUpperCase() === 'IN_PROGRESS' ? 'ring-2 ring-blue-500/10 shadow-blue-500/5' : ''}
                       `}
                    >
                      <div className={`absolute top-0 right-0 p-4 z-10`}>
                        <span className={`px-4 py-1.5 rounded-lg text-xs font-black tracking-wider uppercase shadow-sm border ${
                            String(q.status).toUpperCase() === 'IN_PROGRESS' ? 'bg-blue-50 text-blue-700 border-blue-200' :
                            String(q.status).toUpperCase() === 'DONE' ? 'bg-emerald-50 text-emerald-700 border-emerald-200' : 'bg-amber-50 text-amber-600 border-amber-200'
                        }`}>
                            {q.status}
                        </span>
                      </div>
                      
                      <div className="relative z-10 pt-2">
                         <div className="flex items-center space-x-2 text-xs font-bold text-gray-500 mb-3 bg-gray-100 w-max px-3 py-1.5 rounded-lg border border-gray-200">
                           <Hash className="w-3 h-3" /> Token {q.tokenNumber}
                         </div>
                         <h3 className="text-2xl font-black text-gray-900 group-hover:text-blue-600 transition-colors leading-tight mb-2 pr-16">{q.patientName}</h3>
                      </div>

                      <div className="mt-auto pt-5 border-t border-gray-50">
                        {['IN_PROGRESS', 'DONE'].includes(String(q.status).toUpperCase()) ? (
                          <div className="flex space-x-3">
                            <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} onClick={() => { setSelectedPatient(q); setActiveTab('prescription'); }} className="flex-1 flex flex-col items-center justify-center py-3 px-2 bg-gradient-to-br from-indigo-50 to-blue-50 text-indigo-700 border border-indigo-100 rounded-xl hover:shadow-md transition-all">
                              <span className="bg-white p-1.5 rounded-full shadow-sm mb-1"><PlusCircle className="w-4 h-4 text-indigo-500" /></span>
                              <span className="text-xs font-bold uppercase tracking-wider">RX Docs</span>
                            </motion.button>
                            <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} onClick={() => { setSelectedPatient(q); setActiveTab('report'); }} className="flex-1 flex flex-col items-center justify-center py-3 px-2 bg-gradient-to-br from-teal-50 to-emerald-50 text-teal-700 border border-teal-100 rounded-xl hover:shadow-md transition-all">
                              <span className="bg-white p-1.5 rounded-full shadow-sm mb-1"><FileText className="w-4 h-4 text-teal-500" /></span>
                              <span className="text-xs font-bold uppercase tracking-wider">Report</span>
                            </motion.button>
                          </div>
                        ) : (
                          <div className="flex items-center justify-center w-full py-4 bg-gray-50 text-gray-400 text-xs font-bold uppercase tracking-widest rounded-xl border border-dashed border-gray-200">
                            <Clock className="w-4 h-4 mr-2" /> Waiting Area
                          </div>
                        )}
                      </div>
                    </motion.div>
                  ))
                )}
              </AnimatePresence>
            </div>
          </div>
        </motion.div>

        <AnimatePresence>
          {selectedPatient && (
            <div className="fixed inset-0 z-50 flex justify-center items-center p-4">
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 bg-blue-950/60 backdrop-blur-md" onClick={closeModal} />
              
              <motion.div 
                 initial={{ opacity: 0, scale: 0.95, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95, y: 20 }}
                 className="bg-white rounded-[2rem] shadow-2xl w-full max-w-2xl max-h-[90vh] flex flex-col overflow-hidden relative z-10 border border-white/20"
              >
                <div className="px-8 py-6 bg-gradient-to-r from-gray-50 to-white border-b border-gray-100 flex justify-between items-center relative overflow-hidden">
                  <div className="absolute right-0 top-0 w-32 h-32 bg-blue-100 rounded-full blur-3xl -mr-10 -mt-10 z-0"></div>
                  <div className="relative z-10 flex items-center space-x-4">
                    <div className="bg-blue-600 text-white w-12 h-12 rounded-xl flex items-center justify-center font-black shadow-lg shadow-blue-500/30">
                      {selectedPatient.patientName.charAt(0)}
                    </div>
                    <div>
                      <h2 className="text-2xl font-black text-gray-900">{selectedPatient.patientName}</h2>
                      <div className="flex items-center space-x-2 mt-1">
                         <span className="bg-blue-100 text-blue-800 text-[10px] font-black uppercase tracking-widest px-2 py-0.5 rounded border border-blue-200">Token {selectedPatient.tokenNumber}</span>
                      </div>
                    </div>
                  </div>
                  <button onClick={closeModal} className="relative z-10 w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-sm border border-gray-200 hover:bg-red-50 hover:text-red-500 hover:border-red-200 transition-colors">
                    <span className="text-xl font-bold">&times;</span>
                  </button>
                </div>

                <div className="flex space-x-2 px-8 pt-4 border-b border-gray-100 bg-white shadow-sm z-10">
                  <button 
                     className={`pb-4 px-2 text-sm font-black tracking-widest uppercase transition-colors relative ${activeTab === 'prescription' ? 'text-indigo-600' : 'text-gray-400 hover:text-gray-600'}`} 
                     onClick={() => setActiveTab('prescription')}
                  >
                    Prescription
                    {activeTab === 'prescription' && <motion.div layoutId="tab-indicator" className="absolute bottom-0 left-0 right-0 h-1 bg-indigo-600 rounded-t-full"></motion.div>}
                  </button>
                  <button 
                     className={`pb-4 px-2 ml-4 text-sm font-black tracking-widest uppercase transition-colors relative ${activeTab === 'report' ? 'text-teal-600' : 'text-gray-400 hover:text-gray-600'}`} 
                     onClick={() => setActiveTab('report')}
                  >
                    Medical Report
                    {activeTab === 'report' && <motion.div layoutId="tab-indicator" className="absolute bottom-0 left-0 right-0 h-1 bg-teal-600 rounded-t-full"></motion.div>}
                  </button>
                </div>

                <div className="p-8 overflow-y-auto flex-1 bg-gray-50/50 relative custom-scrollbar">
                  <AnimatePresence mode="wait">
                    {activeTab === 'prescription' ? (
                      <motion.form key="rx" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }} onSubmit={submitPrescription} className="space-y-6">
                        <div>
                          <div className="flex justify-between items-center mb-4">
                            <h3 className="text-lg font-bold text-gray-900">Medications</h3>
                            <button type="button" onClick={addMedicine} className="flex items-center text-xs bg-white border border-indigo-200 text-indigo-700 hover:bg-indigo-50 px-4 py-2 rounded-xl font-bold transition-colors shadow-sm">
                              <PlusCircle className="w-4 h-4 mr-1.5" /> Add Log
                            </button>
                          </div>
                          <div className="space-y-3">
                            <AnimatePresence>
                              {medicines.map((m, i) => (
                                <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }} key={i} className="flex flex-wrap sm:flex-nowrap gap-3 bg-white p-4 rounded-2xl border border-gray-100 shadow-sm items-center hover:border-indigo-100 transition-colors">
                                  <input type="text" placeholder="Medicine Name" required className="flex-1 min-w-[150px] p-3 bg-gray-50 border-transparent rounded-xl focus:bg-white focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 text-sm font-bold text-gray-800" value={m.name} onChange={(e) => updateMedicine(i, 'name', e.target.value)} />
                                  <input type="text" placeholder="Dosage (1-0-1)" required className="w-full sm:w-32 p-3 bg-gray-50 border-transparent rounded-xl focus:bg-white focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 text-sm font-bold text-gray-800" value={m.dosage} onChange={(e) => updateMedicine(i, 'dosage', e.target.value)} />
                                  <input type="number" placeholder="Days" required className="w-full sm:w-24 p-3 bg-gray-50 border-transparent rounded-xl focus:bg-white focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 text-sm font-bold text-gray-800" value={m.duration} onChange={(e) => updateMedicine(i, 'duration', parseInt(e.target.value) || '')} />
                                  {medicines.length > 1 && (
                                    <button type="button" onClick={() => removeMedicine(i)} className="text-red-500 bg-red-50 hover:bg-red-100 p-3 rounded-xl transition-colors shrink-0">
                                      <span className="font-bold relative -top-0.5">&times;</span>
                                    </button>
                                  )}
                                </motion.div>
                              ))}
                            </AnimatePresence>
                          </div>
                        </div>
                        <div>
                          <label className="block text-sm font-bold text-gray-700 mb-2 ml-1">Additional Instructions</label>
                          <textarea className="w-full p-4 bg-gray-50 border-transparent rounded-2xl focus:bg-white focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 shadow-sm resize-none h-32 text-sm font-medium" value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="Avoid cold water, take after meals..."></textarea>
                        </div>
                        <div className="pt-6 border-t border-gray-100 flex justify-end">
                          <button type="button" onClick={closeModal} className="px-6 py-3 mr-3 text-gray-500 font-bold hover:bg-gray-100 rounded-xl transition-colors">Discard</button>
                          <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} type="submit" className="px-8 py-3 bg-gradient-to-r from-indigo-600 to-blue-600 text-white font-bold rounded-xl shadow-lg shadow-indigo-500/30 hover:shadow-indigo-500/40 transition-shadow">Submit RX</motion.button>
                        </div>
                      </motion.form>
                    ) : (
                      <motion.form key="report" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }} onSubmit={submitReport} className="space-y-6">
                        <div>
                          <label className="block text-sm font-bold text-gray-700 mb-2 ml-1">Primary Diagnosis <span className="text-red-500">*</span></label>
                          <input type="text" required className="w-full p-4 bg-gray-50 border-transparent rounded-2xl focus:bg-white focus:border-teal-500 focus:ring-2 focus:ring-teal-100 shadow-sm text-sm font-bold text-gray-800" value={diagnosis} onChange={(e) => setDiagnosis(e.target.value)} placeholder="Viral Fever" />
                        </div>
                        <div>
                          <label className="block text-sm font-bold text-gray-700 mb-2 ml-1">Recommended Tests</label>
                          <input type="text" className="w-full p-4 bg-gray-50 border-transparent rounded-2xl focus:bg-white focus:border-teal-500 focus:ring-2 focus:ring-teal-100 shadow-sm text-sm font-bold text-gray-800" value={tests} onChange={(e) => setTests(e.target.value)} placeholder="Complete Blood Count (CBC)" />
                        </div>
                        <div>
                          <label className="block text-sm font-bold text-gray-700 mb-2 ml-1">Clinical Remarks</label>
                          <textarea className="w-full p-4 bg-gray-50 border-transparent rounded-2xl focus:bg-white focus:border-teal-500 focus:ring-2 focus:ring-teal-100 shadow-sm resize-none h-32 text-sm font-medium" value={remarks} onChange={(e) => setRemarks(e.target.value)} placeholder="Patient showed positive signs of recovery..."></textarea>
                        </div>
                        <div className="pt-6 border-t border-gray-100 flex justify-end">
                          <button type="button" onClick={closeModal} className="px-6 py-3 mr-3 text-gray-500 font-bold hover:bg-gray-100 rounded-xl transition-colors">Discard</button>
                          <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} type="submit" className="px-8 py-3 bg-gradient-to-r from-teal-500 to-emerald-500 text-white font-bold rounded-xl shadow-lg shadow-teal-500/30 hover:shadow-teal-500/40 transition-shadow">File Report</motion.button>
                        </div>
                      </motion.form>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </div>
    </LayoutWrapper>
  );
}
