import React from 'react';
import { Plus, RefreshCw, AlertCircle, FileText, CheckCircle2 } from 'lucide-react';

const ConfigNcf = () => {
   const sequences = [
      { type: 'B01 - Crédito Fiscal', prefix: 'B01', current: '00000451', expiry: '31/12/2026', status: 'active', usage: 75 },
      { type: 'B02 - Consumidor Final', prefix: 'B02', current: '00001289', expiry: '31/12/2026', status: 'active', usage: 45 },
      { type: 'B14 - Regímenes Especiales', prefix: 'B14', current: '00000056', expiry: '30/06/2026', status: 'warning', usage: 90 },
      { type: 'B15 - Gubernamental', prefix: 'B15', current: '00000023', expiry: '31/12/2025', status: 'expired', usage: 100 },
      { type: 'E31 - Factura Electrónica', prefix: 'E31', current: '00000888', expiry: 'Indefinido', status: 'active', usage: 20 },
      { type: 'E45 - Factura de Exportación', prefix: 'E45', current: '00000120', expiry: 'Indefinido', status: 'active', usage: 15 },
   ];

   return (
      <div className="space-y-6 animate-fade-in">
         <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div>
               <h1 className="text-2xl font-bold text-gray-800">Secuencias NCF / e-NCF</h1>
               <p className="text-sm text-gray-500">Gestión de Números de Comprobantes Fiscales autorizados por la DGII.</p>
            </div>
            <div className="flex gap-2">
               <button className="bg-white text-blue-600 border border-blue-100 px-4 py-2 rounded-xl text-sm font-bold flex items-center gap-2 hover:bg-blue-50 shadow-sm">
                  <RefreshCw size={16} /> Sincronizar DGII
               </button>
               <button className="bg-blue-600 text-white px-4 py-2 rounded-xl text-sm font-bold flex items-center gap-2 hover:bg-blue-700 shadow-lg shadow-blue-200">
                  <Plus size={16} /> Solicitar Secuencia
               </button>
            </div>
         </div>

         <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-gradient-to-r from-green-500 to-emerald-600 rounded-2xl p-5 text-white shadow-lg shadow-green-100">
               <div className="flex justify-between items-start mb-4">
                  <div className="bg-white/20 p-2 rounded-lg">
                     <FileText size={24} />
                  </div>
                  <span className="bg-white/20 px-2 py-1 rounded text-xs font-bold">Activo</span>
               </div>
               <p className="text-sm opacity-90 mb-1">Total NCF Disponibles</p>
               <h3 className="text-3xl font-black">24,500</h3>
               <p className="text-xs mt-2 opacity-80">En todas las secuencias activas</p>
            </div>
            
            <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm relative overflow-hidden group">
               <div className="absolute top-0 right-0 w-24 h-24 bg-orange-500/10 rounded-bl-full -mr-4 -mt-4 transition-all group-hover:bg-orange-500/20"></div>
               <h4 className="font-bold text-gray-700 mb-2">Alertas de Vencimiento</h4>
               <p className="text-3xl font-black text-orange-500 mb-1">1</p>
               <p className="text-xs text-gray-500">Secuencia próxima a vencer en &lt; 30 días</p>
            </div>

            <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm relative overflow-hidden group">
               <div className="absolute top-0 right-0 w-24 h-24 bg-blue-500/10 rounded-bl-full -mr-4 -mt-4 transition-all group-hover:bg-blue-500/20"></div>
               <h4 className="font-bold text-gray-700 mb-2">e-CF Emitidos</h4>
               <p className="text-3xl font-black text-blue-600 mb-1">8,234</p>
               <p className="text-xs text-gray-500">Facturas electrónicas este año</p>
            </div>
         </div>

         <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="overflow-x-auto">
               <table className="w-full text-left text-sm">
                  <thead className="bg-gray-50/50 border-b border-gray-100 text-gray-500 font-semibold uppercase text-[11px] tracking-wider">
                     <tr>
                        <th className="px-6 py-4">Tipo NCF</th>
                        <th className="px-6 py-4">Prefijo</th>
                        <th className="px-6 py-4">Secuencia Actual</th>
                        <th className="px-6 py-4">Vencimiento</th>
                        <th className="px-6 py-4">Uso (%)</th>
                        <th className="px-6 py-4 text-center">Estado</th>
                        <th className="px-6 py-4 text-right">Acciones</th>
                     </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-50">
                     {sequences.map((seq, idx) => (
                        <tr key={idx} className="hover:bg-gray-50/50 transition-colors">
                           <td className="px-6 py-4 font-bold text-gray-700">{seq.type}</td>
                           <td className="px-6 py-4 font-mono text-gray-500">{seq.prefix}</td>
                           <td className="px-6 py-4 font-mono font-bold text-gray-800">{seq.current}</td>
                           <td className="px-6 py-4 text-gray-600">{seq.expiry}</td>
                           <td className="px-6 py-4">
                              <div className="w-full bg-gray-100 rounded-full h-2 max-w-[100px] overflow-hidden">
                                 <div 
                                    className={`h-full rounded-full ${
                                       seq.usage > 80 ? 'bg-red-500' : seq.usage > 50 ? 'bg-orange-400' : 'bg-green-500'
                                    }`} 
                                    style={{ width: `${seq.usage}%` }}
                                 ></div>
                              </div>
                              <span className="text-[10px] text-gray-400 mt-1">{seq.usage}% Utilizado</span>
                           </td>
                           <td className="px-6 py-4 text-center">
                              {seq.status === 'active' && <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold bg-green-100 text-green-700"><CheckCircle2 size={12}/> Activo</span>}
                              {seq.status === 'warning' && <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold bg-orange-100 text-orange-700"><AlertCircle size={12}/> Vence Pronto</span>}
                              {seq.status === 'expired' && <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold bg-red-100 text-red-700"><AlertCircle size={12}/> Agotado</span>}
                           </td>
                           <td className="px-6 py-4 text-right">
                              <button className="text-blue-600 font-bold text-xs hover:underline">Configurar</button>
                           </td>
                        </tr>
                     ))}
                  </tbody>
               </table>
            </div>
         </div>
      </div>
   );
};

export default ConfigNcf;
