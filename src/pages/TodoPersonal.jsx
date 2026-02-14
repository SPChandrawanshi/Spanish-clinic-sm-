import React, { useState } from 'react';
import { Search, Plus, Filter, Phone, Mail, MapPin, Linkedin, Twitter, Facebook, MoreHorizontal } from 'lucide-react';

// Mock Data - Staff Members with distinct roles
const staffData = [
  { 
    id: 1, 
    name: 'Dr. Ashton Cox', 
    role: 'Doctor',
    specialty: 'Cardiólogo', 
    status: 'Activo',
    phone: '809-555-0101', 
    email: 'dr.cox@clinica.com', 
    img: 'https://randomuser.me/api/portraits/men/32.jpg',
    color: 'bg-blue-50 text-blue-600'
  },
  { 
    id: 2, 
    name: 'Dra. Jessica Wilson', 
    role: 'Doctor',
    specialty: 'Pediatra', 
    status: 'En Consulta',
    phone: '809-555-0202', 
    email: 'dra.wilson@clinica.com', 
    img: 'https://randomuser.me/api/portraits/women/44.jpg',
    color: 'bg-pink-50 text-pink-600'
  },
  { 
    id: 3, 
    name: 'Lic. Oliver Jones', 
    role: 'Administrativo',
    specialty: 'Gerente General', 
    status: 'Activo',
    phone: '809-555-0303', 
    email: 'oliver.j@clinica.com', 
    img: 'https://randomuser.me/api/portraits/men/85.jpg',
    color: 'bg-purple-50 text-purple-600'
  },
  { 
    id: 4, 
    name: 'Dr. Michael Brown', 
    role: 'Doctor',
    specialty: 'Neurólogo', 
    status: 'Vacaciones',
    phone: '809-555-0404', 
    email: 'dr.brown@clinica.com', 
    img: 'https://randomuser.me/api/portraits/men/22.jpg',
    color: 'bg-indigo-50 text-indigo-600'
  },
  { 
    id: 5, 
    name: 'Lic. Emma Davis', 
    role: 'Enfermería',
    specialty: 'Jefa de Enfermeras', 
    status: 'Activo',
    phone: '809-555-0505', 
    email: 'emma.d@clinica.com', 
    img: 'https://randomuser.me/api/portraits/women/68.jpg',
    color: 'bg-green-50 text-green-600'
  },
  { 
    id: 6, 
    name: 'Sarah Connor', 
    role: 'Seguridad',
    specialty: 'N/A', 
    status: 'Turno Noche',
    phone: '809-555-0606', 
    email: 'sarah.c@clinica.com', 
    img: 'https://randomuser.me/api/portraits/women/33.jpg',
    color: 'bg-gray-50 text-gray-600'
  }
];

const TodoPersonal = () => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredStaff = staffData.filter(staff =>
    staff.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    staff.specialty.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-8 animate-fade-in p-2">
      
      {/* Header Section */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-black text-gray-800 tracking-tight">Directorio del Personal</h1>
          <p className="text-gray-500 mt-1">Gestión de médicos, enfermeras y personal administrativo.</p>
        </div>
        <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-bold flex items-center gap-2 shadow-lg shadow-blue-200 transition-all">
          <Plus size={20} /> Registrar Nuevo
        </button>
      </div>

      {/* Search & Filter Bar */}
      <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 flex flex-col sm:flex-row gap-4">
         <div className="relative flex-1">
            <Search size={20} className="absolute left-4 top-3.5 text-gray-400" />
            <input 
               type="text" 
               placeholder="Buscar por nombre, especialidad o cargo..." 
               value={searchTerm}
               onChange={(e) => setSearchTerm(e.target.value)}
               className="w-full pl-12 pr-4 py-3 bg-gray-50 border-none rounded-xl text-sm focus:ring-2 focus:ring-blue-500 outline-none transition-all" 
            />
         </div>
         <button className="flex items-center gap-2 px-6 py-3 bg-gray-50 hover:bg-gray-100 text-gray-700 rounded-xl font-bold text-sm transition-colors">
            <Filter size={18} /> Filtrar
         </button>
      </div>

      {/* Grid Layout - Distinct from Table View */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
         {filteredStaff.map((staff) => (
            <div key={staff.id} className="bg-white rounded-3xl p-6 border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group relative overflow-hidden">
               {/* Decorative Background Blob */}
               <div className={`absolute top-0 right-0 w-32 h-32 rounded-bl-full opacity-10 transition-transform group-hover:scale-110 ${staff.color.split(' ')[0]}`}></div>

               <div className="relative flex flex-col items-center text-center mb-6">
                  <div className="w-24 h-24 mb-4 relative">
                     <img 
                        src={staff.img} 
                        alt={staff.name} 
                        className="w-full h-full rounded-2xl object-cover shadow-md group-hover:shadow-lg transition-shadow" 
                     />
                     <span className={`absolute -bottom-2 -right-2 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest border-2 border-white ${
                        staff.status === 'Activo' ? 'bg-green-500 text-white' : 
                        staff.status === 'En Consulta' ? 'bg-blue-500 text-white' : 
                        'bg-gray-400 text-white'
                     }`}>
                        {staff.status}
                     </span>
                  </div>
                  
                  <h3 className="text-xl font-bold text-gray-800 mb-1">{staff.name}</h3>
                  <p className={`text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider ${staff.color}`}>
                     {staff.specialty}
                  </p>
               </div>

               <div className="space-y-3 mb-6">
                  <a href={`tel:${staff.phone}`} className="flex items-center gap-3 p-3 rounded-xl bg-gray-50 hover:bg-gray-100 transition-colors group/item">
                     <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-gray-400 group-hover/item:text-blue-500 shadow-sm transition-colors">
                        <Phone size={16} />
                     </div>
                     <span className="text-sm font-medium text-gray-600 group-hover/item:text-gray-900">{staff.phone}</span>
                  </a>
                  <a href={`mailto:${staff.email}`} className="flex items-center gap-3 p-3 rounded-xl bg-gray-50 hover:bg-gray-100 transition-colors group/item">
                     <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-gray-400 group-hover/item:text-blue-500 shadow-sm transition-colors">
                        <Mail size={16} />
                     </div>
                     <span className="text-sm font-medium text-gray-600 group-hover/item:text-gray-900 truncate">{staff.email}</span>
                  </a>
               </div>

               <div className="flex gap-2 pt-6 border-t border-gray-50">
                  <button className="flex-1 py-2 text-sm font-bold text-gray-500 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors">
                     Ver Perfil
                  </button>
                  <button className="flex-1 py-2 text-sm font-bold text-gray-500 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors">
                     Editar
                  </button>
               </div>
            </div>
         ))}
         
         {/* Add New Card - Quick Action */}
         <div className="bg-gray-50 rounded-3xl border-2 border-dashed border-gray-200 flex flex-col items-center justify-center p-6 text-gray-400 hover:border-blue-400 hover:bg-blue-50/30 hover:text-blue-500 transition-all cursor-pointer min-h-[300px]">
            <div className="w-16 h-16 bg-white rounded-full shadow-sm flex items-center justify-center mb-4">
               <Plus size={32} />
            </div>
            <h3 className="font-bold text-lg">Agregar Personal</h3>
            <p className="text-sm opacity-70">Registrar nuevo médico o empleado</p>
         </div>
      </div>

    </div>
  );
};

export default TodoPersonal;
