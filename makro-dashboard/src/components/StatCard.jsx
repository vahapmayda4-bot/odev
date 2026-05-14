import React from 'react';

// Kartımız dışarıdan başlık (title), değer (value), ikon ve kritiklik durumu alıyor
const StatCard = ({ title, value, icon, description, isCritical }) => {
  return (
    <div className={`p-6 rounded-xl border transition-all duration-300 hover:shadow-lg hover:-translate-y-1 ${
        isCritical ? 'bg-red-50 border-red-200' : 'bg-white border-slate-200 shadow-sm'
      }`}>
      
      <div className="flex justify-between items-center mb-4">
        <h3 className={`text-sm font-semibold ${isCritical ? 'text-red-700' : 'text-slate-500'}`}>
          {title}
        </h3>
        {/* İkonun arka plan rengi */}
        <div className={`p-3 rounded-lg ${isCritical ? 'bg-red-100 text-red-600' : 'bg-blue-50 text-blue-600'}`}>
          {icon}
        </div>
      </div>
      
      <div>
        <h2 className="text-3xl font-bold text-slate-800">{value}</h2>
        {/* YBS Dokunuşu: Karar destek açıklaması */}
        <p className={`text-xs mt-2 font-medium ${isCritical ? 'text-red-600 font-bold' : 'text-slate-400'}`}>
          {isCritical ? `⚠️ Uyarı: ${description}` : description}
        </p>
      </div>
      
    </div>
  );
};

export default StatCard;