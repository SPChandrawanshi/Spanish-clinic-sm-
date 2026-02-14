import React, { useState } from 'react';
import { createPortal } from 'react-dom';
import { Users, Activity, HeartPulse, ChevronDown, Plus, X, DollarSign } from 'lucide-react';

const NewInvoiceModal = ({ isOpen, onClose, onSubmit, initialData = {} }) => {
  if (!isOpen) return null;

  const [invoiceData, setInvoiceData] = useState({
      patient: initialData.patient || '',
      doctor: initialData.doctor || '',
      service: initialData.service || '',
      ars: initialData.ars || '',
      amount: initialData.amount || '',
      date: initialData.date || new Date().toISOString().split('T')[0],
      status: initialData.status || 'Pendiente'
  });

  const handleInputChange = (e) => {
      const { name, value } = e.target;
      setInvoiceData({ ...invoiceData, [name]: value });
  };

  const handleSubmit = (e) => {
      e.preventDefault();
      onSubmit(invoiceData);
      onClose();
      setInvoiceData({
          patient: '',
          doctor: '',
          service: '',
          ars: '',
          amount: '',
          date: new Date().toISOString().split('T')[0],
          status: 'Pendiente'
      });
  };

  return createPortal(
    <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-gray-900/60 backdrop-blur-md transition-opacity" onClick={onClose}></div>
      <div className="bg-white rounded-[2.5rem] shadow-2xl w-full max-w-4xl overflow-hidden animate-fade-in-up relative z-10 border border-white/20 max-h-[90vh] overflow-y-auto">
        {/* Modal Header */}
        <div className="bg-gradient-to-r from-blue-600 to-indigo-700 px-8 py-8 text-white relative h-32 flex items-end">
           <div className="absolute top-6 right-6 flex gap-2">
              <button onClick={onClose} className="p-2 bg-white/10 hover:bg-white/20 rounded-full transition-colors text-white">
                <X size={20} />
              </button>
           </div>
           <div>
              <h3 className="text-3xl font-black tracking-tight">Nueva Factura</h3>
              <p className="text-blue-100 text-xs font-bold uppercase tracking-widest mt-1">Emisión de comprobante fiscal o privado</p>
           </div>
           <div className="absolute -bottom-8 right-8 w-24 h-24 bg-white rounded-3xl shadow-xl flex items-center justify-center text-blue-600 border border-blue-50">
              <DollarSign size={40} strokeWidth={2.5} />
           </div>
        </div>

        <form className="p-8 pt-12 grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-6" onSubmit={handleSubmit}>
           
           {/* Columna 1: Datos Principales */}
           <div className="space-y-6">
              <div className="space-y-2">
                 <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] ml-1">Seleccionar Paciente</label>
                 <div className="relative group">
                    <Users className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-blue-500 transition-colors" size={18} />
                    <input 
                        type="text" 
                        name="patient"
                        placeholder="Buscar paciente..." 
                        value={invoiceData.patient}
                        onChange={handleInputChange}
                        className="w-full pl-12 pr-4 py-4 bg-gray-50 border border-gray-100 rounded-2xl text-sm font-bold text-gray-700 focus:outline-none focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 transition-all"
                        list="patients-list"
                    />
                    <datalist id="patients-list">
                       <option value="Maria Rodriguez (001-0234567-8)" />
                       <option value="Jose Perez (001-9988776-5)" />
                       <option value="Ana Gomez (402-2233445-1)" />
                    </datalist>
                 </div>
              </div>

              <div className="space-y-2">
                 <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] ml-1">Médico / Especialista</label>
                 <div className="relative group text-gray-800">
                    <Activity className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-blue-500 transition-colors" size={18} />
                    <select 
                        name="doctor"
                        value={invoiceData.doctor}
                        onChange={handleInputChange}
                        className="w-full pl-12 pr-4 py-4 bg-gray-50 border border-gray-100 rounded-2xl text-sm font-bold focus:outline-none focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 transition-all appearance-none cursor-pointer"
                    >
                       <option value="">Seleccionar médico...</option>
                       <option value="Dr. Roberto Ramirez">Dr. Roberto Ramirez (Cardiología)</option>
                       <option value="Dra. Laura Diaz">Dra. Laura Diaz (Pediatría)</option>
                       <option value="Dr. Pedro Mendez">Dr. Pedro Mendez (Ginecología)</option>
                    </select>
                    <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" size={18} />
                 </div>
              </div>

              <div className="space-y-2">
                 <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] ml-1">ARS / Seguro Médico</label>
                 <div className="relative group">
                    <HeartPulse className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-blue-500 transition-colors" size={18} />
                    <select 
                        name="ars"
                        value={invoiceData.ars}
                        onChange={handleInputChange}
                        className="w-full pl-12 pr-4 py-4 bg-gray-50 border border-gray-100 rounded-2xl text-sm font-bold text-gray-700 focus:outline-none focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 transition-all appearance-none cursor-pointer"
                    >
                       <option value="">Seleccionar ARS...</option>
                       <option value="ARS Humano">ARS Humano</option>
                       <option value="Senasa Contributivo">Senasa Contributivo</option>
                       <option value="Seguros Universal">Seguros Universal</option>
                       <option value="Privado">Privado (Sin Seguro)</option>
                    </select>
                    <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" size={18} />
                 </div>
              </div>
           </div>

           {/* Columna 2: Detalles y Montos */}
           <div className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                 <div className="space-y-2">
                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] ml-1">Tipo de NCF</label>
                    <select className="w-full px-4 py-4 bg-gray-50 border border-gray-100 rounded-2xl text-sm font-bold text-gray-700 focus:outline-none focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 transition-all">
                       <option>Consumo (B02)</option>
                       <option>Crédito Fiscal (B01)</option>
                       <option>Gubernamental (B15)</option>
                    </select>
                 </div>
                 <div className="space-y-2">
                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] ml-1">Monto RD$</label>
                    <input 
                        type="number" 
                        name="amount"
                        placeholder="0.00" 
                        value={invoiceData.amount}
                        onChange={handleInputChange}
                        className="w-full px-4 py-4 bg-blue-50/30 border border-blue-100 rounded-2xl text-sm font-black text-blue-700 focus:outline-none focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 transition-all" 
                    />
                 </div>
              </div>

              <div className="space-y-2">
                 <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] ml-1">Concepto de Facturación</label>
                 <textarea 
                    rows="3" 
                    placeholder="Ej: Consulta especializada + Procedimiento..." 
                    className="w-full p-4 bg-gray-50 border border-gray-100 rounded-2xl text-sm font-bold text-gray-700 focus:outline-none focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 transition-all resize-none"
                 ></textarea>
              </div>

              <div className="flex gap-4 pt-2">
                 <button type="button" onClick={onClose} className="flex-1 py-4 border-2 border-gray-100 rounded-2xl text-sm font-black text-gray-400 hover:bg-gray-50 transition-all uppercase tracking-widest">
                    Cancelar
                 </button>
                 <button type="submit" className="flex-[2] py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-2xl text-sm font-black shadow-xl shadow-blue-200 hover:shadow-blue-300 transition-all active:scale-95 uppercase tracking-widest">
                    Generar Factura
                 </button>
              </div>
           </div>
        </form>

        {/* Footer / Shortcut info */}
        <div className="bg-gray-50 px-8 py-4 flex justify-between items-center text-[10px] font-bold text-gray-400 uppercase tracking-widest border-t border-gray-100">
           <span>Punto de Venta: CAJA PRINCIPAL</span>
           <div className="flex gap-4">
              <span className="flex items-center gap-1"><div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div> Sistema Conectado a DGII</span>
           </div>
        </div>
      </div>
    </div>,
    document.body
  );
};

export default NewInvoiceModal;
