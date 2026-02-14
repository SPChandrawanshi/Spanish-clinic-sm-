import React from 'react';
import { Plus, Tag, ChevronRight, Folder, FileText, ChevronDown } from 'lucide-react';

const ConfigCategoriasGastos = () => {
   const categories = [
      {
         id: 1, name: 'Gastos Operativos', total: 'RD$ 1,250,000', subcategories: [
            { id: 11, name: 'Suministros Médicos', budget: 'RD$ 500,000' },
            { id: 12, name: 'Mantenimiento Equipos', budget: 'RD$ 250,000' },
            { id: 13, name: 'Limpieza y Desechos', budget: 'RD$ 150,000' },
         ]
      },
      {
         id: 2, name: 'Nómina y Personal', total: 'RD$ 3,400,000', subcategories: [
            { id: 21, name: 'Salarios Fijos', budget: 'RD$ 2,500,000' },
            { id: 22, name: 'Comisiones Médicas', budget: 'RD$ 800,000' },
            { id: 23, name: 'Beneficios', budget: 'RD$ 100,000' },
         ]
      },
      {
         id: 3, name: 'Servicios Básicos', total: 'RD$ 350,000', subcategories: [
            { id: 31, name: 'Energía Eléctrica', budget: 'RD$ 200,000' },
            { id: 32, name: 'Agua y Basura', budget: 'RD$ 50,000' },
            { id: 33, name: 'Telecomunicaciones', budget: 'RD$ 100,000' },
         ]
      },
      {
         id: 4, name: 'Marketing y Publicidad', total: 'RD$ 150,000', subcategories: [],
      }
   ];

   return (
      <div className="space-y-6 animate-fade-in">
         <div className="flex justify-between items-center">
            <div>
               <h1 className="text-2xl font-bold text-gray-800">Categorías de Gastos</h1>
               <p className="text-sm text-gray-500">Clasificación para el control presupuestario y reportes financieros.</p>
            </div>
            <button onClick={() => alert('Creando nueva categoría de gastos...')} className="bg-blue-600 text-white px-5 py-2.5 rounded-xl text-sm font-bold flex items-center gap-2 hover:bg-blue-700 shadow-lg shadow-blue-200 transition-all">
               <Plus size={18} /> Nueva Categoría
            </button>
         </div>

         <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
               <div className="p-4 border-b border-gray-100 bg-gray-50/50 flex justify-between items-center">
                  <h3 className="font-bold text-gray-700">Estructura de Cuentas</h3>
                  <button onClick={() => alert('Expandiendo todas las categorías...')} className="text-xs text-blue-600 font-bold hover:underline">Expandir Todo</button>
               </div>
               <div className="p-2">
                  {categories.map((cat) => (
                     <div key={cat.id} className="mb-2">
                        <div className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-xl cursor-pointer group transition-colors">
                           <div className="flex items-center gap-3">
                              <button onClick={() => alert('Alternar categoría...')} className="p-1 text-gray-400 hover:text-gray-600 rounded">
                                 {cat.subcategories && cat.subcategories.length > 0 ? <ChevronDown size={16} /> : <div className="w-4" />}
                              </button>
                              <div className="w-8 h-8 rounded-lg bg-blue-100 text-blue-600 flex items-center justify-center">
                                 <Folder size={16} />
                              </div>
                              <span className="font-bold text-gray-700 text-sm">{cat.name}</span>
                              <span className="text-xs text-gray-400 bg-gray-100 px-2 rounded-full hidden group-hover:inline-block">
                                 {cat.subcategories.length} sub-cuentas
                              </span>
                           </div>
                           <span className="font-mono text-xs font-medium text-gray-500">{cat.total}</span>
                        </div>
                        
                        {cat.subcategories.length > 0 && (
                           <div className="ml-14 space-y-1 mt-1 border-l-2 border-gray-100 pl-2">
                              {cat.subcategories.map((sub) => (
                                 <div key={sub.id} className="flex items-center justify-between p-2 hover:bg-gray-50 rounded-lg group/sub">
                                    <div className="flex items-center gap-2">
                                       <FileText size={14} className="text-gray-400" />
                                       <span className="text-sm text-gray-600">{sub.name}</span>
                                    </div>
                                    <span className="font-mono text-xs text-gray-400 opacity-0 group-hover/sub:opacity-100 transition-opacity">
                                       presupuesto: {sub.budget}
                                    </span>
                                 </div>
                              ))}
                              <button onClick={() => alert('Agregando sub-categoría...')} className="flex items-center gap-2 text-xs text-blue-500 font-bold p-2 hover:bg-blue-50 rounded-lg w-full text-left mt-1">
                                 <Plus size={14} /> Agregar Sub-categoría
                              </button>
                           </div>
                        )}
                     </div>
                  ))}
               </div>
            </div>

            <div className="space-y-6">
               <div className="bg-gradient-to-br from-indigo-600 to-purple-700 rounded-2xl p-6 text-white shadow-xl">
                  <h3 className="text-xl font-bold mb-2">Análisis de Distribución</h3>
                  <p className="text-indigo-100 text-sm mb-6">Visualización de gastos por categoría principal este mes.</p>
                  
                  <div className="space-y-4">
                     {categories.map((cat, idx) => (
                        <div key={idx}>
                           <div className="flex justify-between text-xs font-medium mb-1">
                              <span>{cat.name}</span>
                              <span>{Math.floor(Math.random() * 40 + 10)}%</span>
                           </div>
                           <div className="w-full bg-white/20 rounded-full h-1.5">
                              <div className="bg-white h-1.5 rounded-full" style={{ width: `${Math.floor(Math.random() * 40 + 10)}%` }}></div>
                           </div>
                        </div>
                     ))}
                  </div>
               </div>

               <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                  <div className="flex items-start gap-4">
                     <div className="p-3 bg-orange-100 text-orange-600 rounded-xl">
                        <Tag size={24} />
                     </div>
                     <div>
                        <h4 className="font-bold text-gray-800">Etiquetas de Rastreo</h4>
                        <p className="text-xs text-gray-500 mt-1 mb-3">Las etiquetas permiten agrupar gastos transversalmente a través de categorías.</p>
                        <div className="flex flex-wrap gap-2">
                           {['COVID-19', 'Proyecto Expansión', 'Urgencias', 'Donaciones', 'Reembolsable'].map(tag => (
                              <span key={tag} className="px-2 py-1 bg-gray-100 text-gray-600 text-[10px] font-bold rounded hover:bg-gray-200 cursor-pointer">
                                 #{tag}
                              </span>
                           ))}
                           <button onClick={() => alert('Creando nueva etiqueta...')} className="px-2 py-1 border border-dashed border-gray-300 text-gray-400 text-[10px] font-bold rounded hover:border-gray-400 hover:text-gray-500">
                              + Nueva
                           </button>
                        </div>
                     </div>
                  </div>
               </div>
            </div>
         </div>
      </div>
   );
};

export default ConfigCategoriasGastos;
