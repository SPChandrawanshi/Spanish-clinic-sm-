import { useState } from 'react';
import { createPortal } from 'react-dom';
import { Search, User, UserPlus, Filter, Download, MoreHorizontal, Phone, Mail, MapPin, Calendar, Heart, X, Save, CreditCard, ChevronDown, Activity } from 'lucide-react';

const GestionPacientes = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  // ... (pacientes data remains the same)
  const pacientes = [
    { id: 1, name: 'Maria Rodriguez', age: 34, gender: 'Femenino', phone: '809-555-0123', insurance: 'ARS Humano', lastVisit: '10 Feb, 2026', status: 'Activo' },
    { id: 2, name: 'Jose Perez', age: 45, gender: 'Masculino', phone: '829-555-9876', insurance: 'Senasa Contributivo', lastVisit: '12 Feb, 2026', status: 'Activo' },
    { id: 3, name: 'Ana Gomez', age: 28, gender: 'Femenino', phone: '809-555-5555', insurance: 'Universal Seguros', lastVisit: '05 Feb, 2026', status: 'Inactivo' },
    { id: 4, name: 'Carlos Sanchez', age: 52, gender: 'Masculino', phone: '809-555-4444', insurance: 'Privado', lastVisit: '01 Feb, 2026', status: 'Activo' },
    { id: 5, name: 'Laura Diaz', age: 31, gender: 'Femenino', phone: '829-555-2222', insurance: 'Mapfre Salud', lastVisit: '11 Feb, 2026', status: 'Activo' },
  ];

  return (
    <div className="space-y-6 animate-fade-in text-gray-800">
      {/* Modal Nuevo Paciente */}
      {isModalOpen && createPortal(
        <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-gray-900/60 backdrop-blur-md transition-opacity" onClick={() => setIsModalOpen(false)}></div>
          <div className="bg-white rounded-[2.5rem] shadow-2xl w-full max-w-4xl overflow-hidden animate-fade-in-up relative z-10 border border-white/20 max-h-[90vh] overflow-y-auto">
            {/* Modal Header */}
            <div className="bg-gradient-to-r from-blue-600 to-indigo-700 px-8 py-8 text-white relative h-32 flex items-end">
               <div className="absolute top-6 right-6 flex gap-2">
                  <button onClick={() => setIsModalOpen(false)} className="p-2 bg-white/10 hover:bg-white/20 rounded-full transition-colors text-white">
                    <X size={20} />
                  </button>
               </div>
               <div>
                  <h3 className="text-3xl font-black tracking-tight">Registro de Paciente</h3>
                  <p className="text-blue-100 text-xs font-bold uppercase tracking-widest mt-1">Crear expediente clínico para nuevo paciente</p>
               </div>
               <div className="absolute -bottom-8 right-8 w-24 h-24 bg-white rounded-3xl shadow-xl flex items-center justify-center text-blue-600 border border-blue-50">
                  <UserPlus size={40} strokeWidth={2.5} />
               </div>
            </div>

            <form className="p-8 pt-12 grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-6" onSubmit={(e) => { e.preventDefault(); setIsModalOpen(false); }}>
               
               {/* Columna 1: Datos Personales */}
               <div className="space-y-6">
                  <div className="space-y-2">
                     <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] ml-1">Nombre Completo</label>
                     <div className="relative group">
                        <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-blue-500 transition-colors" size={18} />
                        <input type="text" placeholder="Ej: Maria de los Angeles..." className="w-full pl-12 pr-4 py-4 bg-gray-50 border border-gray-100 rounded-2xl text-sm font-bold text-gray-700 focus:outline-none focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 transition-all" />
                     </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                     <div className="space-y-2">
                        <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] ml-1">Cédula / Pasaporte</label>
                        <div className="relative group">
                           <CreditCard className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                           <input type="text" placeholder="001-0000000-0" className="w-full pl-12 pr-4 py-4 bg-gray-50 border border-gray-100 rounded-2xl text-sm font-bold text-gray-700 focus:outline-none focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 transition-all" />
                        </div>
                     </div>
                     <div className="space-y-2">
                        <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] ml-1">Teléfono</label>
                        <div className="relative group">
                           <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                           <input type="tel" placeholder="809-000-0000" className="w-full pl-12 pr-4 py-4 bg-gray-50 border border-gray-100 rounded-2xl text-sm font-bold text-gray-700 focus:outline-none focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 transition-all" />
                        </div>
                     </div>
                  </div>

                  <div className="space-y-2">
                     <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] ml-1">Correo Electrónico</label>
                     <div className="relative group">
                        <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-blue-500 transition-colors" size={18} />
                        <input type="email" placeholder="paciente@ejemplo.com" className="w-full pl-12 pr-4 py-4 bg-gray-50 border border-gray-100 rounded-2xl text-sm font-bold text-gray-700 focus:outline-none focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 transition-all" />
                     </div>
                  </div>
               </div>

               {/* Columna 2: Datos Médicos / ARS */}
               <div className="space-y-6">
                  <div className="space-y-2">
                     <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] ml-1">ARS / Seguro Médico</label>
                     <div className="relative group">
                        <Heart className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-blue-500 transition-colors" size={18} />
                        <select className="w-full pl-12 pr-4 py-4 bg-gray-50 border border-gray-100 rounded-2xl text-sm font-bold text-gray-700 focus:outline-none focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 transition-all appearance-none cursor-pointer">
                           <option value="">Seleccionar ARS...</option>
                           <option>ARS Humano</option>
                           <option>Senasa Contributivo</option>
                           <option>Seguros Universal</option>
                           <option>Privado (Sin Seguro)</option>
                        </select>
                        <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" size={18} />
                     </div>
                  </div>

                  <div className="space-y-2">
                     <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] ml-1">NSS (Número de Seguro)</label>
                     <div className="relative group">
                        <Activity className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                        <input type="text" placeholder="1234567890" className="w-full pl-12 pr-4 py-4 bg-gray-50 border border-gray-100 rounded-2xl text-sm font-bold text-gray-700 focus:outline-none focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 transition-all" />
                     </div>
                  </div>

                  <div className="flex gap-4 pt-4">
                     <button type="button" onClick={() => setIsModalOpen(false)} className="flex-1 py-4 border-2 border-gray-100 rounded-2xl text-sm font-black text-gray-400 hover:bg-gray-50 transition-all uppercase tracking-widest">
                        Cancelar
                     </button>
                     <button type="submit" className="flex-[2] py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-2xl text-sm font-black shadow-xl shadow-blue-200 hover:shadow-blue-300 transition-all active:scale-95 uppercase tracking-widest">
                        Guardar Expediente
                     </button>
                  </div>
               </div>
            </form>

            <div className="bg-gray-50 px-8 py-4 flex justify-between items-center text-[10px] font-bold text-gray-400 uppercase tracking-widest border-t border-gray-100">
               <span>Registro Seguro y Cifrado</span>
               <span className="flex items-center gap-1"><div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></div> Datos Protegidos</span>
            </div>
          </div>
        </div>,
        document.body
      )}

      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold">Gestión de Pacientes</h1>
          <p className="text-gray-500 text-sm">Administración centralizada de la base de datos de pacientes.</p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="bg-blue-600 text-white px-6 py-3 rounded-full hover:bg-blue-700 shadow-lg shadow-blue-200 text-sm font-bold flex items-center gap-2 transition-all active:scale-95"
        >
          <UserPlus size={18} />
          Nuevo Paciente
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-center">
        <div className="bg-white p-5 rounded-3xl shadow-sm border border-gray-100">
          <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Total Pacientes</p>
          <h3 className="text-2xl font-black mt-1">1,250</h3>
        </div>
        <div className="bg-white p-5 rounded-3xl shadow-sm border border-gray-100">
          <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Vieron Hoy</p>
          <h3 className="text-2xl font-black mt-1 text-blue-600">42</h3>
        </div>
        <div className="bg-white p-5 rounded-3xl shadow-sm border border-gray-100">
          <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Asegurados</p>
          <h3 className="text-2xl font-black mt-1 text-green-600">85%</h3>
        </div>
        <div className="bg-white p-5 rounded-3xl shadow-sm border border-gray-100">
          <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Nuevos (Mes)</p>
          <h3 className="text-2xl font-black mt-1 text-orange-600">+48</h3>
        </div>
      </div>

      <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-6 border-b border-gray-100 flex flex-col sm:flex-row gap-4 justify-between bg-gray-50/20">
          <div className="relative flex-1 max-w-md">
            <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
            <input type="text" placeholder="Buscar paciente por nombre o ID..." className="w-full pl-11 pr-4 py-3 border border-gray-100 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-100 bg-white" />
          </div>
          <div className="flex gap-2">
            <button className="flex items-center gap-2 px-4 py-2 border border-gray-100 rounded-xl text-[10px] font-black uppercase tracking-widest text-gray-500 hover:bg-white transition-all shadow-sm">
              <Filter size={14} /> Filtrar
            </button>
            <button className="flex items-center gap-2 px-4 py-2 border border-gray-100 rounded-xl text-[10px] font-black uppercase tracking-widest text-gray-500 hover:bg-white transition-all shadow-sm">
              <Download size={14} /> Exportar
            </button>
          </div>
        </div>

        <div className="overflow-x-auto hidden md:block">
          <table className="w-full text-sm text-left whitespace-nowrap">
            <thead className="bg-[#F8FAFC] text-gray-500 border-b border-gray-100 uppercase text-[9px] font-bold tracking-widest">
              <tr>
                <th className="px-6 py-5">Paciente</th>
                <th className="px-6 py-5">Datos Contacto</th>
                <th className="px-6 py-5">Seguro / ARS</th>
                <th className="px-6 py-5">Última Cita</th>
                <th className="px-6 py-5 text-center">Estado</th>
                <th className="px-6 py-5 text-right">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50 uppercase text-[10px] font-black tracking-tighter">
              {pacientes.map((pacIENTE) => (
                <tr key={pacIENTE.id} className="hover:bg-blue-50/10 transition-colors group">
                  <td className="px-6 py-5">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center text-gray-400 font-bold shadow-inner group-hover:bg-white transition-all border border-gray-50">
                        {pacIENTE.name.charAt(0)}
                      </div>
                      <div>
                        <span className="normal-case text-sm font-bold tracking-tight text-gray-800">{pacIENTE.name}</span>
                        <div className="flex items-center gap-2 text-[9px] text-gray-400 font-bold uppercase mt-0.5">
                           <span>{pacIENTE.age} Años</span>
                           <span>•</span>
                           <span>{pacIENTE.gender}</span>
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-5 text-gray-500 font-bold">
                    <div className="flex flex-col gap-1 tracking-normal">
                       <span className="flex items-center gap-1.5"><Phone size={10} className="text-gray-300" /> {pacIENTE.phone}</span>
                       <span className="flex items-center gap-1.5 normal-case text-blue-500 font-medium"><Mail size={10} className="text-blue-300" /> {pacIENTE.name.toLowerCase().replace(' ', '.')}@mail.com</span>
                    </div>
                  </td>
                  <td className="px-6 py-5 font-bold text-gray-700 normal-case text-sm">
                     <div className="flex items-center gap-2">
                        <Heart size={14} className="text-red-400" />
                        {pacIENTE.insurance}
                     </div>
                  </td>
                  <td className="px-6 py-5 text-gray-400 font-bold">
                    <div className="flex items-center gap-1.5">
                       <Calendar size={12} /> {pacIENTE.lastVisit}
                    </div>
                  </td>
                  <td className="px-6 py-5 text-center">
                    <div className="flex justify-center">
                      <span className={`px-3 py-1.5 rounded-full border text-[9px] font-bold tracking-widest ${
                        pacIENTE.status === 'Activo' ? 'bg-green-50 text-green-700 border-green-100' : 'bg-gray-50 text-gray-500 border-gray-200'
                      }`}>
                        {pacIENTE.status.toUpperCase()}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-5 text-right">
                    <button 
                      onClick={() => alert(`Acciones para ${pacIENTE.name}`)}
                      className="text-gray-300 hover:text-blue-600 p-2 rounded-xl transition-all"
                    >
                      <MoreHorizontal size={18} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        </div>

        {/* Mobile Card View */}
        <div className="block md:hidden p-4 space-y-4 bg-gray-50/50">
          {pacientes.map((pacIENTE) => (
            <div key={pacIENTE.id} className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 space-y-4">
              {/* Header: Avatar, Name, Status */}
              <div className="flex justify-between items-start">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center text-gray-500 font-bold text-lg shadow-inner">
                      {pacIENTE.name.charAt(0)}
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-800">{pacIENTE.name}</h3>
                      <div className="flex items-center gap-2 text-xs text-gray-500 mt-1">
                        <span>{pacIENTE.age} Años</span>
                        <span>•</span>
                        <span>{pacIENTE.gender}</span>
                      </div>
                    </div>
                  </div>
                  <span className={`px-2.5 py-1 rounded-lg text-[10px] font-black uppercase tracking-wider ${
                      pacIENTE.status === 'Activo' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'
                  }`}>
                      {pacIENTE.status}
                  </span>
              </div>

              {/* Info Grid */}
              <div className="grid grid-cols-2 gap-3 text-sm">
                 <div className="p-3 bg-gray-50 rounded-xl space-y-1">
                    <p className="text-[10px] text-gray-400 font-bold uppercase">Seguro</p>
                    <p className="font-semibold text-gray-700">{pacIENTE.insurance}</p>
                 </div>
                 <div className="p-3 bg-gray-50 rounded-xl space-y-1">
                    <p className="text-[10px] text-gray-400 font-bold uppercase">Última Visita</p>
                    <p className="font-semibold text-gray-700">{pacIENTE.lastVisit}</p>
                 </div>
              </div>

              {/* Contact Info */}
              <div className="space-y-2 pt-2 border-t border-gray-50">
                 <div className="flex items-center gap-3 text-sm text-gray-600">
                    <Phone size={16} className="text-blue-400" />
                    <span>{pacIENTE.phone}</span>
                 </div>
                 <div className="flex items-center gap-3 text-sm text-gray-600">
                    <Mail size={16} className="text-purple-400" />
                    <span className="truncate w-full">{pacIENTE.name.toLowerCase().replace(' ', '.')}@mail.com</span>
                 </div>
              </div>

              {/* Actions */}
              <div className="flex gap-2 pt-2">
                 <button 
                    onClick={() => alert(`Ver perfil de ${pacIENTE.name}`)}
                    className="flex-1 py-2 text-sm font-bold text-blue-600 bg-blue-50 hover:bg-blue-100 rounded-xl transition-colors"
                 >
                    Ver Perfil
                 </button>
                 <button 
                    onClick={() => alert(`Opciones para ${pacIENTE.name}`)}
                    className="p-2 text-gray-400 hover:text-gray-600 bg-gray-50 hover:bg-gray-100 rounded-xl transition-colors"
                 >
                    <MoreHorizontal size={20} />
                 </button>
              </div>
            </div>
          ))}
        </div>
      </div>
  );
};

export default GestionPacientes;
