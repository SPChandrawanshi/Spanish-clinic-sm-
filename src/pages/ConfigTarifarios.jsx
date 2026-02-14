import React from 'react';
import { Layers, Check, Plus, AlertCircle } from 'lucide-react';

const ConfigTarifarios = () => {
   const plans = [
      { name: 'Plan Básico Privado', type: 'Estándar', coverage: '100%', currency: 'DOP', active: true, items: 120 },
      { name: 'Plan Seguro Básico', type: 'Aseguradora', coverage: '80%', currency: 'DOP', active: true, items: 450 },
      { name: 'Plan Premium Internacional', type: 'Internacional', coverage: '100%', currency: 'USD', active: true, items: 85 },
      { name: 'Plan Empleados', type: 'Interno', coverage: '50%', currency: 'DOP', active: true, items: 120 },
      { name: 'Tarifa Nocturna', type: 'Especial', coverage: 'N/A', currency: 'DOP', active: false, items: 12 },
   ];

   return (
      <div className="space-y-8 animate-fade-in p-2">
         <div className="text-center max-w-2xl mx-auto">
            <h1 className="text-3xl font-black text-gray-800 mb-2">Estructura de Tarifarios</h1>
            <p className="text-gray-500">Defina múltiples listas de precios para manejar diferentes tipos de clientes, aseguradoras o horarios especiales.</p>
         </div>

         <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {/* Create New Plan Card */}
            <div className="bg-gradient-to-br from-blue-600 to-blue-800 rounded-3xl p-8 text-white shadow-xl shadow-blue-200 flex flex-col justify-between min-h-[300px] relative overflow-hidden group">
               <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-16 -mt-16 blur-2xl"></div>
               <div className="relative z-10">
                  <span className="bg-white/20 px-3 py-1 rounded-full text-xs font-bold mb-4 inline-block">Recomendado</span>
                  <h3 className="text-2xl font-bold mb-2">Crear Nueva Lista de Precios</h3>
                  <p className="opacity-80 text-sm mb-6">Configure una nueva estructura de costos basada en porcentaje, monto fijo o duplicando una existente.</p>
                  
                  <ul className="space-y-2 mb-8 text-sm opacity-90">
                     <li className="flex items-center gap-2"><Check size={16} /> Soporte Multi-moneda</li>
                     <li className="flex items-center gap-2"><Check size={16} /> Reglas de descuento automáticas</li>
                     <li className="flex items-center gap-2"><Check size={16} /> Vigencia por fechas</li>
                  </ul>
               </div>
               <button className="bg-white text-blue-700 py-3 rounded-xl font-bold shadow-lg hover:bg-blue-50 transition-colors flex items-center justify-center gap-2 relative z-10 w-full">
                  <Plus size={20} /> Comenzar Configuración
               </button>
            </div>

            {/* Existing Plans List */}
            <div className="space-y-4">
               <div className="flex justify-between items-center mb-2 px-2">
                  <h3 className="font-bold text-gray-700">Listas Activas</h3>
                  <button className="text-sm text-blue-600 font-bold hover:underline">Ver Historial</button>
               </div>
               
               {plans.map((plan, idx) => (
                  <div key={idx} className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-all flex justify-between items-center group">
                     <div className="flex items-center gap-4">
                        <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                           plan.active ? 'bg-blue-50 text-blue-600' : 'bg-gray-50 text-gray-400'
                        }`}>
                           <Layers size={24} />
                        </div>
                        <div>
                           <div className="flex items-center gap-2">
                              <h4 className="font-bold text-gray-800">{plan.name}</h4>
                              {!plan.active && <span className="text-[10px] bg-red-100 text-red-600 px-2 rounded-full font-bold">Inactivo</span>}
                           </div>
                           <p className="text-xs text-gray-500">
                              {plan.items} Artículos • {plan.type} • {plan.currency}
                           </p>
                        </div>
                     </div>
                     <button className="text-gray-300 group-hover:text-blue-600 transition-colors font-bold text-sm px-3 py-1 rounded-lg hover:bg-blue-50">
                        Editar
                     </button>
                  </div>
               ))}
               
               <div className="bg-orange-50 p-4 rounded-xl border border-orange-100 flex gap-3">
                  <AlertCircle className="text-orange-500 flex-shrink-0" size={20} />
                  <div>
                     <h5 className="text-sm font-bold text-orange-800">Nota Importante</h5>
                     <p className="text-xs text-orange-700 mt-1">Los cambios en las listas de precios activas se reflejarán inmediatamente en las nuevas facturas generadas.</p>
                  </div>
               </div>
            </div>
         </div>
      </div>
   );
};

export default ConfigTarifarios;
