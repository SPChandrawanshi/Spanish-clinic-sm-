import React from 'react';
import { Save, Building2, MapPin, Phone, Mail, FileText, Upload } from 'lucide-react';

const ConfigDatosFiscales = () => {
  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Datos Fiscales de la Empresa</h1>
          <p className="text-sm text-gray-500">Configure la información legal y fiscal que aparecerá en sus facturas.</p>
        </div>
        <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-xl font-bold flex items-center gap-2 shadow-lg shadow-blue-200 transition-all">
          <Save size={18} /> Guardar Cambios
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column: Form */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
             <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
                <Building2 className="text-blue-500" size={20} /> Información General
             </h3>
             <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1">
                   <label className="text-xs font-bold text-gray-600 uppercase">Nombre Comercial</label>
                   <input type="text" className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none" defaultValue="Clínica Médica Hispana" />
                </div>
                <div className="space-y-1">
                   <label className="text-xs font-bold text-gray-600 uppercase">Razón Social</label>
                   <input type="text" className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none" defaultValue="Servicios Médicos CMH, S.R.L." />
                </div>
                <div className="space-y-1">
                   <label className="text-xs font-bold text-gray-600 uppercase">RNC</label>
                   <input type="text" className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none" defaultValue="1-31-12345-6" />
                </div>
                <div className="space-y-1">
                   <label className="text-xs font-bold text-gray-600 uppercase">Actividad Económica</label>
                   <select className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none bg-white">
                      <option>Servicios de Salud</option>
                      <option>Consultoría Médica</option>
                      <option>Laboratorio Clínico</option>
                   </select>
                </div>
             </div>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
             <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
                <MapPin className="text-green-500" size={20} /> Dirección y Contacto
             </h3>
             <div className="space-y-4">
                <div className="space-y-1">
                   <label className="text-xs font-bold text-gray-600 uppercase">Dirección Principal</label>
                   <textarea rows="2" className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none resize-none" defaultValue="Av. Abraham Lincoln #105, Piantini, Santo Domingo, D.N."></textarea>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                   <div className="space-y-1">
                      <label className="text-xs font-bold text-gray-600 uppercase">Teléfono Principal</label>
                      <div className="relative">
                         <Phone size={16} className="absolute left-3 top-3 text-gray-400" />
                         <input type="text" className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none" defaultValue="(809) 555-0123" />
                      </div>
                   </div>
                   <div className="space-y-1">
                      <label className="text-xs font-bold text-gray-600 uppercase">Correo Fiscal</label>
                      <div className="relative">
                         <Mail size={16} className="absolute left-3 top-3 text-gray-400" />
                         <input type="email" className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none" defaultValue="facturacion@clinica.com" />
                      </div>
                   </div>
                </div>
             </div>
          </div>
        </div>

        {/* Right Column: Logo & Additional Settings */}
        <div className="space-y-6">
           <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col items-center text-center">
              <h3 className="text-lg font-bold text-gray-800 mb-2">Logo de la Empresa</h3>
              <p className="text-xs text-gray-400 mb-4">Este logo aparecerá en facturas y reportes.</p>
              <div className="w-40 h-40 bg-gray-50 rounded-full border-2 border-dashed border-gray-300 flex items-center justify-center mb-4 group cursor-pointer hover:border-blue-500 hover:bg-blue-50 transition-all">
                 <div className="text-gray-400 group-hover:text-blue-500 text-center">
                    <Upload size={32} className="mx-auto mb-2" />
                    <span className="text-xs font-medium">Click para subir</span>
                 </div>
              </div>
              <p className="text-[10px] text-gray-400">Formatos recomendados: PNG, JPG (Max 2MB)</p>
           </div>

           <div className="bg-gradient-to-br from-blue-600 to-indigo-700 p-6 rounded-2xl shadow-lg text-white">
              <div className="flex items-center gap-2 mb-2 opacity-90">
                 <FileText size={20} />
                 <span className="font-bold">Pie de Factura</span>
              </div>
              <p className="text-xs text-blue-100 mb-3">Mensaje personalizado al final de sus documentos fiscales.</p>
              <textarea 
                className="w-full bg-white/10 border border-white/20 rounded-lg p-3 text-sm text-white placeholder-blue-200 focus:outline-none focus:bg-white/20"
                rows="3"
                placeholder="Gracias por preferir nuestros servicios..."
                defaultValue="Gracias por su preferencia. No se aceptan devoluciones después de 30 días."
              ></textarea>
           </div>
        </div>
      </div>
    </div>
  );
};

export default ConfigDatosFiscales;
