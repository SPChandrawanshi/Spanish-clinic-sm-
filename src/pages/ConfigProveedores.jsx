import React from 'react';
import { Plus, Search, MapPin, Phone, Mail, MoreHorizontal } from 'lucide-react';

const ConfigProveedores = () => {
   const suppliers = [
      { id: 1, name: 'Farmacéutica Nacional, S.A.', rnc: '1-01-99999-9', category: 'Medicamentos', contact: 'Juan Pérez', phone: '(809) 555-0001', email: 'ventas@farnasa.com', status: 'Activo' },
      { id: 2, name: 'Suministros Médicos Globales', rnc: '1-02-88888-8', category: 'Insumos', contact: 'Maria Garcia', phone: '(809) 555-0002', email: 'ordenes@smg.com', status: 'Activo' },
      { id: 3, name: 'Tecnología Hospitalaria SRL', rnc: '1-03-77777-7', category: 'Equipos', contact: 'Roberto Diaz', phone: '(809) 555-0003', email: 'soporte@techosp.com', status: 'Activo' },
      { id: 4, name: 'Servicios de Limpieza Express', rnc: '1-04-66666-6', category: 'Servicios', contact: 'Ana Lopez', phone: '(809) 555-0004', email: 'info@limpieza.com', status: 'Inactivo' },
      { id: 5, name: 'Distribuidora del Caribe', rnc: '1-05-55555-5', category: 'General', contact: 'Pedro Sanchez', phone: '(809) 555-0005', email: 'contacto@distcaribe.com', status: 'Activo' },
   ];

   return (
      <div className="space-y-6 animate-fade-in">
         <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div>
               <h1 className="text-2xl font-bold text-gray-800">Directorio de Proveedores</h1>
               <p className="text-sm text-gray-500">Gestione la información de sus suplidores y acreedores.</p>
            </div>
            <button className="bg-blue-600 text-white px-5 py-2.5 rounded-xl text-sm font-bold flex items-center gap-2 hover:bg-blue-700 shadow-lg shadow-blue-200 transition-all">
               <Plus size={18} /> Registrar Proveedor
            </button>
         </div>

         {/* Search Bar */}
         <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-4">
            <div className="relative flex-1">
               <Search size={18} className="absolute left-3 top-2.5 text-gray-400" />
               <input 
                  type="text" 
                  placeholder="Buscar proveedor..." 
                  className="w-full pl-10 pr-4 py-2 bg-gray-50 border-none rounded-xl text-sm focus:ring-2 focus:ring-blue-500 outline-none" 
               />
            </div>
            <select className="px-4 py-2 bg-gray-50 border-none rounded-xl text-sm font-medium text-gray-600 focus:ring-2 focus:ring-blue-500 outline-none">
               <option>Todas las Categorías</option>
               <option>Medicamentos</option>
               <option>Insumos</option>
               <option>Equipos</option>
               <option>Servicios</option>
            </select>
         </div>

         <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
            {suppliers.map((supplier) => (
               <div key={supplier.id} className="bg-white rounded-2xl border border-gray-100 p-5 hover:shadow-lg transition-all group relative overflow-hidden">
                  <div className={`absolute top-0 right-0 w-16 h-16 opacity-5 rounded-bl-full -mr-2 -mt-2 transition-all group-hover:scale-110 ${
                     supplier.status === 'Activo' ? 'bg-blue-600' : 'bg-gray-400'
                  }`}></div>
                  
                  <div className="flex justify-between items-start mb-4">
                     <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center font-bold text-gray-500 text-lg">
                        {supplier.name.charAt(0)}
                     </div>
                     <button className="text-gray-400 hover:text-gray-600">
                        <MoreHorizontal size={20} />
                     </button>
                  </div>

                  <h3 className="font-bold text-gray-800 text-lg leading-tight mb-1">{supplier.name}</h3>
                  <div className="flex items-center gap-2 mb-4">
                     <span className="text-[10px] uppercase font-bold text-gray-400 tracking-wider disabled">RNC: {supplier.rnc}</span>
                     <span className="text-gray-300">•</span>
                     <span className="text-[10px] font-bold text-blue-600 bg-blue-50 px-2 py-0.5 rounded">{supplier.category}</span>
                  </div>

                  <div className="space-y-3">
                     <div className="flex items-center gap-3 text-sm text-gray-600">
                        <Phone size={16} className="text-gray-400" />
                        <span>{supplier.phone}</span>
                     </div>
                     <div className="flex items-center gap-3 text-sm text-gray-600">
                        <Mail size={16} className="text-gray-400" />
                        <span className="truncate">{supplier.email}</span>
                     </div>
                     <div className="flex items-center gap-3 text-sm text-gray-600">
                        <MapPin size={16} className="text-gray-400" />
                        <span className="truncate">Santo Domingo, DN</span>
                     </div>
                  </div>

                  <div className="mt-5 pt-4 border-t border-gray-50 flex justify-between items-center">
                     <div className="flex flex-col">
                        <span className="text-[10px] text-gray-400 font-bold uppercase">Contacto</span>
                        <span className="text-sm font-medium text-gray-700">{supplier.contact}</span>
                     </div>
                     <button className="text-blue-600 text-sm font-bold hover:bg-blue-50 px-3 py-1.5 rounded-lg transition-colors">
                        Ver Perfil
                     </button>
                  </div>
               </div>
            ))}
         </div>
      </div>
   );
};

export default ConfigProveedores;
