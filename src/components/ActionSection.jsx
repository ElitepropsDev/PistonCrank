import React, { useState } from 'react';

export default function ActionSection() {
  const [formData, setFormData] = useState({
    fullName: '',
    whatsappNumber: '',
    email: '',
    city: '',
    location: '',
    educationLevel: '',
    tradeInterest: ''
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  // STUDENT WHATSAPP ROUTE (PRESERVED)
  const handleStudentSubmit = (e) => {
    e.preventDefault();

    // Check that all fields are filled out
    const isFormIncomplete = Object.values(formData).some(value => !value.trim());
    if (isFormIncomplete) {
      alert("Please fill in all required fields.");
      return;
    }
    
    const message = `*New Student Application Profile* 🚀\n\n` +
      `👤 *Name:* ${formData.fullName}\n` +
      `📞 *WhatsApp:* ${formData.whatsappNumber}\n` +
      `📧 *Email:* ${formData.email}\n` +
      `🏙️ *City:* ${formData.city}\n` +
      `📍 *Area/Address:* ${formData.location}\n` +
      `🎓 *Education:* ${formData.educationLevel}\n` +
      `🛠️ *Trade Interest:* ${formData.tradeInterest}`;

    const encodedMessage = encodeURIComponent(message);
    window.open(`https://wa.me/2349166354181?text=${encodedMessage}`, '_blank');
  };

  return (
    <section id="form" className="relative bg-slate-950 text-white py-10 px-4 sm:px-6 lg:px-8 border-t border-white/5">
      {/* INJECTED PINK & DEEP VIOLET BASE RADIUS GLOW */}
      <div 
        className="absolute inset-0 pointer-events-none opacity-40 mix-blend-screen"
        style={{
          backgroundImage: `
            radial-gradient(circle at 50% 60%, rgba(219, 39, 119, 0.35) 0%, transparent 55%)
          `
        }}
      />

      <div className="max-w-xl mx-auto relative z-10 space-y-8">
        <div className="text-center space-y-3">
          <span className="text-xs font-bold tracking-widest text-pink-400 uppercase bg-pink-500/10 border border-pink-500/20 px-3 py-1 rounded-full">
            Interested?
          </span>
          
          <h2 className="text-lg sm:text-xl font-bold text-white">
            Fill out the form below and we will contact you
          </h2>
        </div>

        <form onSubmit={handleStudentSubmit} className="backdrop-blur-md bg-slate-900/40 border border-white/10 p-6 sm:p-8 rounded-2xl space-y-5 shadow-2xl">
          {/* FULL NAME */}
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">Full Name</label>
            <input 
              type="text" name="fullName" required value={formData.fullName} onChange={handleInputChange}
              placeholder="John Doe"
              className="w-full bg-slate-950 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-pink-500 transition-colors"
            />
          </div>

          {/* WHATSAPP NUMBER */}
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">WhatsApp Phone Number</label>
            <input 
              type="tel" name="whatsappNumber" required value={formData.whatsappNumber} onChange={handleInputChange}
              placeholder="e.g., 08012345678"
              className="w-full bg-slate-950 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-pink-500 transition-colors"
            />
          </div>

          {/* EMAIL ADDRESS */}
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">Email Address</label>
            <input 
              type="email" name="email" required value={formData.email} onChange={handleInputChange}
              placeholder="john@example.com"
              className="w-full bg-slate-950 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-pink-500 transition-colors"
            />
          </div>

          {/* CITY DROPDOWN */}
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">City</label>
            <select name="city" required value={formData.city} onChange={handleInputChange}
              className="w-full bg-slate-950 border border-white/10 rounded-xl px-4 py-3 text-sm text-slate-300 focus:outline-none focus:border-pink-500 transition-colors"
            >
              <option value="" disabled>Select City</option>
              <option value="Lagos">Lagos</option>
              <option value="Abuja">Abuja</option>
            </select>
          </div>

          {/* WHERE DO YOU LIVE? */}
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">Where do you live?</label>
            <input 
              type="text" name="location" required value={formData.location} onChange={handleInputChange}
              placeholder="e.g., Gbagada, Ikeja, Jahi"
              className="w-full bg-slate-950 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-pink-500 transition-colors"
            />
          </div>

          {/* HIGHEST EDUCATION LEVEL */}
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">Highest Education Level</label>
            <select name="educationLevel" required value={formData.educationLevel} onChange={handleInputChange}
              className="w-full bg-slate-950 border border-white/10 rounded-xl px-4 py-3 text-sm text-slate-300 focus:outline-none focus:border-pink-500 transition-colors"
            >
              <option value="" disabled>Select Education Level</option>
              <option value="University Graduate">University Graduate</option>
              <option value="Secondary School">Secondary School</option>
              <option value="Other">Other</option>
            </select>
          </div>

          {/* COURSE INTERESTED IN */}
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">Course Interested In</label>
            <select name="tradeInterest" required value={formData.tradeInterest} onChange={handleInputChange}
              className="w-full bg-slate-950 border border-white/10 rounded-xl px-4 py-3 text-sm text-slate-300 focus:outline-none focus:border-pink-500 transition-colors"
            >
              <option value="" disabled>Select a Course</option>
              <option value="Auto Diagnostics">Auto Diagnostics</option>
              <option value="Auto Preventive Maintenance">Auto Preventive Maintenance</option>
              <option value="Auto Painting">Auto Painting</option>
              <option value="Residential AC & Fridge Maintenance">Residential AC & Fridge Maintenance</option>
            </select>
          </div>

          <button 
            type="submit"
            className="w-full mt-2 py-3 rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 text-white font-bold text-sm tracking-wide hover:opacity-90 transition-opacity uppercase"
          >
            Submit 
          </button>
        </form>
      </div>
    </section>
  );
}