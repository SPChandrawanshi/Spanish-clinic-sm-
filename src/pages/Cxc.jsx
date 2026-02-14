import React, { useState } from 'react';
import { createPortal } from 'react-dom';
import { 
  DollarSign, Clock, AlertTriangle, Send, MoreVertical, Filter, Download, 
  User, Activity, FileText, CheckCircle, Search, Calendar, ChevronDown, Plus, X 
} from 'lucide-react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  PieChart, Pie, Cell, Legend, LineChart, Line 
} from 'recharts';
import { useParams } from 'react-router-dom';

// --- Mock Data ---

// 1. Resumen Data
const agingSummaryData = [
  { name: 'Corriente', amount: 850000 },
  { name: '1-30 Días', amount: 450000 },
  { name: '31-60 Días', amount: 250000 },
  { name: '61-90 Días', amount: 120000 },
  { name: '90+ Días', amount: 55000 },
];

const topDebtors = [
  { name: 'ARS Palic', type: 'Seguro', lastInv: '10 Oct', days: 45, balance: 'RD$ 450,000', color: 'blue' },
  { name: 'Seguros Banreservas', type: 'Seguro', lastInv: '05 Oct', days: 50, balance: 'RD$ 320,000', color: 'blue' },
  { name: 'ARS Humano', type: 'Seguro', lastInv: '20 Oct', days: 35, balance: 'RD$ 1,150,000', color: 'blue' },
];

// 2. Facturas Data
const invoicesData = [
  { id: 'FAC-2024-001', entity: 'ARS Humano', date: '12/Feb/2026', total: 'RD$ 125,000', pagado: 'RD$ 0', status: 'Pendiente' },
  { id: 'FAC-2024-002', entity: 'Juan Perez', date: '10/Feb/2026', total: 'RD$ 15,000', pagado: 'RD$ 5,000', status: 'Parcial' },
  { id: 'FAC-2024-003', entity: 'ARS Palic', date: '05/Feb/2026', total: 'RD$ 85,000', pagado: 'RD$ 0', status: 'Vencido' },
  { id: 'FAC-2024-004', entity: 'Maria Lopez', date: '14/Feb/2026', total: 'RD$ 4,500', pagado: 'RD$ 4,500', status: 'Pagado' },
  { id: 'FAC-2024-005', entity: 'Seguros Universal', date: '15/Feb/2026', total: 'RD$ 245,000', pagado: 'RD$ 0', status: 'Pendiente' },
  { id: 'FAC-2024-006', entity: 'Pedro Diaz', date: '01/Feb/2026', total: 'RD$ 8,200', pagado: 'RD$ 0', status: 'Vencido' },
];

// 3. Antigüedad Data
const detailedAgingData = [
  { range: '1-30 Días', value: 450000, color: '#10B981' }, // Emerald
  { range: '31-60 Días', value: 250000, color: '#F59E0B' }, // Amber
  { range: '61-90 Días', value: 120000, color: '#EF4444' }, // Red
  { range: '+90 Días', value: 55000, color: '#7F1D1D' },   // Dark Red
];

// 4. Entidades Data
const entityBalances = [
  { name: 'ARS Humano', tipo: 'ARS', patientCount: 45, balance: 1150000, status: 'Al Día' },
  { name: 'ARS Palic', tipo: 'ARS', patientCount: 32, balance: 450000, status: 'Retraso Leve' },
  { name: 'Seguros Banreservas', tipo: 'Seguro', patientCount: 28, balance: 320000, status: 'Atención' },
  { name: 'Pacientes Privados', tipo: 'Grupo', patientCount: 15, balance: 85000, status: 'Crítico' },
  { name: 'Senasa', tipo: 'ARS', patientCount: 55, balance: 890000, status: 'Al Día' },
];


// --- Sub-Views ---

const ResumenView = ({ onAction }) => (
  <div className="space-y-6 animate-fade-in">
    {/* KPI Cards */}
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
       <div className="bg-gradient-to-br from-blue-600 to-blue-700 p-6 rounded-3xl shadow-lg shadow-blue-200 text-white">
          <div className="flex justify-between items-start mb-4">
             <div className="p-3 bg-white/20 rounded-2xl backdrop-blur-sm">
                <DollarSign size={24} />
             </div>
             <span className="text-[10px] font-bold bg-white/20 px-2 py-1 rounded-full uppercase tracking-wider">Total</span>
          </div>
          <p className="text-blue-100 text-xs font-bold uppercase tracking-widest mb-1">Cuentas por Cobrar Total</p>
          <h3 className="text-3xl font-black">RD$ 1.7M</h3>
       </div>
       <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 flex items-center justify-between">
          <div>
            <p className="text-gray-400 text-xs font-bold uppercase tracking-widest mb-1">Recaudado este mes</p>
            <h3 className="text-2xl font-black text-emerald-600">RD$ 850k</h3>
          </div>
          <div className="w-12 h-12 bg-emerald-50 rounded-2xl flex items-center justify-center text-emerald-600">
             <Activity size={24} />
          </div>
       </div>
       <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 flex items-center justify-between">
          <div>
            <p className="text-gray-400 text-xs font-bold uppercase tracking-widest mb-1">Facturas Vencidas</p>
            <h3 className="text-2xl font-black text-red-600">12</h3>
          </div>
          <div className="w-12 h-12 bg-red-50 rounded-2xl flex items-center justify-center text-red-600">
             <AlertTriangle size={24} />
          </div>
       </div>
    </div>

    {/* Aging Chart & Top Debtors */}
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
       <div className="lg:col-span-2 bg-white rounded-3xl shadow-sm border border-gray-100 p-6">
          <h3 className="font-bold text-gray-800 mb-6 flex items-center gap-2">
             <Activity size={20} className="text-blue-500" />
             Antigüedad General de Saldos
          </h3>
          <div className="h-72">
             <ResponsiveContainer width="100%" height="100%">
                <BarChart data={agingSummaryData}>
                   <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                   <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 11, fontWeight: 600}} dy={10} />
                   <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 11}} />
                   <Tooltip cursor={{fill: '#f8fafc'}} contentStyle={{borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'}} />
                   <Bar dataKey="amount" fill="#3b82f6" radius={[6, 6, 0, 0]} barSize={40} />
                </BarChart>
             </ResponsiveContainer>
          </div>
       </div>

       <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-6">
          <h3 className="font-bold text-gray-800 mb-6">Top Deudores</h3>
          <div className="space-y-4">
             {topDebtors.map((debtor, i) => (
                <div key={i} onClick={() => onAction(debtor)} className="flex items-center justify-between p-3 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors cursor-pointer active:scale-95">
                   <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-blue-600 font-bold text-xs shadow-sm">
                         {debtor.name.charAt(0)}
                      </div>
                      <div>
                         <p className="font-bold text-sm text-gray-800">{debtor.name}</p>
                         <p className="text-[10px] font-bold text-red-500 flex items-center gap-1">
                            <Clock size={10} /> {debtor.days} días
                         </p>
                      </div>
                   </div>
                   <span className="font-black text-sm text-gray-700">{debtor.balance}</span>
                </div>
             ))}
             <button className="w-full mt-4 py-3 border border-gray-200 text-gray-600 rounded-xl font-bold text-xs uppercase tracking-wider hover:bg-gray-50 transition-colors">
                Ver Lista Completa
             </button>
          </div>
       </div>
    </div>
  </div>
);

const FacturasView = ({ onView }) => (
   <div className="space-y-6 animate-fade-in">
      {/* Filters */}
      <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 flex flex-col md:flex-row gap-4 justify-between items-center">
         <div className="relative w-full md:w-96">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
            <input 
               type="text" 
               placeholder="Buscar por factura, entidad o paciente..." 
               className="w-full pl-10 pr-4 py-2 bg-gray-50 border-none rounded-xl text-sm focus:ring-2 focus:ring-blue-500 outline-none transition-all"
            />
         </div>
         <div className="flex gap-2 w-full md:w-auto">
            <button className="flex-1 md:flex-none px-4 py-2 bg-gray-50 text-gray-600 rounded-xl text-sm font-bold flex items-center justify-center gap-2 hover:bg-gray-100">
               <Calendar size={18} /> Este Mes
            </button>
            <button onClick={() => alert('Filtrando por estado...')} className="flex-1 md:flex-none px-4 py-2 bg-gray-50 text-gray-600 rounded-xl text-sm font-bold flex items-center justify-center gap-2 hover:bg-gray-100">
               <Filter size={18} /> Estado
            </button>
         </div>
      </div>

      {/* Invoices Table */}
      <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
         <div className="hidden md:block">
             <table className="w-full text-left">
                <thead className="bg-gray-50 text-gray-500 text-xs font-bold uppercase tracking-wider">
                   <tr>
                      <th className="px-6 py-4">Factura</th>
                      <th className="px-6 py-4">Entidad</th>
                      <th className="px-6 py-4">Fecha</th>
                      <th className="px-6 py-4 text-right">Total</th>
                      <th className="px-6 py-4 text-right">Pagado</th>
                      <th className="px-6 py-4 text-center">Estado</th>
                      <th className="px-6 py-4 text-center">Acciones</th>
                   </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                   {invoicesData.map((inv, i) => (
                      <tr key={i} className="hover:bg-blue-50/10 transition-colors">
                         <td className="px-6 py-4 font-medium text-blue-600 cursor-pointer" onClick={() => onView(inv)}>{inv.id}</td>
                         <td className="px-6 py-4 font-bold text-gray-800">{inv.entity}</td>
                         <td className="px-6 py-4 text-sm text-gray-500">{inv.date}</td>
                         <td className="px-6 py-4 text-right font-black text-gray-800">{inv.total}</td>
                         <td className="px-6 py-4 text-right font-medium text-emerald-600">{inv.pagado}</td>
                         <td className="px-6 py-4 text-center">
                            <span className={`inline-block px-2.5 py-1 rounded text-[10px] font-black uppercase tracking-wider ${
                               inv.status === 'Pagado' ? 'bg-green-100 text-green-700' :
                               inv.status === 'Vencido' ? 'bg-red-100 text-red-700' : 
                               inv.status === 'Parcial' ? 'bg-amber-100 text-amber-700' :
                               'bg-blue-100 text-blue-700'
                            }`}>
                               {inv.status}
                            </span>
                         </td>
                         <td className="px-6 py-4 text-center">
                            <button onClick={() => onView(inv)} className="text-gray-400 hover:text-blue-600 transition-colors p-2 rounded-lg hover:bg-blue-50">
                               <MoreVertical size={18} />
                            </button>
                         </td>
                      </tr>
                   ))}
                </tbody>
             </table>
         </div>

         {/* Mobile Card View */}
         <div className="md:hidden space-y-4 p-4">
             {invoicesData.map((inv, i) => (
                 <div key={i} onClick={() => onView(inv)} className="bg-gray-50/50 p-4 rounded-2xl border border-gray-100 cursor-pointer active:scale-[0.98] transition-all">
                     <div className="flex justify-between items-start mb-2">
                         <div>
                             <h4 className="font-bold text-blue-600 text-sm">{inv.id}</h4>
                             <p className="text-xs text-gray-500 font-bold mt-0.5">{inv.entity}</p>
                         </div>
                         <span className={`px-2 py-0.5 rounded text-[10px] font-black uppercase tracking-wider ${
                            inv.status === 'Pagado' ? 'bg-green-100 text-green-700' :
                            inv.status === 'Vencido' ? 'bg-red-100 text-red-700' : 
                            inv.status === 'Parcial' ? 'bg-amber-100 text-amber-700' :
                            'bg-blue-100 text-blue-700'
                         }`}>{inv.status}</span>
                     </div>
                     <div className="flex justify-between items-end mt-3 pt-3 border-t border-gray-100">
                         <div>
                             <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">Total</p>
                             <p className="font-black text-gray-800 text-lg">{inv.total}</p>
                         </div>
                         <div className="text-right">
                             <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">Pagado</p>
                             <p className="font-medium text-emerald-600">{inv.pagado}</p>
                         </div>
                     </div>
                 </div>
             ))}
         </div>
      </div>
   </div>
);

const AntiguedadView = () => (
   <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 animate-fade-in">
      <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 flex flex-col items-center justify-center">
         <h2 className="text-xl font-bold text-gray-800 mb-2">Distribución de Saldos Vencidos</h2>
         <p className="text-gray-400 text-sm mb-8 text-center px-8">Visualización proporcional de los montos pendientes por rango de días de vencimiento.</p>
         <div className="w-full h-80 relative">
            <ResponsiveContainer width="100%" height="100%">
               <PieChart>
                  <Pie
                     data={detailedAgingData}
                     cx="50%"
                     cy="50%"
                     innerRadius={80}
                     outerRadius={120}
                     paddingAngle={5}
                     dataKey="value"
                  >
                     {detailedAgingData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} strokeWidth={0} />
                     ))}
                  </Pie>
                  <Tooltip />
                  <Legend verticalAlign="bottom" height={36} iconType="circle" />
               </PieChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none pb-8">
               <span className="text-3xl font-black text-gray-800">RD$ 875k</span>
               <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">Total Vencido</span>
            </div>
         </div>
      </div>

      <div className="space-y-6">
         {detailedAgingData.map((item, i) => (
            <div key={i} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center justify-between group hover:border-blue-200 transition-colors">
               <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center text-white font-bold" style={{backgroundColor: item.color}}>
                     {i+1}
                  </div>
                  <div>
                     <h3 className="font-bold text-gray-800 text-sm uppercase tracking-wide">{item.range}</h3>
                     <p className="text-xs text-gray-400">{((item.value / 875000) * 100).toFixed(1)}% del total vencido</p>
                  </div>
               </div>
               <div className="text-right">
                  <p className="text-xl font-black text-gray-800">RD$ {(item.value/1000).toFixed(0)}k</p>
                  <button onClick={() => alert(`Mostrando detalles para rango: ${item.range}`)} className="text-[10px] font-bold text-blue-600 hover:underline uppercase tracking-wider mt-1">Ver Detalles</button>
               </div>
            </div>
         ))}
      </div>
   </div>
);

const EntidadesView = () => (
   <div className="space-y-6 animate-fade-in">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
         {entityBalances.slice(0, 4).map((ent, i) => (
            <div key={i} className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
               <div className="flex justify-between items-start mb-4">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center text-white text-sm font-bold ${
                     ent.status === 'Crítico' ? 'bg-red-500' : ent.status === 'Atención' ? 'bg-amber-500' : 'bg-blue-500'
                  }`}>
                     {ent.name.substring(0,2).toUpperCase()}
                  </div>
                  <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${
                     ent.status === 'Crítico' ? 'bg-red-100 text-red-700' : ent.status === 'Atención' ? 'bg-amber-100 text-amber-700' : 'bg-emerald-100 text-emerald-700'
                  }`}>
                     {ent.status}
                  </span>
               </div>
               <h3 className="font-bold text-gray-800 mb-1 truncate">{ent.name}</h3>
               <p className="text-xs text-gray-500 mb-4">{ent.patientCount} Pacientes activos</p>
               <div className="pt-4 border-t border-gray-50">
                  <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Balance Total</p>
                  <p className="text-xl font-black text-gray-800">RD$ {(ent.balance/1000).toFixed(0)}k</p>
               </div>
            </div>
         ))}
      </div>

      <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-6">
         <h3 className="font-bold text-gray-800 mb-6 flex items-center gap-2">
            <User size={20} className="text-blue-600" /> Detalle de Balances por Entidad
         </h3>
         
         <div className="hidden md:block">
             <table className="w-full text-left">
                <thead className="bg-gray-50 border-b border-gray-100 text-xs font-bold text-gray-500 uppercase tracking-wider">
                   <tr>
                      <th className="px-6 py-4">Entidad</th>
                      <th className="px-6 py-4">Tipo</th>
                      <th className="px-6 py-4 text-center">Pacientes</th>
                      <th className="px-6 py-4 text-right">Balance Total</th>
                      <th className="px-6 py-4 text-center">Estado</th>
                   </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                   {entityBalances.map((ent, i) => (
                      <tr key={i} className="hover:bg-gray-50/50 transition-colors">
                         <td className="px-6 py-4 font-bold text-gray-800">{ent.name}</td>
                         <td className="px-6 py-4 text-sm text-gray-500">{ent.tipo}</td>
                         <td className="px-6 py-4 text-center font-medium text-gray-700">{ent.patientCount}</td>
                         <td className="px-6 py-4 text-right font-black text-gray-800">RD$ {ent.balance.toLocaleString()}</td>
                         <td className="px-6 py-4 text-center">
                            <div className="flex items-center justify-center gap-1">
                               <div className={`w-2 h-2 rounded-full ${
                                  ent.status === 'Crítico' ? 'bg-red-500' : ent.status === 'Atención' ? 'bg-amber-500' : 'bg-emerald-500'
                               }`}></div>
                               <span className="text-xs font-bold text-gray-600">{ent.status}</span>
                            </div>
                         </td>
                      </tr>
                   ))}
                </tbody>
             </table>
         </div>

         {/* Mobile Card View */}
         <div className="md:hidden space-y-4">
             {entityBalances.map((ent, i) => (
                 <div key={i} className="bg-gray-50/50 p-4 rounded-2xl border border-gray-100">
                     <div className="flex justify-between items-start mb-2">
                         <div className="flex items-center gap-2">
                            <div className={`w-2 h-2 rounded-full ${
                                ent.status === 'Crítico' ? 'bg-red-500' : ent.status === 'Atención' ? 'bg-amber-500' : 'bg-emerald-500'
                             }`}></div>
                            <h4 className="font-bold text-gray-800 text-sm">{ent.name}</h4>
                         </div>
                         <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">{ent.tipo}</span>
                     </div>
                     <div className="grid grid-cols-2 gap-4 mt-3 pt-3 border-t border-gray-100">
                         <div>
                             <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">Pacientes</p>
                             <p className="font-medium text-gray-700">{ent.patientCount}</p>
                         </div>
                         <div className="text-right">
                             <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">Balance</p>
                             <p className="font-black text-gray-800">RD$ {ent.balance.toLocaleString()}</p>
                         </div>
                     </div>
                 </div>
             ))}
         </div>
      </div>
   </div>
);


const Cxc = () => {
  const { view } = useParams();
  const currentView = view || 'resumen';

  const getHeader = () => {
    switch(currentView) {
      case 'facturas': return { title: 'Gestión de Facturas', subtitle: 'Registro y seguimiento de documentos' };
      case 'antiguedad': return { title: 'Antigüedad de Saldos', subtitle: 'Análisis de vencimiento de deuda' };
      case 'entidades': return { title: 'Balance por Entidad', subtitle: 'Desglose por ARS y clientes' };
      default: return { title: 'Resumen Financiero CxC', subtitle: 'Visión general de cuentas por cobrar' };
    }
  };

  const { title, subtitle } = getHeader();
   const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);
   const [isViewModalOpen, setIsViewModalOpen] = useState(false);
   const [selectedItem, setSelectedItem] = useState(null);

  const handleViewDetails = (item) => {
      setSelectedItem(item);
      setIsViewModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-gray-50/30 p-6 md:p-8 max-w-7xl mx-auto space-y-8 font-sans relative">
      {/* Modal Ver Detalle CXC */}
      {isViewModalOpen && selectedItem && createPortal(
        <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-gray-900/60 backdrop-blur-sm p-4 animate-in fade-in duration-300">
            <div className="bg-white rounded-[2rem] shadow-2xl w-full max-w-2xl overflow-hidden animate-in zoom-in-95 duration-300 border border-gray-100">
                <div className="p-8 border-b border-gray-50 flex justify-between items-center bg-gray-50/30">
                    <div>
                        <h3 className="text-2xl font-black text-gray-800 tracking-tight">Detalle de Cuenta</h3>
                        <p className="text-emerald-600 text-xs font-black uppercase tracking-widest mt-1">{selectedItem.invoice || selectedItem.name}</p>
                    </div>
                    <button onClick={() => setIsViewModalOpen(false)} className="p-2 hover:bg-gray-100 text-gray-400 rounded-xl transition-colors"><X size={20} /></button>
                </div>
                <div className="p-8 space-y-6">
                    <div className="grid grid-cols-2 gap-6 text-sm">
                        <div>
                            <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Entidad / Cliente</p>
                            <p className="font-bold text-gray-800">{selectedItem.client || selectedItem.name}</p>
                        </div>
                        <div>
                            <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Fecha</p>
                            <p className="font-bold text-gray-700">{selectedItem.date || selectedItem.lastPayment || 'N/A'}</p>
                        </div>
                    </div>
                    <div className="bg-emerald-50/50 rounded-2xl p-6 flex justify-between items-center border border-emerald-100">
                        <div>
                            <p className="text-[10px] font-black text-emerald-600 uppercase tracking-widest mb-1">Monto Pendiente</p>
                            <p className="text-3xl font-black text-emerald-900 font-sans">RD$ {selectedItem.amount || selectedItem.balance}</p>
                        </div>
                        <div className="px-4 py-2 bg-white rounded-xl text-xs font-black uppercase tracking-wider text-emerald-700 shadow-sm">
                            {selectedItem.days || selectedItem.status || 'Activo'}
                        </div>
                    </div>
                    <div className="flex gap-3">
                        <button onClick={() => alert('Generando estado de cuenta PDF...')} className="flex-1 py-4 bg-gray-900 text-white rounded-2xl text-sm font-black shadow-lg hover:bg-black transition-all active:scale-95 uppercase tracking-widest">Descargar Estado</button>
                        <button onClick={() => { setIsViewModalOpen(false); setIsPaymentModalOpen(true); }} className="flex-1 py-4 bg-emerald-600 text-white rounded-2xl text-sm font-black shadow-lg hover:bg-emerald-700 transition-all active:scale-95 uppercase tracking-widest">Registrar Pago</button>
                    </div>
                </div>
            </div>
        </div>,
        document.body
      )}
      {/* Modal Registrar Cobro - High Fidelity 2-Column */}
      {isPaymentModalOpen && createPortal(
        <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-gray-900/60 backdrop-blur-sm p-4 animate-in fade-in duration-300">
            <div className="bg-white rounded-[2.5rem] shadow-2xl w-full max-w-4xl overflow-hidden animate-in slide-in-from-bottom-8 duration-500 border border-white/20">
                {/* Header Moderno con Gradiente */}
                <div className="bg-gradient-to-r from-emerald-600 to-emerald-800 px-10 py-8 text-white relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-20 -mt-20 blur-3xl"></div>
                    <div className="relative z-10 flex justify-between items-center">
                        <div>
                            <h3 className="text-3xl font-black tracking-tight">Registrar Cobro / Ingreso</h3>
                            <p className="text-emerald-100/80 text-sm font-bold uppercase tracking-[0.2em] mt-2">Gestión de Cuentas por Cobrar & Tesorería</p>
                        </div>
                        <button onClick={() => setIsPaymentModalOpen(false)} className="p-3 hover:bg-white/10 rounded-2xl transition-all active:scale-95 group">
                            <X size={28} className="group-hover:rotate-90 transition-transform duration-300" />
                        </button>
                    </div>
                </div>

                <form className="p-10 grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8 bg-[#F8FFF9]" onSubmit={(e) => { e.preventDefault(); setIsPaymentModalOpen(false); alert('Cobro registrado exitosamente!'); }}>
                    
                    {/* Columna 1: Origen del Fondo */}
                    <div className="space-y-6">
                        <div className="space-y-2">
                            <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] ml-1">Entidad / Cliente</label>
                            <div className="relative group">
                                <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-emerald-500 transition-colors" size={18} />
                                <select className="w-full pl-12 pr-4 py-4 bg-white border border-gray-100 rounded-2xl text-sm font-bold text-gray-700 shadow-sm focus:outline-none focus:ring-4 focus:ring-emerald-500/10 transition-all appearance-none cursor-pointer">
                                    <option value="">Seleccionar Cliente / ARS...</option>
                                    <option value="Juan Perez">Juan Perez (Privado)</option>
                                    <option value="ARS Humano">ARS Humano (Seguro)</option>
                                    <option value="Seguros Universal">Seguros Universal</option>
                                </select>
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] ml-1">Factura Relacionada</label>
                            <div className="relative group">
                                <FileText className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                                <select className="w-full pl-12 pr-4 py-4 bg-white border border-gray-100 rounded-2xl text-sm font-bold text-gray-700 shadow-sm focus:outline-none focus:ring-4 focus:ring-emerald-500/10 transition-all appearance-none cursor-pointer">
                                    <option value="">Buscar factura pendiente...</option>
                                    <option value="FAC-2024-001">FAC-2024-001 (RD$ 125,000) - 12/Feb</option>
                                    <option value="FAC-2024-003">FAC-2024-003 (RD$ 85,000) - 05/Feb</option>
                                </select>
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] ml-1">Cuenta de Depósito</label>
                            <div className="relative group">
                                <Activity className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                                <select className="w-full pl-12 pr-4 py-4 bg-white border border-gray-100 rounded-2xl text-sm font-bold text-gray-700 shadow-sm focus:outline-none focus:ring-4 focus:ring-emerald-500/10 transition-all appearance-none cursor-pointer">
                                    <option>Banreservas Operativa (4582)</option>
                                    <option>BHD Corriente (9921)</option>
                                    <option>Caja Chica General</option>
                                </select>
                            </div>
                        </div>
                    </div>

                    {/* Columna 2: Detalles del Pago */}
                    <div className="space-y-6">
                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] ml-1">Monto a Percibir</label>
                                <div className="relative group">
                                    <DollarSign className="absolute left-4 top-1/2 -translate-y-1/2 text-emerald-600" size={18} />
                                    <input type="number" placeholder="0.00" className="w-full pl-12 pr-4 py-4 bg-emerald-50/30 border border-emerald-100 rounded-2xl text-sm font-black text-emerald-700 focus:outline-none focus:ring-4 focus:ring-emerald-500/10 transition-all" />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] ml-1">Fecha Contable</label>
                                <input type="date" className="w-full px-4 py-4 bg-white border border-gray-100 rounded-2xl text-sm font-bold text-gray-700 shadow-sm focus:outline-none focus:ring-4 focus:ring-emerald-500/10 transition-all" />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] ml-1">Método de Cobro</label>
                            <div className="grid grid-cols-2 gap-3">
                                <button type="button" className="py-3 bg-white border border-gray-100 rounded-xl text-[10px] font-black uppercase text-gray-400 hover:border-emerald-500 hover:text-emerald-600 transition-all">Transferencia</button>
                                <button type="button" className="py-3 bg-white border border-gray-100 rounded-xl text-[10px] font-black uppercase text-gray-400 hover:border-emerald-500 hover:text-emerald-600 transition-all">Tarjeta / POS</button>
                                <button type="button" className="py-3 bg-white border border-gray-100 rounded-xl text-[10px] font-black uppercase text-gray-400 hover:border-emerald-500 hover:text-emerald-600 transition-all">Efectivo</button>
                                <button type="button" className="py-3 bg-white border border-gray-100 rounded-xl text-[10px] font-black uppercase text-gray-400 hover:border-emerald-500 hover:text-emerald-600 transition-all">Cheque</button>
                            </div>
                        </div>

                        <div className="flex gap-4 pt-4">
                            <button type="button" onClick={() => setIsPaymentModalOpen(false)} className="flex-1 py-4 border-2 border-gray-100 rounded-2xl text-sm font-black text-gray-400 hover:bg-white transition-all uppercase tracking-widest">
                                Cancelar
                            </button>
                            <button type="submit" className="flex-[2] py-4 bg-emerald-600 hover:bg-emerald-700 text-white rounded-2xl text-sm font-black shadow-xl shadow-emerald-200 hover:shadow-emerald-300 transition-all active:scale-95 uppercase tracking-widest">
                                Confirmar Cobro
                            </button>
                        </div>
                    </div>
                </form>
            </div>
        </div>,
        document.body
      )}
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white p-6 rounded-[2rem] border border-gray-100 shadow-sm">
         <div>
            <h1 className="text-2xl font-black text-gray-900 tracking-tight flex items-center gap-2">
               {title}
            </h1>
            <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mt-1">{subtitle}</p>
         </div>
         <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
             <button onClick={() => setIsPaymentModalOpen(true)} className="w-full sm:w-auto px-4 py-2 bg-emerald-600 text-white rounded-xl text-sm font-bold flex items-center justify-center gap-2 shadow-lg shadow-emerald-200 hover:bg-emerald-700 transition-all">
                <Plus size={18} /> Registrar Cobro
             </button>
             <button onClick={() => alert('Generando reporte Excel...')} className="w-full sm:w-auto px-4 py-2 bg-white border border-gray-200 text-gray-600 rounded-xl text-sm font-bold flex items-center justify-center gap-2 shadow-sm hover:bg-gray-50 transition-colors">
                <Download size={18} /> Exportar
             </button>
             <button onClick={() => alert('Enviando recordatorios de pago a clientes vencidos...')} className="w-full sm:w-auto px-4 py-2 bg-blue-600 text-white rounded-xl text-sm font-bold flex items-center justify-center gap-2 shadow-lg shadow-blue-200 hover:bg-blue-700 transition-all">
                <Send size={18} /> Enviar Recordatorios
             </button>
         </div>
      </div>

       <div className="min-h-[400px]">
          {currentView === 'facturas' && <FacturasView onView={handleViewDetails} />}
          {currentView === 'antiguedad' && <AntiguedadView />}
          {currentView === 'entidades' && <EntidadesView />}
          {(!view || currentView === 'resumen') && <ResumenView onAction={handleViewDetails} />}
       </div>
    </div>
  );
};

export default Cxc;
