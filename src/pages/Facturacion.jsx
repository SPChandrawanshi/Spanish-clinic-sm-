import React, { useState } from 'react';
import { Filter, Download, MoreHorizontal, Plus, X } from 'lucide-react';
import NewInvoiceModal from '../components/modals/NewInvoiceModal';

const Facturacion = () => {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isViewModalOpen, setIsViewModalOpen] = useState(false);
    const [selectedInvoice, setSelectedInvoice] = useState(null);
    const [invoices, setInvoices] = useState([
        { id: '1023', patient: 'Maria Rodriguez', doctor: 'Dr. Ramirez', service: 'Consulta General', ars: 'Humano', date: '2023-10-25', amount: '2500', status: 'Pagado', statusColor: 'green' },
        { id: '1024', patient: 'Jose Perez', doctor: 'Dra. Diaz', service: 'Pediatría', ars: 'Senasa', date: '2023-10-25', amount: '1800', status: 'Pendiente', statusColor: 'amber' },
        { id: '1025', patient: 'Ana Gomez', doctor: 'Dr. Mendez', service: 'Laboratorio', ars: 'Mapfre', date: '2023-10-24', amount: '4200', status: 'Vencido', statusColor: 'red' },
        { id: '1026', patient: 'Luis Martinez', doctor: 'Dr. Ramirez', service: 'Rayos X', ars: 'Universal', date: '2023-10-24', amount: '3100', status: 'Pagado', statusColor: 'green' },
        { id: '1027', patient: 'Carlos Sanchez', doctor: 'Dra. Diaz', service: 'Consulta General', ars: 'Ninguno', date: '2023-10-23', amount: '1500', status: 'Cancelado', statusColor: 'gray' },
    ]);

    const [newInvoice, setNewInvoice] = useState({
        patient: '',
        doctor: '',
        service: '',
        ars: '',
        amount: '',
        date: new Date().toISOString().split('T')[0],
        status: 'Pendiente'
    });

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setNewInvoice({ ...newInvoice, [name]: value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const invoice = {
            id: (parseInt(invoices[0].id) + 1).toString(),
            ...newInvoice,
            statusColor: newInvoice.status === 'Pagado' ? 'green' : newInvoice.status === 'Pendiente' ? 'amber' : 'red'
        };
        setInvoices([invoice, ...invoices]);
        setIsModalOpen(false);
        setNewInvoice({ patient: '', doctor: '', service: '', ars: '', amount: '', date: new Date().toISOString().split('T')[0], status: 'Pendiente' });
    };

    const handleViewInvoice = (inv) => {
        setSelectedInvoice(inv);
        setIsViewModalOpen(true);
    };

    const handleEditInvoice = (inv) => {
        setNewInvoice({...inv, amount: inv.amount});
        setIsModalOpen(true);
    };

    return (
        <div className="space-y-6 relative">
            {/* Modal Ver Detalle Factura */}
            {isViewModalOpen && selectedInvoice && (
                <div className="fixed inset-0 z-[110] flex items-center justify-center bg-gray-900/60 backdrop-blur-sm p-4 animate-in fade-in duration-300">
                    <div className="bg-white rounded-[2rem] shadow-2xl w-full max-w-2xl overflow-hidden animate-in zoom-in-95 duration-300 border border-gray-100">
                        <div className="p-8 border-b border-gray-50 flex justify-between items-center bg-gray-50/30">
                            <div>
                                <h3 className="text-2xl font-black text-gray-800 tracking-tight">Detalle de Factura</h3>
                                <p className="text-blue-600 text-xs font-black uppercase tracking-widest mt-1">#INV-{selectedInvoice.id}</p>
                            </div>
                            <div className="flex gap-2">
                                <button onClick={() => alert('Descargando PDF de la factura...')} className="p-2 hover:bg-blue-50 text-blue-600 rounded-xl transition-colors"><Download size={20} /></button>
                                <button onClick={() => setIsViewModalOpen(false)} className="p-2 hover:bg-gray-100 text-gray-400 rounded-xl transition-colors"><X size={20} /></button>
                            </div>
                        </div>
                        <div className="p-8 space-y-8">
                            <div className="grid grid-cols-2 gap-8 text-sm">
                                <div className="space-y-4">
                                    <div>
                                        <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Paciente</p>
                                        <p className="font-bold text-gray-800 text-base">{selectedInvoice.patient}</p>
                                    </div>
                                    <div>
                                        <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Especialista</p>
                                        <p className="font-bold text-gray-700">{selectedInvoice.doctor}</p>
                                    </div>
                                </div>
                                <div className="space-y-4">
                                    <div>
                                        <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Fecha Emisión</p>
                                        <p className="font-bold text-gray-700">{selectedInvoice.date}</p>
                                    </div>
                                    <div>
                                        <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">ARS / Cobertura</p>
                                        <p className="font-bold text-gray-700">{selectedInvoice.ars}</p>
                                    </div>
                                </div>
                            </div>
                            <div className="bg-gray-50 rounded-2xl p-6 flex justify-between items-center">
                                <div>
                                    <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Total Facturado</p>
                                    <p className="text-3xl font-black text-gray-900 font-sans">RD$ {selectedInvoice.amount}</p>
                                </div>
                                <div className={`px-4 py-2 rounded-xl text-xs font-black uppercase tracking-wider border ${
                                    selectedInvoice.statusColor === 'green' ? 'bg-green-50 text-green-700 border-green-100' : 
                                    selectedInvoice.statusColor === 'amber' ? 'bg-amber-50 text-amber-700 border-amber-100' : 'bg-red-50 text-red-700 border-red-100'
                                }`}>
                                    {selectedInvoice.status}
                                </div>
                            </div>
                            <button onClick={() => setIsViewModalOpen(false)} className="w-full py-4 bg-gray-900 text-white rounded-2xl text-sm font-black shadow-xl hover:bg-black transition-all active:scale-95 uppercase tracking-widest">
                                Cerrar Vista
                            </button>
                        </div>
                    </div>
                </div>
            )}
            {/* Modal Nueva Factura - High Fidelity 2-Column */}
            <NewInvoiceModal 
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                onSubmit={(data) => {
                    const invoice = {
                        id: (parseInt(invoices[0].id) + 1).toString(),
                        ...data,
                        statusColor: data.status === 'Pagado' ? 'green' : data.status === 'Pendiente' ? 'amber' : 'red'
                    };
                    setInvoices([invoice, ...invoices]);
                }}
            />
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <h1 className="text-2xl font-bold text-gray-800">Facturación</h1>
                <div className="flex gap-2">
                    <button onClick={() => alert('Exportando listado de facturas...')} className="flex items-center gap-2 bg-white border border-gray-200 text-gray-600 px-4 py-2 rounded-lg hover:bg-gray-50 text-sm font-medium">
                        <Download size={16} />
                        Exportar
                    </button>
                    <button onClick={() => setIsModalOpen(true)} className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 shadow-sm text-sm font-medium flex items-center gap-2">
                        <Plus size={16} /> Nueva Factura
                    </button>
                </div>
            </div>

            {/* Filters */}
            <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex flex-wrap gap-4 items-center">
                 <div className="flex items-center gap-2 text-gray-500 text-sm font-medium">
                    <Filter size={16} />
                    <span>Filtros:</span>
                 </div>
                 <select className="bg-gray-50 border border-gray-200 rounded-lg text-sm px-3 py-1.5 focus:outline-none focus:ring-1 focus:ring-blue-500">
                    <option>Estado: Todos</option>
                    <option>Pagado</option>
                    <option>Pendiente</option>
                    <option>Vencido</option>
                 </select>
                 <select className="bg-gray-50 border border-gray-200 rounded-lg text-sm px-3 py-1.5 focus:outline-none focus:ring-1 focus:ring-blue-500">
                    <option>ARS: Todas</option>
                    <option>Humano</option>
                    <option>Senasa</option>
                 </select>
                 <input type="date" className="bg-gray-50 border border-gray-200 rounded-lg text-sm px-3 py-1.5 focus:outline-none focus:ring-1 focus:ring-blue-500" />
            </div>

            {/* Invoice Table */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                <div className="overflow-x-auto hidden md:block">
                    <table className="w-full text-sm text-left">
                        <thead className="bg-gray-50 text-gray-500 border-b border-gray-100">
                            <tr>
                                <th className="px-6 py-4 font-medium">ID Factura</th>
                                <th className="px-6 py-4 font-medium">Paciente</th>
                                <th className="px-6 py-4 font-medium">Doctor</th>
                                <th className="px-6 py-4 font-medium">ARS / Seguro</th>
                                <th className="px-6 py-4 font-medium">Fecha</th>
                                <th className="px-6 py-4 font-medium">Monto</th>
                                <th className="px-6 py-4 font-medium">Estado</th>
                                <th className="px-6 py-4 font-medium text-right">Acciones</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {invoices.map((inv) => (
                                <tr key={inv.id} className="hover:bg-gray-50 transition-colors">
                                    <td className="px-6 py-4 font-medium text-gray-800">#INV-{inv.id}</td>
                                    <td className="px-6 py-4 text-gray-600 font-medium">{inv.patient}</td>
                                    <td className="px-6 py-4 text-gray-500">{inv.doctor}</td>
                                    <td className="px-6 py-4 text-gray-500">{inv.ars}</td>
                                    <td className="px-6 py-4 text-gray-500">{inv.date}</td>
                                    <td className="px-6 py-4 font-medium text-gray-800">RD$ {inv.amount}</td>
                                    <td className="px-6 py-4">
                                        <span className={`px-2.5 py-1 rounded-full text-xs font-medium border
                                            ${inv.statusColor === 'green' ? 'bg-green-50 text-green-700 border-green-100' : ''}
                                            ${inv.statusColor === 'amber' ? 'bg-amber-50 text-amber-700 border-amber-100' : ''}
                                            ${inv.statusColor === 'red' ? 'bg-red-50 text-red-700 border-red-100' : ''}
                                            ${inv.statusColor === 'gray' ? 'bg-gray-100 text-gray-600 border-gray-200' : ''}
                                        `}>
                                            {inv.status}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-right">
                                        <div className="flex justify-end gap-2 text-gray-400">
                                            <button onClick={() => handleViewInvoice(inv)} className="p-2 hover:bg-blue-50 hover:text-blue-600 rounded-lg transition-colors" title="Ver Detalle">
                                                <MoreHorizontal size={18} />
                                            </button>
                                            <button onClick={() => handleEditInvoice(inv)} className="p-2 hover:bg-blue-50 hover:text-blue-600 rounded-lg transition-colors" title="Editar">
                                                <Filter size={18} />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                <div className="p-4 border-t border-gray-100 bg-gray-50 flex justify-between items-center text-sm text-gray-500">
                    <span>Mostrando 5 de 128 registros</span>
                    <div className="flex gap-2">
                        <button className="px-3 py-1 border border-gray-200 rounded bg-white hover:bg-gray-100 disabled:opacity-50">Anterior</button>
                        <button className="px-3 py-1 border border-gray-200 rounded bg-white hover:bg-gray-100">Siguiente</button>
                    </div>
                </div>
            </div>

            {/* Mobile Card View */}
            <div className="md:hidden space-y-4">
                {invoices.map((inv) => (
                    <div key={inv.id} className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 mb-4">
                        <div className="flex justify-between items-start mb-3">
                            <div>
                                <h3 className="font-bold text-gray-800">#INV-{inv.id}</h3>
                                <p className="text-sm text-gray-500">{inv.patient}</p>
                            </div>
                            <span className={`px-2.5 py-1 rounded-full text-xs font-medium border
                                ${inv.statusColor === 'green' ? 'bg-green-50 text-green-700 border-green-100' : ''}
                                ${inv.statusColor === 'amber' ? 'bg-amber-50 text-amber-700 border-amber-100' : ''}
                                ${inv.statusColor === 'red' ? 'bg-red-50 text-red-700 border-red-100' : ''}
                                ${inv.statusColor === 'gray' ? 'bg-gray-100 text-gray-600 border-gray-200' : ''}
                            `}>
                                {inv.status}
                            </span>
                        </div>
                        <div className="grid grid-cols-2 gap-4 text-sm mb-3">
                            <div>
                                <p className="text-gray-400 text-xs uppercase font-bold">Doctor</p>
                                <p className="font-medium text-gray-700">{inv.doctor}</p>
                            </div>
                            <div>
                                <p className="text-gray-400 text-xs uppercase font-bold">ARS</p>
                                <p className="font-medium text-gray-700">{inv.ars}</p>
                            </div>
                        </div>
                        
                        <div className="flex justify-between items-center pt-3 border-t border-gray-50">
                            <span className="text-lg font-bold text-gray-800">RD$ {inv.amount}</span>
                            <span className="text-xs text-gray-400">{inv.date}</span>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Facturacion;
