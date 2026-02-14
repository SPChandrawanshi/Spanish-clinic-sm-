import React, { useState } from 'react';
import { createPortal } from 'react-dom';
import { Search, Plus, Filter, Phone, Mail, Award, Clock, MapPin, Star, MoreHorizontal, X, Save, Users } from 'lucide-react';

const Medicos = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const doctors = [
    { 
      id: 1, 
      name: 'Dr. Alejandro Silva', 
      specialty: 'Cardiología', 
      exequatur: '1029-384',
      experience: '15 Años',
      rating: 4.9,
      patients: 1200,
      status: 'Disponible',
      phone: '809-555-1001',
      email: 'dr.silva@clinica.com',
      image: 'https://randomuser.me/api/portraits/men/32.jpg',
      schedule: 'Lun - Vie (9:00 AM - 2:00 PM)'
    },
    { 
      id: 2, 
      name: 'Dra. Elena Vargas', 
      specialty: 'Pediatría', 
      exequatur: '4455-221',
      experience: '8 Años',
      rating: 4.8,
      patients: 950,
      status: 'En Consulta',
      phone: '809-555-1002',
      email: 'dra.vargas@clinica.com',
      image: 'https://randomuser.me/api/portraits/women/44.jpg',
      schedule: 'Lun - Sab (8:00 AM - 12:00 PM)'
    },
    { 
      id: 3, 
      name: 'Dr. Marcos Ruiz', 
      specialty: 'Neurología', 
      exequatur: '9988-776',
      experience: '12 Años',
      rating: 5.0,
      patients: 800,
      status: 'Fuera de Servicio',
      phone: '809-555-1003',
      email: 'dr.ruiz@clinica.com',
      image: 'https://randomuser.me/api/portraits/men/85.jpg',
      schedule: 'Mar - Jue (2:00 PM - 6:00 PM)'
    },
    { 
      id: 4, 
      name: 'Dra. Sofia Mendez', 
      specialty: 'Dermatología', 
      exequatur: '3322-111',
      experience: '5 Años',
      rating: 4.7,
      patients: 600,
      status: 'Disponible',
      phone: '809-555-1004',
      email: 'dra.mendez@clinica.com',
      image: 'https://randomuser.me/api/portraits/women/68.jpg',
      schedule: 'Lun - Vie (10:00 AM - 4:00 PM)'
    },
    { 
      id: 5, 
      name: 'Dr. Javier Ortiz', 
      specialty: 'Ortopedia', 
      exequatur: '7766-555',
      experience: '20 Años',
      rating: 4.9,
      patients: 2500,
      status: 'Disponible',
      phone: '809-555-1005',
      email: 'dr.ortiz@clinica.com',
      image: 'https://randomuser.me/api/portraits/men/22.jpg',
      schedule: 'Dom (Emergencias)'
    },
     { 
      id: 6, 
      name: 'Dra. Carmen Lopez', 
      specialty: 'Ginecología', 
      exequatur: '5544-333',
      experience: '10 Años',
      rating: 4.8,
      patients: 1100,
      status: 'En Cirugía',
      phone: '809-555-1006',
      email: 'dra.lopez@clinica.com',
      image: 'https://randomuser.me/api/portraits/women/33.jpg',
      schedule: 'Lun - Vie (8:00 AM - 1:00 PM)'
    },
  ];

  return (
    <div className="space-y-8 animate-fade-in p-2 relative">
      {/* Modal Registrar Médico */}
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
                  <h3 className="text-3xl font-black tracking-tight">Registro de Especialista</h3>
                  <p className="text-blue-100 text-xs font-bold uppercase tracking-widest mt-1">Alta de nuevo personal médico al staff</p>
               </div>
               <div className="absolute -bottom-8 right-8 w-24 h-24 bg-white rounded-3xl shadow-xl flex items-center justify-center text-blue-600 border border-blue-50">
                  <Award size={40} strokeWidth={2.5} />
               </div>
            </div>

            <form className="p-8 pt-12 grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-6" onSubmit={(e) => { e.preventDefault(); setIsModalOpen(false); }}>
               
               {/* Columna 1: Identificación Profesional */}
               <div className="space-y-6">
                  <div className="space-y-2">
                     <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] ml-1">Nombre Completo del Médico</label>
                     <div className="relative group">
                        <Users className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-blue-500 transition-colors" size={18} />
                        <input type="text" placeholder="Dr. Juan Pérez..." className="w-full pl-12 pr-4 py-4 bg-gray-50 border border-gray-100 rounded-2xl text-sm font-bold text-gray-700 focus:outline-none focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 transition-all font-sans" />
                     </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                     <div className="space-y-2">
                        <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] ml-1">Especialidad Principal</label>
                        <select className="w-full px-4 py-4 bg-gray-50 border border-gray-100 rounded-2xl text-sm font-bold text-gray-700 focus:outline-none focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 transition-all appearance-none cursor-pointer">
                           <option>Cardiología</option>
                           <option>Pediatría</option>
                           <option>Ginecología</option>
                           <option>Neurología</option>
                           <option>Ortopedia</option>
                        </select>
                     </div>
                     <div className="space-y-2">
                        <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] ml-1">Nº exequatur</label>
                        <input type="text" placeholder="1029-384" className="w-full px-4 py-4 bg-gray-50 border border-gray-100 rounded-2xl text-sm font-bold text-gray-700 focus:outline-none focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 transition-all font-mono" />
                     </div>
                  </div>

                  <div className="space-y-2">
                     <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] ml-1">Correo Institucional</label>
                     <div className="relative group">
                        <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                        <input type="email" placeholder="medico@clinica.com" className="w-full pl-12 pr-4 py-4 bg-gray-50 border border-gray-100 rounded-2xl text-sm font-bold text-gray-700 focus:outline-none focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 transition-all" />
                     </div>
                  </div>
               </div>

               {/* Columna 2: Parámetros Operativos */}
               <div className="space-y-6">
                  <div className="grid grid-cols-2 gap-4">
                     <div className="space-y-2">
                        <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] ml-1">Comisión por Servicio (%)</label>
                        <div className="relative group">
                           <Star className="absolute left-4 top-1/2 -translate-y-1/2 text-blue-600" size={18} />
                           <input type="number" placeholder="15" className="w-full pl-12 pr-4 py-4 bg-blue-50/30 border border-blue-100 rounded-2xl text-sm font-black text-blue-700 focus:outline-none focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 transition-all" />
                        </div>
                     </div>
                     <div className="space-y-2">
                        <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] ml-1">Estado Inicial</label>
                        <select className="w-full px-4 py-4 bg-gray-50 border border-gray-100 rounded-2xl text-sm font-bold text-gray-700 focus:outline-none focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 transition-all appearance-none cursor-pointer">
                           <option>Disponible / Activo</option>
                           <option>En Consulta</option>
                           <option>Fuera de Servicio</option>
                        </select>
                     </div>
                  </div>

                  <div className="space-y-2">
                     <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] ml-1">Horario de Consulta Preferente</label>
                     <div className="relative group">
                        <Clock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                        <input type="text" placeholder="Ej: Lun - Vie (9:00 AM - 2:00 PM)" className="w-full pl-12 pr-4 py-4 bg-gray-50 border border-gray-100 rounded-2xl text-sm font-bold text-gray-700 focus:outline-none focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 transition-all" />
                     </div>
                  </div>

                  <div className="flex gap-4 pt-4">
                     <button type="button" onClick={() => setIsModalOpen(false)} className="flex-1 py-4 border-2 border-gray-100 rounded-2xl text-sm font-black text-gray-400 hover:bg-gray-50 transition-all uppercase tracking-widest">
                        Cancelar
                     </button>
                     <button type="submit" className="flex-[2] py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-2xl text-sm font-black shadow-xl shadow-blue-200 hover:shadow-blue-300 transition-all active:scale-95 uppercase tracking-widest">
                        Registrar Médico
                     </button>
                  </div>
               </div>
            </form>

            <div className="bg-gray-50 px-8 py-4 flex justify-between items-center text-[10px] font-bold text-gray-400 uppercase tracking-widest border-t border-gray-100">
               <span>Credenciales de Acceso se enviarán por email</span>
               <span className="flex items-center gap-1"><div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></div> Portal Médico Activado</span>
            </div>
          </div>
        </div>,
        document.body
      )}
      
      {/* Page Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Staff Médico</h1>
          <p className="text-gray-500 text-sm">Gestión de especialistas y horarios de consulta.</p>
        </div>
        <button onClick={() => setIsModalOpen(true)} className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-xl text-sm font-bold flex items-center gap-2 shadow-lg shadow-blue-200 transition-all">
          <Plus size={18} /> Registrar Médico
        </button>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
         <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-3">
            <div className="p-3 bg-blue-50 text-blue-600 rounded-xl">
               <Award size={20} />
            </div>
            <div>
               <p className="text-xs text-gray-400 font-bold uppercase">Total Médicos</p>
               <h3 className="text-xl font-black text-gray-800">24</h3>
            </div>
         </div>
         <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-3">
            <div className="p-3 bg-green-50 text-green-600 rounded-xl">
               <Clock size={20} />
            </div>
            <div>
               <p className="text-xs text-gray-400 font-bold uppercase">Disponibles</p>
               <h3 className="text-xl font-black text-gray-800">18</h3>
            </div>
         </div>
         <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-3">
            <div className="p-3 bg-purple-50 text-purple-600 rounded-xl">
               <Star size={20} />
            </div>
            <div>
               <p className="text-xs text-gray-400 font-bold uppercase">Top Rated</p>
               <h3 className="text-xl font-black text-gray-800">5</h3>
            </div>
         </div>
         <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-3">
             <div className="p-3 bg-orange-50 text-orange-600 rounded-xl">
               <Filter size={20} />
            </div>
            <div>
               <p className="text-xs text-gray-400 font-bold uppercase">Especialidades</p>
               <h3 className="text-xl font-black text-gray-800">12</h3>
            </div>
         </div>
      </div>

      {/* Grid Layout for Doctors Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {doctors.map((doctor) => (
          <div key={doctor.id} className="bg-white rounded-3xl border border-gray-100 p-6 hover:shadow-xl hover:shadow-blue-500/5 transition-all group relative overflow-hidden">
             
             {/* Profile Header & Status */}
             <div className="flex justify-between items-start gap-3 mb-6">
                <div className="flex items-center gap-4 flex-1 min-w-0">
                   <div className="relative shrink-0">
                      <img src={doctor.image} alt={doctor.name} className="w-16 h-16 md:w-20 md:h-20 rounded-2xl object-cover shadow-sm" />
                      <div className="absolute -bottom-2 -right-2 bg-yellow-400 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs shadow-sm border-2 border-white">
                         {doctor.rating}
                      </div>
                   </div>
                   <div className="min-w-0">
                      <h3 className="text-lg font-bold text-gray-800 leading-tight mb-1 truncate md:whitespace-normal">{doctor.name}</h3>
                      <p className="text-sm font-medium text-blue-600 mb-1 truncate">{doctor.specialty}</p>
                      <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wide">EXP: {doctor.experience}</p>
                   </div>
                </div>
                
                <span className={`shrink-0 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ${
                   doctor.status === 'Disponible' ? 'bg-green-100 text-green-700' :
                   doctor.status === 'En Consulta' ? 'bg-blue-100 text-blue-700' :
                   'bg-gray-100 text-gray-500'
                }`}>
                   {doctor.status}
                </span>
             </div>

             {/* Info Cards */}
             <div className="grid grid-cols-2 gap-3 mb-6">
                <div className="bg-gray-50 p-3 rounded-xl">
                   <p className="text-[10px] text-gray-400 font-bold uppercase mb-1">Exequatur</p>
                   <p className="text-sm font-bold text-gray-700">{doctor.exequatur}</p>
                </div>
                <div className="bg-gray-50 p-3 rounded-xl">
                   <p className="text-[10px] text-gray-400 font-bold uppercase mb-1">Pacientes</p>
                   <p className="text-sm font-bold text-gray-700">{doctor.patients}+</p>
                </div>
             </div>

             {/* Contact & Schedule */}
             <div className="space-y-3 mb-6">
                <div className="flex items-center gap-3 text-sm text-gray-600">
                   <Clock size={16} className="text-blue-400" />
                   <span className="truncate">{doctor.schedule}</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-gray-600">
                   <Phone size={16} className="text-green-400" />
                   <span>{doctor.phone}</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-gray-600">
                   <Mail size={16} className="text-purple-400" />
                   <span className="truncate">{doctor.email}</span>
                </div>
             </div>

             {/* Actions */}
             <div className="flex gap-2 pt-4 border-t border-gray-50">
                <button 
                  onClick={() => alert(`Visualizando perfil de ${doctor.name}`)}
                  className="flex-1 py-2.5 rounded-xl border border-gray-200 text-gray-600 text-sm font-bold hover:bg-blue-50 hover:text-blue-600 hover:border-blue-200 transition-all shadow-sm"
                >
                   Ver Perfil
                </button>
                <button 
                  onClick={() => alert('Opciones adicionales: Editar, Suspender, etc.')}
                  className="bg-blue-600 text-white px-3 rounded-xl hover:bg-blue-700 transition-colors shadow-lg shadow-blue-200 active:scale-95"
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

export default Medicos;
