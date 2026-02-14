import React from 'react';
import { Save, Globe, Calendar, CreditCard, Lock, Settings } from 'lucide-react';

const ConfigParametrosFinancieros = () => {
   return (
      <div className="space-y-6 animate-fade-in">
         <div className="flex justify-between items-center">
            <div>
               <h1 className="text-2xl font-bold text-gray-800">Parámetros Financieros</h1>
               <p className="text-sm text-gray-500">Configuración global del módulo contable y financiero.</p>
            </div>
            <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-xl font-bold flex items-center gap-2 shadow-lg shadow-blue-200 transition-all">
               <Save size={18} /> Guardar Configuración
            </button>
         </div>

         <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="flex flex-col md:flex-row h-full min-h-[500px]">
               {/* Sidebar Tabs */}
               <div className="w-full md:w-64 bg-gray-50/50 border-r border-gray-100 p-4">
                  <nav className="space-y-1">
                     <button className="w-full flex items-center gap-3 px-4 py-3 bg-white text-blue-600 shadow-sm rounded-xl font-bold text-sm">
                        <Globe size={18} /> Monedas y Tasa
                     </button>
                     <button className="w-full flex items-center gap-3 px-4 py-3 text-gray-600 hover:bg-white hover:text-gray-900 rounded-xl font-medium text-sm transition-colors">
                        <Calendar size={18} /> Periodos Fiscales
                     </button>
                     <button className="w-full flex items-center gap-3 px-4 py-3 text-gray-600 hover:bg-white hover:text-gray-900 rounded-xl font-medium text-sm transition-colors">
                        <CreditCard size={18} /> Cuentas Predeterminadas
                     </button>
                     <button className="w-full flex items-center gap-3 px-4 py-3 text-gray-600 hover:bg-white hover:text-gray-900 rounded-xl font-medium text-sm transition-colors">
                        <Lock size={18} /> Cierre y Seguridad
                     </button>
                  </nav>
               </div>

               {/* Content Area */}
               <div className="flex-1 p-8">
                  <div className="max-w-2xl space-y-8">
                     <section>
                        <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
                           <Globe className="text-blue-500" size={20} /> Moneda Principal
                        </h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                           <div className="space-y-2">
                              <label className="text-xs font-bold text-gray-500 uppercase">Moneda Base</label>
                              <select className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 focus:bg-white focus:ring-2 focus:ring-blue-500 outline-none transition-all">
                                 <option>Peso Dominicano (DOP)</option>
                                 <option>Dólar Estadounidense (USD)</option>
                              </select>
                           </div>
                           <div className="space-y-2">
                              <label className="text-xs font-bold text-gray-500 uppercase">Símbolo</label>
                              <input type="text" defaultValue="RD$" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 outline-none" />
                           </div>
                        </div>
                     </section>

                     <section className="pt-6 border-t border-gray-100">
                        <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
                           <Settings className="text-green-500" size={20} /> Impuestos (ITBIS)
                        </h3>
                        <div className="space-y-4">
                           <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl border border-gray-100">
                              <div>
                                 <span className="font-bold text-gray-700 block">ITBIS General (18%)</span>
                                 <span className="text-xs text-gray-500">Impuesto predeterminado a la transferencia de bienes y servicios.</span>
                              </div>
                              <div className="relative inline-block w-12 h-6 transition duration-200 ease-in-out bg-green-500 rounded-full cursor-pointer">
                                 <span className="absolute left-6 top-1 bg-white w-4 h-4 rounded-full shadow-sm transition-all"></span>
                              </div>
                           </div>
                           
                           <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl border border-gray-100">
                              <div>
                                 <span className="font-bold text-gray-700 block">ITBIS Reducido (16%)</span>
                                 <span className="text-xs text-gray-500">Para ciertos productos básicos o servicios especiales.</span>
                              </div>
                              <div className="relative inline-block w-12 h-6 transition duration-200 ease-in-out bg-gray-200 rounded-full cursor-pointer">
                                 <span className="absolute left-1 top-1 bg-white w-4 h-4 rounded-full shadow-sm transition-all"></span>
                              </div>
                           </div>
                        </div>
                     </section>

                     <section className="pt-6 border-t border-gray-100">
                        <div className="bg-blue-50 border border-blue-100 p-4 rounded-xl flex gap-3">
                           <div className="p-2 bg-blue-100 text-blue-600 rounded-lg h-fit">
                              <Lock size={20} />
                           </div>
                           <div>
                              <h4 className="font-bold text-blue-800 text-sm">Bloqueo de Periodos</h4>
                              <p className="text-xs text-blue-600 mt-1 mb-2">Configure la fecha límite para editar transacciones pasadas.</p>
                              <input type="date" className="px-3 py-1.5 border border-blue-200 rounded-lg text-sm text-gray-600 focus:outline-none focus:border-blue-500" />
                           </div>
                        </div>
                     </section>
                  </div>
               </div>
            </div>
         </div>
      </div>
   );
};

export default ConfigParametrosFinancieros;
