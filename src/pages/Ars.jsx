import React, { useState } from 'react';
import { Activity, FileText, CheckCircle, XCircle, Search, Filter, Download, Plus, X, Save } from 'lucide-react';

const KPICard = ({ title, value, icon: Icon, color }) => (
  <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center justify-between hover:shadow-md transition-shadow">
    <div>
      <p className="text-sm font-medium text-gray-500 uppercase tracking-wider">{title}</p>
      <h3 className="text-2xl font-black text-gray-800 mt-1">{value}</h3>
    </div>
    <div className={`p-3 rounded-xl ${color} shadow-lg shadow-current/20`}>
      <Icon size={24} className="text-white" />
    </div>
  </div>
);

const Ars = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="space-y-6 animate-fade-in relative">
      {/* Modal Crear ARS */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-gray-900/60 backdrop-blur-md transition-opacity" onClick={() => setIsModalOpen(false)}></div>
          <div className="bg-white rounded-[2.5rem] shadow-2xl w-full max-w-4xl overflow-hidden animate-fade-in-up relative z-10 border border-white/20">
            {/* Modal Header */}
            <div className="bg-gradient-to-r from-blue-600 to-indigo-700 px-8 py-8 text-white relative h-32 flex items-end">
               <div className="absolute top-6 right-6 flex gap-2">
                  <button onClick={() => setIsModalOpen(false)} className="p-2 bg-white/10 hover:bg-white/20 rounded-full transition-colors text-white">
                    <X size={20} />
                  </button>
               </div>
               <div>
                  <h3 className="text-3xl font-black tracking-tight">Registro de ARS</h3>
                  <p className="text-blue-100 text-xs font-bold uppercase tracking-widest mt-1">Configuración de nuevo proveedor de seguros</p>
               </div>
               <div className="absolute -bottom-8 right-8 w-24 h-24 bg-white rounded-3xl shadow-xl flex items-center justify-center text-blue-600 border border-blue-50">
                  <Activity size={40} strokeWidth={2.5} />
               </div>
            </div>

            <form className="p-8 pt-12 grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-6" onSubmit={(e) => { e.preventDefault(); setIsModalOpen(false); }}>
               
               {/* Columna 1: Identificación y Fiscal */}
               <div className="space-y-6">
                  <div className="space-y-2">
                     <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] ml-1">Nombre Comercial de la ARS</label>
                     <div className="relative group">
                        <Activity className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-blue-500 transition-colors" size={18} />
                        <input type="text" placeholder="Ej: ARS Humano, Senasa..." className="w-full pl-12 pr-4 py-4 bg-gray-50 border border-gray-100 rounded-2xl text-sm font-bold text-gray-700 focus:outline-none focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 transition-all font-sans" />
                     </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                     <div className="space-y-2">
                        <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] ml-1">RNC Institucional</label>
                        <input type="text" placeholder="101-01234-5" className="w-full px-4 py-4 bg-gray-50 border border-gray-100 rounded-2xl text-sm font-bold text-gray-700 focus:outline-none focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 transition-all" />
                     </div>
                     <div className="space-y-2">
                        <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] ml-1">Código Único</label>
                        <input type="text" placeholder="ARS-9900" className="w-full px-4 py-4 bg-gray-50 border border-gray-100 rounded-2xl text-sm font-bold text-gray-700 focus:outline-none focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 transition-all" />
                     </div>
                  </div>

                  <div className="space-y-2">
                     <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] ml-1">Tarifario Base Aplicable</label>
                     <div className="relative group">
                        <FileText className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                        <select className="w-full pl-12 pr-4 py-4 bg-gray-50 border border-gray-100 rounded-2xl text-sm font-bold text-gray-700 focus:outline-none focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 transition-all appearance-none cursor-pointer">
                           <option>Tarifario General 2024</option>
                           <option>Tarifario Especializado</option>
                           <option>Tarifario Premium / VIP</option>
                        </select>
                        <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" size={18} />
                     </div>
                  </div>
               </div>

               {/* Columna 2: Contacto y Operación */}
               <div className="space-y-6">
                  <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] ml-1">Teléfono Reclamaciones</label>
                        <input type="tel" placeholder="809-555-0000" className="w-full px-4 py-4 bg-gray-50 border border-gray-100 rounded-2xl text-sm font-bold text-gray-700 focus:outline-none focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 transition-all" />
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] ml-1">Estado de Operación</label>
                        <select className="w-full px-4 py-4 bg-green-50/30 border border-green-100 rounded-2xl text-sm font-black text-green-700 focus:outline-none focus:ring-4 focus:ring-green-500/10 focus:border-green-500 transition-all appearance-none cursor-pointer">
                           <option>Activo</option>
                           <option>Inactivo / Suspendido</option>
                           <option>En Revisión Legal</option>
                        </select>
                      </div>
                  </div>

                  <div className="space-y-2">
                     <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] ml-1">Sitio Web / Portal Reclamaciones</label>
                     <input type="url" placeholder="https://reclamaciones.ars.com" className="w-full px-4 py-4 bg-gray-50 border border-gray-100 rounded-2xl text-sm font-bold text-gray-700 focus:outline-none focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 transition-all" />
                  </div>

                  <div className="flex gap-4 pt-4">
                     <button type="button" onClick={() => setIsModalOpen(false)} className="flex-1 py-4 border-2 border-gray-100 rounded-2xl text-sm font-black text-gray-400 hover:bg-gray-50 transition-all uppercase tracking-widest">
                        Cancelar
                     </button>
                     <button type="submit" className="flex-[2] py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-2xl text-sm font-black shadow-xl shadow-blue-200 hover:shadow-blue-300 transition-all active:scale-95 uppercase tracking-widest">
                        Registrar ARS
                     </button>
                  </div>
               </div>
            </form>

            <div className="bg-gray-50 px-8 py-4 flex justify-between items-center text-[10px] font-bold text-gray-400 uppercase tracking-widest border-t border-gray-100">
               <span>Integración SSS-1 (Superintendencia)</span>
               <span className="flex items-center gap-1"><div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div> Canal de Datos Activo</span>
            </div>
          </div>
        </div>
      )}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
           <h1 className="text-2xl font-bold text-gray-800">Gestión de ARS / Seguros</h1>
           <p className="text-gray-500 text-sm">Administre catálogos de seguros, tarifarios y reclamaciones.</p>
        </div>
        <div className="flex gap-2">
            <button onClick={() => setIsModalOpen(true)} className="bg-blue-600 text-white px-5 py-2.5 rounded-full hover:bg-blue-700 shadow-lg shadow-blue-200 text-sm font-bold flex items-center gap-2 transition-all">
                <Plus size={18} />
                Crear ARS
            </button>
            <button onClick={() => alert('Generando reportes de ARS...')} className="bg-white border border-gray-200 text-gray-600 px-5 py-2.5 rounded-full hover:bg-gray-50 text-sm font-bold flex items-center gap-2 transition-all">
                <Download size={18} />
                Reportes
            </button>
        </div>
      </div>

      {/* Tarjetas de Indicadores (KPIs) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <KPICard title="Total Reclamaciones" value="1,240" icon={Activity} color="bg-blue-500" />
        <KPICard title="Pendientes de Aprobación" value="45" icon={FileText} color="bg-amber-500" />
        <KPICard title="Aprobadas / Pagadas" value="1,150" icon={CheckCircle} color="bg-green-500" />
        <KPICard title="Rechazadas" value="45" icon={XCircle} color="bg-red-500" />
      </div>

      {/* Catálogo ARS y Reclamaciones Recientes */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
         {/* Lista de ARS */}
         <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="p-4 border-b border-gray-100 font-bold text-gray-800 bg-gray-50/50">Proveedores ARS</div>
            <div className="divide-y divide-gray-100">
               {[
                  { name: 'ARS Humano', color: 'bg-blue-100 text-blue-700', percentage: '45%' },
                  { name: 'Seguros Universal', color: 'bg-amber-100 text-amber-700', percentage: '25%' },
                  { name: 'Senasa Contributivo', color: 'bg-green-100 text-green-700', percentage: '20%' },
                  { name: 'Mapfre Salud', color: 'bg-red-100 text-red-700', percentage: '10%' },
               ].map((ars, idx) => (
                  <div key={idx} className="p-4 flex items-center justify-between hover:bg-blue-50/30 cursor-pointer transition-colors group">
                     <div className="flex items-center gap-3">
                        <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-bold text-sm ${ars.color} shadow-sm group-hover:scale-110 transition-transform`}>
                           {ars.name.charAt(0)}
                        </div>
                        <span className="text-sm font-bold text-gray-700">{ars.name}</span>
                     </div>
                     <span className="text-xs font-black text-gray-500 bg-gray-100 px-2 py-1 rounded-md">{ars.percentage}</span>
                  </div>
               ))}
            </div>
            <div className="p-4 text-center border-t border-gray-100">
               <button className="text-sm text-blue-600 font-bold hover:underline transition-all">Ver Todos los Proveedores</button>
            </div>
         </div>

         {/* Tabla de Reclamaciones */}
         <div className="lg:col-span-2 bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="p-4 border-b border-gray-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-gray-50/50">
               <h3 className="font-bold text-gray-800">Reclamaciones Recientes</h3>
               <div className="flex gap-2">
                  <div className="relative">
                     <Search size={16} className="absolute left-3 top-2.5 text-gray-400" />
                     <input type="text" placeholder="Buscar reclamación..." className="pl-10 pr-4 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 w-full sm:w-auto bg-white transition-all" />
                  </div>
                  <button className="p-2 border border-gray-200 rounded-xl hover:bg-gray-50 text-gray-500 transition-colors">
                     <Filter size={18} />
                  </button>
               </div>
            </div>
            <div className="overflow-x-auto">
               <table className="w-full text-sm text-left">
                  <thead className="bg-[#F8FAFC] text-gray-500 border-b border-gray-100 uppercase text-[10px] font-bold tracking-widest">
                     <tr>
                        <th className="px-6 py-4">ID Reclamación</th>
                        <th className="px-6 py-4">Proveedor</th>
                        <th className="px-4 py-4">Paciente</th>
                        <th className="px-6 py-4 text-right">Monto</th>
                        <th className="px-6 py-4 text-center">Estado</th>
                     </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                     {[
                        { id: 'CLM-8832', ars: 'Humano', patient: 'Maria Rodriguez', amount: 'RD$ 4,500', status: 'Aprobado', color: 'green' },
                        { id: 'CLM-8833', ars: 'Senasa', patient: 'Jose Perez', amount: 'RD$ 2,200', status: 'Pendiente', color: 'amber' },
                        { id: 'CLM-8834', ars: 'Universal', patient: 'Ana Gomez', amount: 'RD$ 8,000', status: 'Rechazado', color: 'red' },
                        { id: 'CLM-8835', ars: 'Humano', patient: 'Luis Torres', amount: 'RD$ 1,500', status: 'Aprobado', color: 'green' },
                        { id: 'CLM-8836', ars: 'Mapfre', patient: 'Carlos Ruiz', amount: 'RD$ 3,100', status: 'Pendiente', color: 'amber' },
                     ].map((claim, idx) => (
                        <tr key={idx} className="hover:bg-blue-50/20 transition-colors group">
                           <td className="px-6 py-4 font-bold text-gray-800 group-hover:text-blue-600">#{claim.id}</td>
                           <td className="px-6 py-4 text-gray-600 font-medium">{claim.ars}</td>
                           <td className="px-4 py-4 text-gray-600 font-medium">{claim.patient}</td>
                           <td className="px-6 py-4 font-black text-gray-800 text-right">{claim.amount}</td>
                           <td className="px-6 py-4">
                              <div className="flex justify-center">
                                 <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-tighter border ${
                                    claim.color === 'green' ? 'bg-green-50 text-green-700 border-green-100' :
                                    claim.color === 'amber' ? 'bg-amber-50 text-amber-700 border-amber-100' :
                                    'bg-red-50 text-red-700 border-red-100'
                                 }`}>
                                    {claim.status}
                                 </span>
                              </div>
                           </td>
                        </tr>
                     ))}
                  </tbody>
               </table>
            </div>
         </div>
      </div>
    </div>
  );
};

export default Ars;
