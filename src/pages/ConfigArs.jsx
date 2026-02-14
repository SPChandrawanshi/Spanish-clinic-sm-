import React from 'react';
import { Plus, Search, ShieldCheck, MoreVertical, Edit2, Trash2 } from 'lucide-react';

const ConfigArs = () => {
   const arsList = [
      { id: 1, name: 'ARS Humano', rnc: '1-01-12345-6', type: 'Privada', status: 'Activo', lastUpdate: '10 Feb 2026', logo: 'H' },
      { id: 2, name: 'ARS Universal', rnc: '1-02-12345-6', type: 'Privada', status: 'Activo', lastUpdate: '15 Ene 2026', logo: 'U' },
      { id: 3, name: 'SeNaSa Contributivo', rnc: '1-03-12345-6', type: 'Pública', status: 'Activo', lastUpdate: '01 Feb 2026', logo: 'S' },
      { id: 4, name: 'SeNaSa Subsidiado', rnc: '1-03-12345-6', type: 'Pública', status: 'Inactivo', lastUpdate: '12 Dic 2025', logo: 'S' },
      { id: 5, name: 'ARS Palic', rnc: '1-04-12345-6', type: 'Privada', status: 'Activo', lastUpdate: '20 Ene 2026', logo: 'P' },
      { id: 6, name: 'ARS Monumental', rnc: '1-05-12345-6', type: 'Privada', status: 'Activo', lastUpdate: '11 Feb 2026', logo: 'M' },
   ];

   return (
      <div className="space-y-6 animate-fade-in">
         <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div>
               <h1 className="text-2xl font-bold text-gray-800">Administración de ARS</h1>
               <p className="text-sm text-gray-500">Configure las Administradoras de Riesgos de Salud aceptadas en el centro.</p>
            </div>
            <button onClick={() => alert('Abriendo formulario de nueva ARS...')} className="bg-blue-600 text-white px-5 py-2.5 rounded-xl text-sm font-bold flex items-center gap-2 hover:bg-blue-700 shadow-lg shadow-blue-200 transition-all">
               <Plus size={18} /> Nueva ARS
            </button>
         </div>

         {/* Filters Bar */}
         <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 flex flex-col sm:flex-row gap-4 justify-between items-center">
            <div className="relative w-full sm:w-96">
               <Search size={18} className="absolute left-3 top-2.5 text-gray-400" />
               <input 
                  type="text" 
                  placeholder="Buscar ARS por nombre o RNC..." 
                  className="w-full pl-10 pr-4 py-2 bg-gray-50 border-none rounded-xl text-sm focus:ring-2 focus:ring-blue-500 outline-none" 
               />
            </div>
            <div className="flex items-center gap-3 w-full sm:w-auto overflow-x-auto pb-1 sm:pb-0">
               <span className="text-xs font-bold text-gray-500 uppercase whitespace-nowrap">Filtrar por:</span>
               <button onClick={() => alert('Filtrando: Todas')} className="px-3 py-1.5 bg-blue-100 text-blue-700 rounded-lg text-xs font-bold whitespace-nowrap">Todas</button>
               <button onClick={() => alert('Filtrando: Activas')} className="px-3 py-1.5 hover:bg-gray-100 text-gray-600 rounded-lg text-xs font-bold whitespace-nowrap">Activas</button>
               <button onClick={() => alert('Filtrando: Inactivas')} className="px-3 py-1.5 hover:bg-gray-100 text-gray-600 rounded-lg text-xs font-bold whitespace-nowrap">Inactivas</button>
            </div>
         </div>

         {/* Grid Layout */}
         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {arsList.map((ars) => (
               <div key={ars.id} className="bg-white rounded-2xl border border-gray-100 p-5 hover:shadow-lg hover:shadow-blue-500/5 hover:-translate-y-1 transition-all duration-300 group">
                  <div className="flex justify-between items-start mb-4">
                     <div className={`w-12 h-12 rounded-xl flex items-center justify-center font-black text-xl text-white shadow-md ${
                        ars.name.includes('Humano') ? 'bg-blue-500' :
                        ars.name.includes('Universal') ? 'bg-amber-500' :
                        ars.name.includes('SeNaSa') ? 'bg-green-500' :
                        'bg-purple-500'
                     }`}>
                        {ars.logo}
                     </div>
                     <div className="relative">
                        <button onClick={() => alert('Opciones adicionales...')} className="text-gray-400 hover:text-gray-600 p-1 rounded-full hover:bg-gray-50">
                           <MoreVertical size={18} />
                        </button>
                     </div>
                  </div>
                  
                  <h3 className="font-bold text-gray-800 text-lg mb-1">{ars.name}</h3>
                  <div className="flex items-center gap-2 mb-4">
                     <span className="text-xs text-gray-500 bg-gray-50 px-2 py-0.5 rounded border border-gray-100">RNC: {ars.rnc}</span>
                     <span className={`text-[10px] uppercase font-bold px-2 py-0.5 rounded ${
                        ars.status === 'Activo' ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-600'
                     }`}>
                        {ars.status}
                     </span>
                  </div>

                  <div className="space-y-3 border-t border-gray-50 pt-4">
                     <div className="flex justify-between text-sm">
                        <span className="text-gray-500">Tipo</span>
                        <span className="font-medium text-gray-700">{ars.type}</span>
                     </div>
                     <div className="flex justify-between text-sm">
                        <span className="text-gray-500">Actualizado</span>
                        <span className="font-medium text-gray-700">{ars.lastUpdate}</span>
                     </div>
                  </div>

                  <div className="mt-4 pt-4 border-t border-gray-50 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                     <button onClick={() => alert(`Editando ${ars.name}...`)} className="flex-1 bg-gray-50 hover:bg-gray-100 text-gray-700 py-2 rounded-lg text-xs font-bold flex items-center justify-center gap-2">
                        <Edit2 size={14} /> Editar
                     </button>
                     <button onClick={() => alert(`Eliminando ${ars.name}...`)} className="bg-red-50 hover:bg-red-100 text-red-600 p-2 rounded-lg">
                        <Trash2 size={16} />
                     </button>
                  </div>
               </div>
            ))}
            
            {/* Add New Card Dummy */}
            <div onClick={() => alert('Abriendo formulario de nueva ARS...')} className="bg-gray-50 rounded-2xl border-2 border-dashed border-gray-200 p-5 flex flex-col items-center justify-center text-gray-400 hover:border-blue-300 hover:bg-blue-50/50 hover:text-blue-500 transition-all cursor-pointer min-h-[250px]">
               <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mb-3 shadow-sm">
                  <Plus size={32} />
               </div>
               <span className="font-bold">Agregar Nueva ARS</span>
            </div>
         </div>
      </div>
   );
};

export default ConfigArs;
