import React, { useState } from 'react';
// YENİ İKONLAR: X, Bell, Shield, Database, LogOut
import { LayoutDashboard, Table, Settings, ArrowRightLeft, UserCircle, X, Bell, Shield, Database, LogOut } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

const Sidebar = () => {
  const location = useLocation();
  
  // YENİ: Modal (Açılır Pencere) Kontrolleri
  const [ayarlarAcik, setAyarlarAcik] = useState(false);
  const [profilAcik, setProfilAcik] = useState(false);

  return (
    <>
      <div className="w-64 bg-slate-900 text-slate-300 min-h-screen p-4 flex flex-col shadow-2xl relative z-10">
        {/* Logo Alanı */}
        <div className="mb-8 text-center border-b border-slate-700 pb-6 pt-2">
          <h2 className="text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300 tracking-wider">
            MAKROPANEL
          </h2>
          <p className="text-xs text-slate-500 mt-1 tracking-widest uppercase">ERP Veri Sistemi</p>
        </div>
        
        {/* Menü Linkleri */}
        <ul className="flex flex-col gap-2 flex-1">
          <Link to="/" className={`flex items-center gap-3 p-3 rounded-xl font-medium transition-all duration-300 ${location.pathname === '/' ? 'bg-blue-600 text-white shadow-lg shadow-blue-900/50' : 'hover:bg-slate-800 hover:text-white'}`}>
            <LayoutDashboard size={20} /> Dashboard
          </Link>
          
          <Link to="/tablo" className={`flex items-center gap-3 p-3 rounded-xl font-medium transition-all duration-300 ${location.pathname === '/tablo' ? 'bg-blue-600 text-white shadow-lg shadow-blue-900/50' : 'hover:bg-slate-800 hover:text-white'}`}>
            <Table size={20} /> Veri Tablosu
          </Link>

          <Link to="/cevirici" className={`flex items-center gap-3 p-3 rounded-xl font-medium transition-all duration-300 ${location.pathname === '/cevirici' ? 'bg-blue-600 text-white shadow-lg shadow-blue-900/50' : 'hover:bg-slate-800 hover:text-white'}`}>
            <ArrowRightLeft size={20} /> Döviz Çevirici
          </Link>
          
          {/* YENİ: Ayarlar Butonuna Tıklama Özelliği Eklendi */}
          <li onClick={() => setAyarlarAcik(true)} className="flex items-center gap-3 hover:bg-slate-800 hover:text-white p-3 rounded-xl font-medium cursor-pointer transition-all duration-300 mt-2">
            <Settings size={20} /> Sistem Ayarları
          </li>
        </ul>

        {/* YENİ: Yönetici Profil Alanına Tıklama Özelliği Eklendi */}
        <div onClick={() => setProfilAcik(true)} className="mt-auto bg-slate-800/50 p-4 rounded-xl border border-slate-700 flex items-center gap-3 hover:bg-slate-800 hover:border-slate-600 transition-all duration-300 cursor-pointer">
          <UserCircle size={38} className="text-blue-400" />
          <div className="flex flex-col">
            <span className="text-sm font-bold text-slate-100">Vahap Mayda</span>
            <span className="text-xs text-slate-400 font-medium">Sistem Yöneticisi</span>
          </div>
        </div>
      </div>

      {/* ---------------------------------------------------- */}
      {/* 1. SİSTEM AYARLARI MODALI (AÇILIR PENCERE) */}
      {/* ---------------------------------------------------- */}
      {ayarlarAcik && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white p-6 rounded-2xl w-full max-w-md relative shadow-2xl animate-in fade-in zoom-in duration-300">
            <button onClick={() => setAyarlarAcik(false)} className="absolute top-4 right-4 text-slate-400 hover:text-red-500 bg-slate-100 rounded-full p-1 transition-colors">
              <X size={24} />
            </button>
            <h2 className="text-2xl font-bold mb-6 text-slate-800 flex items-center gap-2">
              <Settings className="text-blue-600" /> Sistem Ayarları
            </h2>
            
            <div className="flex flex-col gap-4">
              <div className="flex items-center justify-between p-3 border border-slate-200 rounded-xl hover:bg-slate-50 transition-colors">
                <div className="flex items-center gap-3">
                  <Database className="text-slate-500" size={20} />
                  <div>
                    <h4 className="font-semibold text-slate-700 text-sm">Otomatik Yedekleme (SQL)</h4>
                    <p className="text-xs text-slate-500">Her gece 03:00'te veritabanını yedekle</p>
                  </div>
                </div>
                {/* Açık Toggle Switch Görünümü */}
                <div className="w-11 h-6 bg-blue-600 rounded-full relative cursor-pointer shadow-inner">
                  <div className="w-4 h-4 bg-white rounded-full absolute top-1 right-1 shadow-sm"></div>
                </div>
              </div>

              <div className="flex items-center justify-between p-3 border border-slate-200 rounded-xl hover:bg-slate-50 transition-colors">
                <div className="flex items-center gap-3">
                  <Bell className="text-slate-500" size={20} />
                  <div>
                    <h4 className="font-semibold text-slate-700 text-sm">Kritik Enflasyon Uyarısı</h4>
                    <p className="text-xs text-slate-500">Veri %50'yi aşarsa E-posta gönder</p>
                  </div>
                </div>
                {/* Açık Toggle Switch Görünümü */}
                <div className="w-11 h-6 bg-blue-600 rounded-full relative cursor-pointer shadow-inner">
                  <div className="w-4 h-4 bg-white rounded-full absolute top-1 right-1 shadow-sm"></div>
                </div>
              </div>

              <div className="flex items-center justify-between p-3 border border-slate-200 rounded-xl hover:bg-slate-50 transition-colors">
                <div className="flex items-center gap-3">
                  <Shield className="text-slate-500" size={20} />
                  <div>
                    <h4 className="font-semibold text-slate-700 text-sm">İki Faktörlü Doğrulama</h4>
                    <p className="text-xs text-slate-500">Girişlerde SMS kodu iste</p>
                  </div>
                </div>
                {/* Kapalı Toggle Switch Görünümü */}
                <div className="w-11 h-6 bg-slate-300 rounded-full relative cursor-pointer shadow-inner">
                  <div className="w-4 h-4 bg-white rounded-full absolute top-1 left-1 shadow-sm"></div>
                </div>
              </div>
            </div>
            
            <button onClick={() => setAyarlarAcik(false)} className="w-full mt-6 bg-slate-800 text-white py-2.5 rounded-xl font-semibold hover:bg-slate-900 transition-colors">
              Ayarları Kaydet
            </button>
          </div>
        </div>
      )}

      {/* ---------------------------------------------------- */}
      {/* 2. YÖNETİCİ PROFİLİ MODALI (AÇILIR PENCERE) */}
      {/* ---------------------------------------------------- */}
      {profilAcik && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white p-6 rounded-3xl w-full max-w-sm relative shadow-2xl animate-in fade-in zoom-in duration-300 text-center">
            <button onClick={() => setProfilAcik(false)} className="absolute top-4 right-4 text-slate-400 hover:text-red-500 bg-slate-100 rounded-full p-1 transition-colors">
              <X size={24} />
            </button>
            
            <div className="w-24 h-24 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4 border-4 border-white shadow-lg">
              <UserCircle size={64} className="text-blue-600" />
            </div>
            
            <h2 className="text-2xl font-bold text-slate-800">Vahap Mayda</h2>
            <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mt-2 inline-block">
              Sistem Yöneticisi (Admin)
            </span>
            
            <div className="text-left mt-6 bg-slate-50 p-4 rounded-xl border border-slate-100">
              <div className="flex justify-between mb-2">
                <span className="text-slate-500 text-sm">Departman:</span>
                <span className="font-semibold text-slate-700 text-sm">Yazılım & ERP</span>
              </div>
              <div className="flex justify-between mb-2">
                <span className="text-slate-500 text-sm">Yetki Seviyesi:</span>
                <span className="font-semibold text-slate-700 text-sm">Tam Erişim</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500 text-sm">Son Giriş:</span>
                <span className="font-semibold text-green-600 text-sm">Şu an Aktif</span>
              </div>
            </div>
            
            <button onClick={() => { alert("Güvenli çıkış yapıldı!"); setProfilAcik(false); }} className="w-full mt-4 flex items-center justify-center gap-2 text-red-600 hover:bg-red-50 py-2.5 rounded-xl font-semibold transition-colors border border-red-100">
              <LogOut size={18} /> Oturumu Kapat
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default Sidebar;