import React, { useState } from 'react';
import { createPortal } from 'react-dom';
import { Search, Plus, Filter, MoreHorizontal, Edit, Trash2, Tag, DollarSign, X, Save, ChevronDown, Activity, Clock } from 'lucide-react';

const ConfigServicios = () => {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [activeCategory, setActiveCategory] = useState('Todos');

    const categories = ['Todos', 'Consultas', 'Laboratorio', 'Imagenología', 'Procedimientos', 'Cirugía', 'Hospitalización'];

    const services = [
       { code: 'CON-001', name: 'Consulta General', category: 'Consultas', price: 2500, tax: true, duration: '30 min' },
       { code: 'CON-002', name: 'Consulta Especializada', category: 'Consultas', price: 3500, tax: true, duration: '45 min' },
       { code: 'LAB-102', name: 'Hemograma Completo', category: 'Laboratorio', price: 850, tax: false, duration: 'N/A' },
       { code: 'IMG-201', name: 'Radiografía de Tórax', category: 'Imagenología', price: 1200, tax: true, duration: '15 min' },
       { code: 'PRO-305', name: 'Curación de Herida Menor', category: 'Procedimientos', price: 1500, tax: false, duration: '20 min' },
       { code: 'CIR-400', name: 'Apendicectomía', category: 'Cirugía', price: 45000, tax: true, duration: '2 hrs' },
       { code: 'HOS-501', name: 'Habitación Privada (Día)', category: 'Hospitalización', price: 8000, tax: true, duration: '24 hrs' },
    ];

    const filteredServices = activeCategory === 'Todos' 
       ? services 
       : services.filter(s => s.category === activeCategory);

    return (
      <div className="flex flex-col h-[calc(100vh-100px)] animate-fade-in relative">
        {/* Modal Nuevo Servicio */}
        {isModalOpen && createPortal(
          <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-gray-900/60 backdrop-blur-md transition-opacity" onClick={() => setIsModalOpen(false)}></div>
            <div className="bg-white rounded-[2.5rem] shadow-2xl w-full max-w-4xl overflow-hidden animate-fade-in-up relative z-10 border border-white/20 max-h-[90vh] overflow-y-auto">
              {/* Modal Header */}
              <div className="bg-gradient-to-r from-blue-600 to-indigo-700 px-8 py-8 text-white relative h-32 flex items-end">
                <div className="absolute top-6 right-6 flex gap-2">
                    <button onClick={() => setIsModalOpen(false)} className="p-2 bg-white/10 hover:bg-white/20 rounded-full transition-colors text-white">
                      <X size={20} />
                    </button>
                </div>
                <div>
                    <h3 className="text-3xl font-black tracking-tight">Catálogo de Servicios</h3>
                    <p className="text-blue-100 text-xs font-bold uppercase tracking-widest mt-1">Configuración de estudios y honorarios médicos</p>
                </div>
                <div className="absolute -bottom-8 right-8 w-24 h-24 bg-white rounded-3xl shadow-xl flex items-center justify-center text-blue-600 border border-blue-50">
                    <Tag size={40} strokeWidth={2.5} />
                </div>
              </div>

              <form className="p-8 pt-12 grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-6" onSubmit={(e) => { e.preventDefault(); setIsModalOpen(false); }}>
                
                {/* Columna 1: Definición del Servicio */}
                <div className="space-y-6">
                    <div className="space-y-2">
                      <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] ml-1">Nombre del Servicio / Estudio</label>
                      <div className="relative group">
                          <Activity className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-blue-500 transition-colors" size={18} />
                          <input type="text" placeholder="Ej: Consulta Especializada, RX Tórax..." className="w-full pl-12 pr-4 py-4 bg-gray-50 border border-gray-100 rounded-2xl text-sm font-bold text-gray-700 focus:outline-none focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 transition-all" />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                          <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] ml-1">Código Único</label>
                          <input type="text" placeholder="SER-0123" className="w-full px-4 py-4 bg-gray-50 border border-gray-100 rounded-2xl text-sm font-bold text-gray-700 focus:outline-none focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 transition-all font-mono" />
                      </div>
                      <div className="space-y-2">
                          <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] ml-1">Categoría</label>
                          <div className="relative group">
                            <select className="w-full px-4 py-4 bg-gray-50 border border-gray-100 rounded-2xl text-sm font-bold text-gray-700 focus:outline-none focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 transition-all appearance-none cursor-pointer">
                                {categories.slice(1).map(cat => <option key={cat}>{cat}</option>)}
                            </select>
                            <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" size={18} />
                          </div>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] ml-1">Tiempo Estimado</label>
                      <div className="relative group">
                          <Clock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-blue-500 transition-colors" size={18} />
                          <select className="w-full pl-12 pr-4 py-4 bg-gray-50 border border-gray-100 rounded-2xl text-sm font-bold text-gray-700 focus:outline-none focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 transition-all appearance-none cursor-pointer">
                            <option>15 Minutos</option>
                            <option>30 Minutos</option>
                            <option>45 Minutos</option>
                            <option>1 Hora</option>
                            <option>Variable / N/A</option>
                          </select>
                          <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" size={18} />
                      </div>
                    </div>
                </div>

                {/* Columna 2: Tarifas e Impuestos */}
                <div className="space-y-6">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                          <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] ml-1">Precio Base (RD$)</label>
                          <div className="relative group">
                            <DollarSign className="absolute left-4 top-1/2 -translate-y-1/2 text-blue-600" size={18} />
                            <input type="number" placeholder="0.00" className="w-full pl-12 pr-4 py-4 bg-blue-50/30 border border-blue-100 rounded-2xl text-sm font-black text-blue-700 focus:outline-none focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 transition-all" />
                          </div>
                      </div>
                      <div className="space-y-2">
                          <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] ml-1">Grava ITBIS (18%)</label>
                          <select className="w-full px-4 py-4 bg-gray-50 border border-gray-100 rounded-2xl text-sm font-bold text-gray-700 focus:outline-none focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 transition-all appearance-none cursor-pointer">
                            <option>Exento de ITBIS</option>
                            <option>Grava 18% ITBIS</option>
                          </select>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] ml-1">Descripción para el Paciente</label>
                      <textarea rows="3" placeholder="Información adicional sobre el servicio..." className="w-full p-4 bg-gray-50 border border-gray-100 rounded-2xl text-sm font-bold text-gray-700 focus:outline-none focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 transition-all resize-none"></textarea>
                    </div>

                    <div className="flex gap-4 pt-4">
                      <button type="button" onClick={() => setIsModalOpen(false)} className="flex-1 py-4 border-2 border-gray-100 rounded-2xl text-sm font-black text-gray-400 hover:bg-gray-50 transition-all uppercase tracking-widest">
                          Cancelar
                      </button>
                      <button type="submit" className="flex-[2] py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-2xl text-sm font-black shadow-xl shadow-blue-200 hover:shadow-blue-300 transition-all active:scale-95 uppercase tracking-widest">
                          Guardar Servicio
                      </button>
                    </div>
                </div>
              </form>

              <div className="bg-gray-50 px-8 py-4 flex justify-between items-center text-[10px] font-bold text-gray-400 uppercase tracking-widest border-t border-gray-100">
                <span>Punto de Venta Homologado</span>
                <span className="flex items-center gap-1"><div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></div> Tarifarios Sincronizados</span>
              </div>
            </div>
          </div>,
          document.body
        )}

        <div className="flex justify-between items-center mb-6">
          <div>
              <h1 className="text-2xl font-bold text-gray-800">Catálogo de Servicios</h1>
              <p className="text-sm text-gray-500">Gestione los servicios médicos y administrativos ofrecidos.</p>
          </div>
          <button 
            onClick={() => setIsModalOpen(true)}
            className="bg-blue-600 text-white px-6 py-3 rounded-full hover:bg-blue-700 shadow-xl shadow-blue-200 text-sm font-black uppercase tracking-widest flex items-center gap-2 transition-all active:scale-95"
          >
              <Plus size={20} strokeWidth={3} /> Nuevo Servicio
          </button>
        </div>

         <div className="flex flex-col md:flex-row flex-1 gap-6 overflow-hidden">
            {/* Sidebar Categories */}
            <div className="w-full md:w-64 flex-shrink-0 bg-white rounded-2xl shadow-sm border border-gray-100 p-4 h-auto md:h-full overflow-y-auto">
               <h3 className="font-bold text-gray-700 mb-4 px-2">Categorías</h3>
               <div className="space-y-1">
                  {categories.map(cat => (
                     <button
                        key={cat}
                        onClick={() => setActiveCategory(cat)}
                        className={`w-full text-left px-4 py-2.5 rounded-xl text-sm font-medium transition-all ${
                           activeCategory === cat 
                              ? 'bg-blue-50 text-blue-600 shadow-sm' 
                              : 'text-gray-600 hover:bg-gray-50'
                        }`}
                     >
                        {cat}
                     </button>
                  ))}
               </div>
               
               <div className="mt-8 pt-4 border-t border-gray-100 px-2">
                  <button className="w-full py-2 border-2 border-dashed border-gray-200 rounded-xl text-xs font-bold text-gray-400 hover:border-blue-300 hover:text-blue-500 transition-colors flex items-center justify-center gap-2">
                     <Plus size={14} /> Nueva Categoría
                  </button>
               </div>
            </div>

            {/* Main Content */}
            <div className="flex-1 flex flex-col bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
               <div className="p-4 border-b border-gray-100 flex gap-4 items-center bg-gray-50/30">
                  <div className="relative flex-1">
                     <Search size={18} className="absolute left-3 top-2.5 text-gray-400" />
                     <input 
                        type="text" 
                        placeholder="Buscar servicio..." 
                        className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                     />
                  </div>
                  <div className="flex gap-2">
                     <button className="p-2 border border-gray-200 rounded-lg hover:bg-gray-50 text-gray-600">
                        <Filter size={18} />
                     </button>
                     <button className="p-2 border border-gray-200 rounded-lg hover:bg-gray-50 text-gray-600">
                        <MoreHorizontal size={18} />
                     </button>
                  </div>
               </div>

               <div className="flex-1 overflow-y-auto">
                  <table className="w-full text-left text-sm">
                     <thead className="bg-[#F8FAFC] text-gray-500 font-bold border-b border-gray-100 uppercase text-[10px] tracking-widest sticky top-0">
                        <tr>
                           <th className="px-6 py-3">Código</th>
                           <th className="px-6 py-3">Nombre del Servicio</th>
                           <th className="px-6 py-3">Categoría</th>
                           <th className="px-6 py-3 text-right">Precio Base</th>
                           <th className="px-6 py-3 text-center">ITBIS</th>
                           <th className="px-6 py-3 text-right">Acciones</th>
                        </tr>
                     </thead>
                     <tbody className="divide-y divide-gray-50">
                        {filteredServices.map((service, idx) => (
                           <tr key={idx} className="hover:bg-blue-50/30 transition-colors group">
                              <td className="px-6 py-4 font-mono text-xs text-gray-500">{service.code}</td>
                              <td className="px-6 py-4 font-bold text-gray-700">{service.name}</td>
                              <td className="px-6 py-4">
                                 <span className="inline-flex items-center gap-1 px-2 py-1 bg-gray-100 rounded text-xs text-gray-600">
                                    <Tag size={10} /> {service.category}
                                 </span>
                              </td>
                              <td className="px-6 py-4 text-right font-bold text-gray-800 font-mono">
                                 RD$ {service.price.toLocaleString()}
                              </td>
                              <td className="px-6 py-4 text-center">
                                 {service.tax ? (
                                    <span className="text-xs font-bold text-green-600 bg-green-50 px-2 py-1 rounded">Sí</span>
                                 ) : (
                                    <span className="text-xs font-bold text-gray-400 bg-gray-50 px-2 py-1 rounded">No</span>
                                 )}
                              </td>
                              <td className="px-6 py-4 text-right">
                                 <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                    <button className="p-1.5 hover:bg-blue-100 text-blue-600 rounded">
                                       <Edit size={16} />
                                    </button>
                                    <button className="p-1.5 hover:bg-red-100 text-red-600 rounded">
                                       <Trash2 size={16} />
                                    </button>
                                 </div>
                              </td>
                           </tr>
                        ))}
                     </tbody>
                  </table>
               </div>
               <div className="p-4 border-t border-gray-100 bg-gray-50 text-xs text-gray-500 flex justify-between items-center">
                  <span>Mostrando {filteredServices.length} servicios</span>
                  <div className="flex gap-2">
                     <button className="px-3 py-1 bg-white border border-gray-200 rounded hover:bg-gray-50">Anterior</button>
                     <button className="px-3 py-1 bg-white border border-gray-200 rounded hover:bg-gray-50">Siguiente</button>
                  </div>
               </div>
            </div>
         </div>
      </div>
   );
};

export default ConfigServicios;
