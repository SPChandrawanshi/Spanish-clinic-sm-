import React from 'react';
import { Package, Archive, Tag, Search, Filter, MoreVertical, PlusCircle } from 'lucide-react';

const OtrosActivos = () => {
  const assets = [
    { name: 'Licencias Software Microsoft', cat: 'Intangible', val: 'RD$ 450,000', loc: 'N/A', status: 'Activo', date: 'Ene 2024' },
    { name: 'Generador Eléctrico Auxiliar', cat: 'Maquinaria', val: 'RD$ 1,200,000', loc: 'Patio Trasero', status: 'Mantenimiento', date: 'Feb 2023' },
    { name: 'Sistema de Cámaras CCTV', cat: 'Seguridad', val: 'RD$ 350,000', loc: 'Todo el Edificio', status: 'Activo', date: 'Mar 2022' },
    { name: 'Decoración y Obras de Arte', cat: 'Mobiliario', val: 'RD$ 125,000', loc: 'Recepción', status: 'Activo', date: 'Abr 2021' },
    { name: 'Vehículo Camioneta Toyota', cat: 'Transporte', val: 'RD$ 2,500,000', loc: 'Estacionamiento', status: 'Uso Diario', date: 'Jul 2023' },
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Otros Activos</h1>
          <p className="text-sm text-gray-500">Gestión de activos intangibles y diversos.</p>
        </div>
        <button className="bg-blue-600 text-white px-5 py-2.5 rounded-full hover:bg-blue-700 shadow-lg shadow-blue-200 text-sm font-bold flex items-center gap-2 transition-all w-full sm:w-auto justify-center">
          <PlusCircle size={18} /> Registrar Activo
        </button>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        {/* Filters */}
        <div className="p-4 border-b border-gray-100 flex flex-col md:flex-row gap-4 justify-between items-center bg-gray-50/50">
           <div className="relative w-full md:w-96">
             <Search size={18} className="absolute left-3 top-2.5 text-gray-400" />
             <input type="text" placeholder="Buscar activos..." className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white" />
           </div>
           <button className="px-4 py-2 bg-white border border-gray-200 text-gray-600 rounded-xl text-sm font-bold flex items-center gap-2 hover:bg-gray-50 transition-colors w-full md:w-auto justify-center">
              <Filter size={16} /> Filtros
           </button>
        </div>

        {/* Desktop Table */}
        <div className="hidden md:block">
          <table className="w-full text-left">
             <thead className="bg-gray-50 text-gray-500 text-xs font-bold uppercase tracking-wider">
                <tr>
                   <th className="px-6 py-4">Activo</th>
                   <th className="px-6 py-4">Categoría</th>
                   <th className="px-6 py-4">Valor Actual</th>
                   <th className="px-6 py-4">Ubicación</th>
                   <th className="px-6 py-4 text-center">Estado</th>
                   <th className="px-6 py-4 text-center">Acción</th>
                </tr>
             </thead>
             <tbody className="divide-y divide-gray-50">
                {assets.map((item, idx) => (
                   <tr key={idx} className="hover:bg-blue-50/50 transition-colors">
                      <td className="px-6 py-4">
                         <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center">
                               <Package size={20} />
                            </div>
                            <div>
                               <p className="font-bold text-gray-800 text-sm">{item.name}</p>
                               <p className="text-xs text-gray-400">{item.date}</p>
                            </div>
                         </div>
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-600">
                         <div className="flex items-center gap-2">
                            <Tag size={16} className="text-gray-400" /> {item.cat}
                         </div>
                      </td>
                      <td className="px-6 py-4 font-black text-gray-800 text-sm">{item.val}</td>
                      <td className="px-6 py-4 text-sm text-gray-500">{item.loc}</td>
                      <td className="px-6 py-4 text-center">
                         <span className={`px-2 py-1 rounded-full text-[10px] font-bold uppercase tracking-wide ${
                            item.status === 'Activo' ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'
                         }`}>
                            {item.status}
                         </span>
                      </td>
                      <td className="px-6 py-4 text-center">
                         <button className="text-gray-400 hover:text-blue-600 p-2 hover:bg-blue-50 rounded-lg transition-colors">
                            <MoreVertical size={18} />
                         </button>
                      </td>
                   </tr>
                ))}
             </tbody>
          </table>
        </div>

        {/* Mobile Card View */}
        <div className="md:hidden p-4 space-y-4">
           {assets.map((item, idx) => (
              <div key={idx} className="bg-white border border-gray-100 rounded-2xl p-4 shadow-sm relative overflow-hidden">
                 <div className="flex justify-between items-start mb-3">
                    <div className="flex items-center gap-3">
                       <div className="w-10 h-10 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center flex-shrink-0">
                          <Package size={20} />
                       </div>
                       <div>
                          <h3 className="font-bold text-gray-800 text-sm line-clamp-1">{item.name}</h3>
                          <span className={`inline-block mt-1 px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wide ${
                             item.status === 'Activo' ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'
                          }`}>
                             {item.status}
                          </span>
                       </div>
                    </div>
                    <button className="text-gray-400"><MoreVertical size={18} /></button>
                 </div>
                 
                 <div className="grid grid-cols-2 gap-3 pt-3 border-t border-gray-50 text-xs">
                    <div>
                       <p className="text-gray-400 font-bold uppercase tracking-wider mb-0.5">Categoría</p>
                       <p className="font-medium text-gray-700 flex items-center gap-1">
                          <Tag size={12} /> {item.cat}
                       </p>
                    </div>
                    <div>
                       <p className="text-gray-400 font-bold uppercase tracking-wider mb-0.5">Valor</p>
                       <p className="font-black text-gray-800 text-sm">{item.val}</p>
                    </div>
                    <div className="col-span-2">
                       <p className="text-gray-400 font-bold uppercase tracking-wider mb-0.5">Ubicación</p>
                       <p className="font-medium text-gray-700 flex items-center gap-1">
                          <Archive size={12} /> {item.loc}
                       </p>
                    </div>
                 </div>
              </div>
           ))}
        </div>
      </div>
    </div>
  );
};

export default OtrosActivos;
