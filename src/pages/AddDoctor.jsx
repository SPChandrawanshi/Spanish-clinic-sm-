import React, { useState } from 'react';
import { User, Mail, Phone, MapPin, Lock, Briefcase, Award, GraduationCap, Building, Calendar, Clock, Upload, X, Save } from 'lucide-react';

const AddDoctor = () => {
    const [formData, setFormData] = useState({
        firstName: '', middleName: '', lastName: '',
        gender: '', dateOfBirth: '', bloodGroup: '',
        email: '', mobile: '', alternativeContact: '',
        address: '', city: '', state: '', postalCode: '',
        password: '', reEnterPassword: '',
        designation: '', department: '', specialization: '',
        experience: '', licenseNumber: '', licenseExpiryDate: '',
        education: '', certifications: '',
        joiningDate: '', employeeId: '', roomCabinNumber: '',
        availableDays: '', startTime: '', endTime: '',
        emergencyContactName: '', emergencyContactNumber: '', relationship: ''
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prevState => ({ ...prevState, [name]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log('Form Data Submitted:', formData);
        // Handle submission logic here
    };

    const SectionHeader = ({ icon: Icon, title }) => (
        <div className="flex items-center gap-2 mb-6 border-b border-gray-100 pb-2">
            <Icon size={20} className="text-blue-600" />
            <h3 className="text-lg font-bold text-gray-800">{title}</h3>
        </div>
    );

    const InputField = ({ label, name, type = "text", placeholder, required = false, colSpan = 1 }) => (
        <div className={`space-y-2 ${colSpan === 2 ? 'col-span-1 md:col-span-2' : ''}`}>
            <label className="text-xs font-bold text-gray-500 uppercase tracking-wide">{label}{required && <span className="text-red-500">*</span>}</label>
            <input 
                type={type} 
                name={name} 
                value={formData[name]} 
                onChange={handleChange} 
                placeholder={placeholder}
                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all placeholder:text-gray-400"
            />
        </div>
    );

    const SelectField = ({ label, name, options, required = false }) => (
        <div className="space-y-2">
            <label className="text-xs font-bold text-gray-500 uppercase tracking-wide">{label}{required && <span className="text-red-500">*</span>}</label>
            <select 
                name={name} 
                value={formData[name]} 
                onChange={handleChange}
                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all text-gray-700"
            >
                <option value="">Select {label}</option>
                {options.map(opt => <option key={opt} value={opt}>{opt}</option>)}
            </select>
        </div>
    );

    const FileUpload = ({ label }) => (
        <div className="space-y-2">
            <label className="text-xs font-bold text-gray-500 uppercase tracking-wide">{label}</label>
            <div className="border-2 border-dashed border-blue-100 rounded-xl p-6 flex flex-col items-center justify-center bg-blue-50/30 hover:bg-blue-50/50 transition-colors cursor-pointer group">
                 <div className="p-3 bg-white rounded-full shadow-sm mb-3 group-hover:scale-110 transition-transform">
                    <Upload size={20} className="text-blue-500" />
                 </div>
                 <button className="text-xs font-bold text-blue-600 mb-1">Choose file</button>
                 <span className="text-[10px] text-gray-400">or drag and drop file here</span>
            </div>
        </div>
    );

    return (
        <div className="max-w-5xl mx-auto p-6 md:p-8 animate-fade-in space-y-8">
            {/* Header */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div className="flex items-center gap-4">
                   <div className="w-16 h-16 rounded-2xl bg-blue-100 flex items-center justify-center text-blue-600 shadow-sm">
                      <User size={32} />
                   </div>
                   <div>
                      <h1 className="text-2xl font-black text-gray-800 tracking-tight">Add Doctor</h1>
                      <p className="text-sm font-medium text-gray-500">Fill all the required information to register a new doctor</p>
                   </div>
                </div>
            </div>

            <form onSubmit={handleSubmit} className="bg-white rounded-[2rem] shadow-sm border border-gray-100 p-8 space-y-10">
                
                {/* Personal Information */}
                <div>
                    <SectionHeader icon={User} title="Personal Information" />
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <InputField label="First Name" name="firstName" required />
                        <InputField label="Middle Name" name="middleName" />
                        <InputField label="Last Name" name="lastName" />
                        <SelectField label="Gender" name="gender" options={['Male', 'Female', 'Other']} required />
                        <InputField label="Date Of Birth" name="dateOfBirth" type="date" required />
                        <SelectField label="Blood Group" name="bloodGroup" options={['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-']} />
                    </div>
                </div>

                {/* Contact Information */}
                <div>
                    <SectionHeader icon={MapPin} title="Contact Information" />
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <InputField label="Email" name="email" type="email" required />
                        <InputField label="Mobile" name="mobile" type="tel" required />
                        <InputField label="Alternative Contact" name="alternativeContact" type="tel" />
                        <div className="md:col-span-3">
                             <div className="space-y-2">
                                <label className="text-xs font-bold text-gray-500 uppercase tracking-wide">Address</label>
                                <textarea name="address" rows="2" className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all placeholder:text-gray-400 resize-none"></textarea>
                            </div>
                        </div>
                        <InputField label="City" name="city" />
                        <InputField label="State" name="state" />
                        <InputField label="Postal Code" name="postalCode" />
                    </div>
                </div>

                {/* Account Information */}
                <div>
                     <SectionHeader icon={Lock} title="Account Information" />
                     <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <InputField label="Password" name="password" type="password" required />
                        <InputField label="Re-Enter Password" name="reEnterPassword" type="password" required />
                     </div>
                </div>

                {/* Professional Information */}
                <div>
                    <SectionHeader icon={Briefcase} title="Professional Information" />
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <InputField label="Designation" name="designation" required />
                        <SelectField label="Select Department" name="department" options={['Cardiology', 'Neurology', 'Pediatrics', 'Orthopedics']} required />
                        <InputField label="Specialization" name="specialization" required />
                        <InputField label="Experience (Years)" name="experience" type="number" required />
                        <InputField label="License Number" name="licenseNumber" required />
                        <InputField label="License Expiry Date" name="licenseExpiryDate" type="date" />
                        <div className="md:col-span-3 space-y-2">
                            <label className="text-xs font-bold text-gray-500 uppercase tracking-wide">Education</label>
                            <textarea name="education" rows="2" className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all placeholder:text-gray-400 resize-none" required></textarea>
                        </div>
                        <div className="md:col-span-3 space-y-2">
                            <label className="text-xs font-bold text-gray-500 uppercase tracking-wide">Certifications</label>
                            <textarea name="certifications" rows="2" className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all placeholder:text-gray-400 resize-none"></textarea>
                        </div>
                    </div>
                </div>

                {/* Hospital Specific Information */}
                <div>
                    <SectionHeader icon={Building} title="Hospital Specific Information" />
                     <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <InputField label="Joining Date" name="joiningDate" type="date" required />
                        <InputField label="Employee ID" name="employeeId" required />
                        <InputField label="Room/Cabin Number" name="roomCabinNumber" />
                     </div>
                </div>

                {/* Availability Information */}
                <div>
                    <SectionHeader icon={Clock} title="Availability Information" />
                     <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <SelectField label="Available Days" name="availableDays" options={['Mon-Fri', 'Mon-Sat', 'Weekends']} required />
                        <InputField label="Start Time" name="startTime" type="time" required />
                        <InputField label="End Time" name="endTime" type="time" required />
                     </div>
                </div>

                 {/* Emergency Contact Information */}
                 <div>
                    <SectionHeader icon={Phone} title="Emergency Contact Information" />
                     <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <InputField label="Emergency Contact Name" name="emergencyContactName" />
                        <InputField label="Emergency Contact Number" name="emergencyContactNumber" type="tel" />
                        <InputField label="Relationship" name="relationship" />
                     </div>
                </div>

                {/* Documents */}
                <div>
                     <SectionHeader icon={Upload} title="Documents" />
                     <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <FileUpload label="Profile Photo" />
                        <FileUpload label="License Document" />
                        <FileUpload label="Education Certificate" />
                        <FileUpload label="Additional Documents" />
                     </div>
                </div>

                {/* Action Buttons */}
                <div className="flex justify-end gap-4 pt-8 border-t border-gray-100">
                    <button type="button" className="px-8 py-3 rounded-xl border border-gray-200 text-gray-500 font-bold hover:bg-gray-50 transition-colors uppercase tracking-widest text-xs flex items-center gap-2">
                        <X size={16} /> Cancel
                    </button>
                    <button type="submit" className="px-8 py-3 rounded-xl bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white font-bold shadow-lg shadow-red-200 transition-all transform hover:scale-[1.02] uppercase tracking-widest text-xs flex items-center gap-2">
                        <Save size={16} /> Submit
                    </button>
                </div>

            </form>
        </div>
    );
};

export default AddDoctor;
