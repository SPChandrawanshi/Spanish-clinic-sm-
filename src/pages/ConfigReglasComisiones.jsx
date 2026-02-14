import React from 'react';
import { Plus, Users, Percent, DollarSign, Calculator, ArrowRight } from 'lucide-react';

const ConfigReglasComisiones = () => {
   const rules = [
      { id: 1, name: 'Médicos Especialistas', type: 'Porcentaje', value: '70%', appliesTo: 'Consultas Privadas', condition: 'Pago Realizado' },
      { id: 2, name: 'Médicos Generales', type: 'Porcentaje', value: '50%', appliesTo: 'Consultas', condition: 'Facturación' },
      { id: 3, name: 'Cirujanos', type: 'Fijo + %', value: 'RD$ 5,000 + 20%', appliesTo: 'Procedimientos Quirúrgicos', condition: 'Cirugía Completada' },
      { id: 4, name: 'Enfermería', type: 'Monto Fijo', value: 'RD$ 200', appliesTo: 'Inyecciones/Sueros', condition: 'Por Evento' },
      { id: 5, name: 'Referimientos Externos', type: 'Porcentaje', value: '10%', appliesTo: 'Laboratorio/Imágenes', condition: 'Referido Confirmado' },
   ];

   return (
      <div className="space-y-8 animate-fade-in p-2">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
             <div>
               <h1 className="text-2xl font-bold text-gray-800">Reglas de Comisiones</h1>
               <p className="text-sm text-gray-500">Automatice el cálculo de pagos a médicos y personal por servicios prestados.</p>
             </div>
             <button className="bg-blue-600 text-white px-6 py-2.5 rounded-xl font-bold flex items-center gap-2 hover:bg-blue-700 shadow-lg shadow-blue-200">
                <Plus size={18} /> Crear Nueva Regla
             </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
             {rules.map((rule) => (
                <div key={rule.id} className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow relative overflow-hidden">
                   <div className="flex justify-between items-start mb-6">
                      <div className="flex items-center gap-3">
                         <div className={`p-3 rounded-xl ${
                            rule.type.includes('Porcentaje') ? 'bg-purple-100 text-purple-600' : 'bg-green-100 text-green-600'
                         }`}>
                            {rule.type.includes('Porcentaje') ? <Percent size={24} /> : <DollarSign size={24} />}
                         </div>
                         <div>
                            <h3 className="font-bold text-gray-800 text-lg">{rule.name}</h3>
                            <span className="text-xs text-gray-500 bg-gray-50 px-2 py-1 rounded inline-block mt-1">
                               ID: R-00{rule.id}
                            </span>
                         </div>
                      </div>
                      <div className="text-right">
                         <span className="block text-2xl font-black text-gray-800">{rule.value}</span>
                         <span className="text-xs text-gray-400 uppercase font-bold tracking-wider">Comisión</span>
                      </div>
                   </div>

                   <div className="bg-gray-50 rounded-2xl p-4 space-y-3 relative">
                      <div className="flex items-center gap-3 text-sm">
                         <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-gray-400 shadow-sm">
                            <Users size={14} />
                         </div>
                         <div className="flex-1">
                            <p className="text-xs text-gray-400 font-bold uppercase">Aplica a</p>
                            <p className="text-gray-700 font-medium">{rule.appliesTo}</p>
                         </div>
                      </div>
                      <div className="flex items-center gap-3 text-sm">
                         <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-gray-400 shadow-sm">
                            <Calculator size={14} />
                         </div>
                         <div className="flex-1">
                            <p className="text-xs text-gray-400 font-bold uppercase">Condición de Pago</p>
                            <p className="text-gray-700 font-medium">{rule.condition}</p>
                         </div>
                      </div>

                      {/* Visual Flow Arrow */}
                      <div className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-200">
                         <ArrowRight size={48} />
                      </div>
                   </div>

                   <div className="mt-4 flex gap-2">
                      <button className="flex-1 py-2 text-sm font-bold text-gray-600 hover:bg-gray-50 rounded-lg">Editar Regla</button>
                      <button className="flex-1 py-2 text-sm font-bold text-blue-600 hover:bg-blue-50 rounded-lg">Ver Historial</button>
                   </div>
                </div>
             ))}
          </div>
      </div>
   );
};

export default ConfigReglasComisiones;
