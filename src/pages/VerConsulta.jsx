import React from 'react';
import { 
  ArrowLeft, Calendar, Clock, User, FileText, Activity, 
  Stethoscope, Printer, Share2, Edit 
} from 'lucide-react';
import { useNavigate, useParams } from 'react-router-dom';

const VerConsulta = () => {
  const navigate = useNavigate();
  const { id } = useParams();

  // Mock Data - In a real app, fetch data based on ID
  const consultation = {
    id: id || '10234',
    date: '14 Feb, 2026',
    time: '10:30 AM',
    doctor: 'Dr. Roberto Ramirez',
    specialty: 'Cardiología',
    patient: {
      name: 'Maria Rodriguez',
      id: '001-0234567-8',
      age: 45,
      gender: 'Femenino',
      bloodType: 'O+'
    },
    vitals: {
      bpm: 72,
      temp: 36.5,
      resp: 18,
      pressure: '120/80'
    },
    diagnosis: 'Hipertensión Arterial Primaria (I10)',
    notes: 'Paciente presenta cefalea leve y mareos ocasionales. Se observa presión arterial estable bajo medicación actual. Se recomienda continuar con el tratamiento y monitoreo en casa.',
    prescription: ['Losartán 50mg - 1 cada 12 horas', 'Aspirina 81mg - 1 diaria'],
    studies: ['Ecocardiograma', 'Perfil Lipídico']
  };

  return (
    <div className="max-w-5xl mx-auto p-6 md:p-8 animate-fade-in space-y-6">
      
      {/* Header & Actions */}
      <div className="flex justify-between items-center mb-6">
        <button 
          onClick={() => navigate('/consultorios')} 
          className="flex items-center gap-2 text-gray-500 hover:text-gray-800 font-bold transition-colors"
        >
          <ArrowLeft size={20} />
          <span>Volver al Panel</span>
        </button>
        <div className="flex gap-3">
          <button className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-xl text-gray-600 font-bold hover:bg-gray-50 text-sm shadow-sm transition-all">
            <Printer size={16} /> Imprimir
          </button>
          <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-700 text-sm shadow-lg shadow-blue-200 transition-all">
             <Edit size={16} /> Editar
          </button>
        </div>
      </div>

      {/* Main Content Card */}
      <div className="bg-white rounded-[2rem] shadow-sm border border-gray-100 overflow-hidden">
        
        {/* Banner */}
        <div className="bg-gradient-to-r from-blue-600 to-indigo-700 p-8 text-white">
           <div className="flex justify-between items-start">
              <div>
                 <h1 className="text-2xl font-black mb-1">Consulta Médica #{consultation.id}</h1>
                 <p className="opacity-80 font-bold text-sm flex items-center gap-2">
                    <Calendar size={14} /> {consultation.date} 
                    <span className="mx-1">•</span> 
                    <Clock size={14} /> {consultation.time}
                 </p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm p-3 rounded-xl border border-white/20 text-right">
                 <p className="text-xs font-bold uppercase opacity-80 mb-1">Atendido por</p>
                 <p className="font-extrabold text-lg leading-tight">{consultation.doctor}</p>
                 <p className="text-xs opacity-90">{consultation.specialty}</p>
              </div>
           </div>
        </div>

        <div className="p-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
           
           {/* Column 1: Patient & Vitals */}
           <div className="space-y-8 lg:col-span-1 border-r border-gray-100 lg:pr-8">
              
              {/* Patient Info */}
              <div className="space-y-4">
                 <h3 className="text-xs font-black text-gray-400 uppercase tracking-widest flex items-center gap-2">
                    <User size={14} /> Información del Paciente
                 </h3>
                 <div className="bg-gray-50 p-5 rounded-2xl border border-gray-100">
                    <h4 className="font-extrabold text-gray-800 text-lg mb-1">{consultation.patient.name}</h4>
                    <p className="text-xs font-bold text-blue-600 uppercase tracking-wider mb-4">ID: {consultation.patient.id}</p>
                    
                    <div className="grid grid-cols-2 gap-y-3 gap-x-2 text-sm">
                       <div>
                          <p className="text-xs text-gray-400 font-bold">Edad</p>
                          <p className="font-bold text-gray-700">{consultation.patient.age} Años</p>
                       </div>
                       <div>
                          <p className="text-xs text-gray-400 font-bold">Sexo</p>
                          <p className="font-bold text-gray-700">{consultation.patient.gender}</p>
                       </div>
                       <div>
                           <p className="text-xs text-gray-400 font-bold">Tipo Sangre</p>
                           <p className="font-bold text-gray-700">{consultation.patient.bloodType}</p>
                       </div>
                    </div>
                 </div>
              </div>

              {/* Vitals */}
              <div className="space-y-4">
                 <h3 className="text-xs font-black text-gray-400 uppercase tracking-widest flex items-center gap-2">
                    <Activity size={14} /> Signos Vitales
                 </h3>
                 <div className="grid grid-cols-2 gap-3">
                    <div className="p-3 rounded-xl bg-red-50 text-center border border-red-100">
                       <p className="text-[10px] font-bold text-red-400 uppercase">Pulso</p>
                       <p className="text-xl font-black text-gray-800">{consultation.vitals.bpm} <span className="text-[10px] text-gray-400">bpm</span></p>
                    </div>
                    <div className="p-3 rounded-xl bg-blue-50 text-center border border-blue-100">
                       <p className="text-[10px] font-bold text-blue-400 uppercase">Resp.</p>
                       <p className="text-xl font-black text-gray-800">{consultation.vitals.resp} <span className="text-[10px] text-gray-400">/min</span></p>
                    </div>
                    <div className="p-3 rounded-xl bg-orange-50 text-center border border-orange-100">
                       <p className="text-[10px] font-bold text-orange-400 uppercase">Temp.</p>
                       <p className="text-xl font-black text-gray-800">{consultation.vitals.temp} <span className="text-[10px] text-gray-400">°C</span></p>
                    </div>
                    <div className="p-3 rounded-xl bg-green-50 text-center border border-green-100">
                       <p className="text-[10px] font-bold text-green-400 uppercase">Presión</p>
                       <p className="text-xl font-black text-gray-800">{consultation.vitals.pressure}</p>
                    </div>
                 </div>
              </div>

           </div>

           {/* Column 2 & 3: Clinical Details */}
           <div className="lg:col-span-2 space-y-8">
              
              <div className="space-y-4">
                 <h3 className="text-xs font-black text-gray-400 uppercase tracking-widest flex items-center gap-2">
                    <Stethoscope size={14} /> Diagnóstico Clínico
                 </h3>
                 <div className="p-5 bg-blue-50/50 rounded-2xl border border-blue-100 text-blue-900 font-bold text-lg">
                    {consultation.diagnosis}
                 </div>
              </div>

              <div className="space-y-4">
                 <h3 className="text-xs font-black text-gray-400 uppercase tracking-widest flex items-center gap-2">
                    <FileText size={14} /> Notas de Evolución
                 </h3>
                 <div className="p-6 bg-gray-50 rounded-2xl border border-gray-100 text-gray-700 leading-relaxed font-medium">
                    {consultation.notes}
                 </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-gray-100">
                 <div className="space-y-3">
                    <h3 className="text-xs font-black text-gray-400 uppercase tracking-widest">Receta / Indicaciones</h3>
                    <ul className="space-y-2">
                       {consultation.prescription.map((item, idx) => (
                          <li key={idx} className="flex items-center gap-2 text-sm font-bold text-gray-700">
                             <div className="w-1.5 h-1.5 rounded-full bg-purple-500"></div> {item}
                          </li>
                       ))}
                    </ul>
                 </div>
                 <div className="space-y-3">
                    <h3 className="text-xs font-black text-gray-400 uppercase tracking-widest">Estudios Solicitados</h3>
                    <ul className="space-y-2">
                       {consultation.studies.map((item, idx) => (
                          <li key={idx} className="flex items-center gap-2 text-sm font-bold text-gray-700">
                             <div className="w-1.5 h-1.5 rounded-full bg-indigo-500"></div> {item}
                          </li>
                       ))}
                    </ul>
                 </div>
              </div>

           </div>

        </div>
      </div>
    </div>
  );
};

export default VerConsulta;
