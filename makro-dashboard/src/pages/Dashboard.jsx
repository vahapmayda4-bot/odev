import React, { useState, useEffect } from 'react';
import StatCard from '../components/StatCard';
// YENİ İKONLAR EKLENDİ: Activity ve Clock
import { DollarSign, Euro, PoundSterling, TrendingUp, X, Activity, Clock } from 'lucide-react'; 
import { fetchMakroVeriler } from '../services/api'; 
import { LineChart, Line, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const Dashboard = () => {
  const [kurlar, setKurlar] = useState({ dolar: "...", euro: "...", sterlin: "..." });
  
  // MODAL KONTROLÜ
  const [modalAcik, setModalAcik] = useState(false);
  const [seciliGrafik, setSeciliGrafik] = useState({ baslik: '', veri: [], renk: '#3b82f6', sembol: '' });

  // GÜNCEL TARİH VE SAAT (Otomatik Alır)
  const bugun = new Date().toLocaleDateString('tr-TR');
  const saat = new Date().toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' });

  useEffect(() => {
    const verileriGetir = async () => {
      const data = await fetchMakroVeriler();
      if (data) setKurlar(data);
    };
    verileriGetir();
  }, []);

  // GRAFİK VERİLERİ 
  const dolarVeri = [
    { ay: 'Haz', kur: 23.5 }, { ay: 'Ağu', kur: 26.7 }, { ay: 'Eki', kur: 28.1 }, 
    { ay: 'Ara', kur: 29.4 }, { ay: 'Şub', kur: 31.0 }, { ay: 'Nis', kur: 32.5 }
  ];

  const euroVeri = [
    { ay: 'Haz', kur: 25.8 }, { ay: 'Ağu', kur: 29.1 }, { ay: 'Eki', kur: 29.8 }, 
    { ay: 'Ara', kur: 32.1 }, { ay: 'Şub', kur: 33.5 }, { ay: 'Nis', kur: 35.2 }
  ];

  const sterlinVeri = [
    { ay: 'Haz', kur: 29.5 }, { ay: 'Ağu', kur: 33.8 }, { ay: 'Eki', kur: 34.2 }, 
    { ay: 'Ara', kur: 37.1 }, { ay: 'Şub', kur: 39.2 }, { ay: 'Nis', kur: 41.2 }
  ];

  const anaGrafikVerisi = [
    { donem: '22-Ç3', enflasyon: 83.4, buyume: 3.9 },
    { donem: '23-Ç1', enflasyon: 50.5, buyume: 4.0 },
    { donem: '23-Ç3', enflasyon: 61.5, buyume: 5.9 },
    { donem: '24-Ç1', enflasyon: 68.5, buyume: 5.7 },
  ];

  const grafigiGoster = (tip) => {
    if (tip === 'USD') {
      setSeciliGrafik({ baslik: 'Dolar (USD) Trendi', veri: dolarVeri, renk: '#2563eb', sembol: '$' });
    } else if (tip === 'EUR') {
      setSeciliGrafik({ baslik: 'Euro (EUR) Trendi', veri: euroVeri, renk: '#10b981', sembol: '€' });
    } else if (tip === 'GBP') {
      setSeciliGrafik({ baslik: 'Sterlin (GBP) Trendi', veri: sterlinVeri, renk: '#8b5cf6', sembol: '£' });
    }
    setModalAcik(true);
  };

  return (
    <div className="p-8 w-full bg-slate-50 min-h-screen">
      
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-slate-800 mb-2">Yönetici Özeti (Dashboard)</h1>
        <p className="text-slate-500">Verilerin üzerine tıklayarak detaylı trend analizlerini görebilirsiniz.</p>
      </div>
      
      {/* --- YENİ: YAPAY ZEKA PİYASA ÖZETİ BANNER'I --- */}
      <div className="bg-gradient-to-r from-slate-900 via-blue-950 to-slate-900 rounded-2xl p-5 mb-8 shadow-xl border border-slate-800 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-center gap-4 text-white">
          <div className="bg-blue-500/20 p-3 rounded-xl border border-blue-400/30 shrink-0">
            <Activity size={28} className="text-blue-400 animate-pulse" />
          </div>
          <div>
            <h3 className="font-bold text-lg text-blue-50 tracking-wide">Sistem & Piyasa Özeti</h3>
            <p className="text-sm text-slate-300 mt-1 leading-relaxed">
              Uluslararası API'den alınan güncel kurlara göre döviz piyasasında yukarı yönlü baskı devam ediyor. 
              İç piyasada yıllık <span className="font-bold text-red-400">enflasyon risk barındırırken</span>, 
              son çeyrekteki <span className="font-bold text-green-400">%5.7'lik büyüme</span> pozitif bir direnç noktası oluşturuyor.
            </p>
          </div>
        </div>
        
        {/* Son Güncelleme Saati */}
        <div className="shrink-0 flex items-center gap-2 bg-slate-800/80 px-4 py-2.5 rounded-lg border border-slate-700 shadow-inner">
          <Clock size={16} className="text-blue-400" />
          <span className="text-xs font-semibold text-slate-200">
            Son Senkronizasyon: <span className="text-blue-300 ml-1">{bugun} {saat}</span>
          </span>
        </div>
      </div>
      {/* --- BİTİŞ: YAPAY ZEKA ÖZETİ --- */}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div onClick={() => grafigiGoster('USD')} className="cursor-pointer transform hover:scale-105 transition-all duration-300 shadow-sm hover:shadow-md rounded-2xl">
          <StatCard title="Güncel Kur (USD)" value={`${kurlar.dolar} ₺`} icon={<DollarSign size={24} />} description="Trend için tıklayın" isCritical={false} />
        </div>

        <div onClick={() => grafigiGoster('EUR')} className="cursor-pointer transform hover:scale-105 transition-all duration-300 shadow-sm hover:shadow-md rounded-2xl">
          <StatCard title="Güncel Kur (EUR)" value={`${kurlar.euro} ₺`} icon={<Euro size={24} />} description="Trend için tıklayın" isCritical={false} />
        </div>

        <div onClick={() => grafigiGoster('GBP')} className="cursor-pointer transform hover:scale-105 transition-all duration-300 shadow-sm hover:shadow-md rounded-2xl">
          <StatCard title="İngiliz Sterlini (GBP)" value={`${kurlar.sterlin} ₺`} icon={<PoundSterling size={24} />} description="Trend için tıklayın" isCritical={false} />
        </div>

        <div className="shadow-sm rounded-2xl">
          <StatCard title="Yıllık Enflasyon (TÜFE)" value="% 68.5" icon={<TrendingUp size={24} />} description="Güncel TÜİK Verisi" isCritical={true} />
        </div>
      </div>

      {/* ANA TREND GRAFİĞİ */}
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
        <h2 className="text-xl font-bold text-slate-800 mb-6">Enflasyon ve Büyüme Trendi</h2>
        <div className="w-full h-80">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={anaGrafikVerisi}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="donem" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line type="monotone" name="Enflasyon" dataKey="enflasyon" stroke="#ef4444" strokeWidth={3} />
              <Line type="monotone" name="Büyüme" dataKey="buyume" stroke="#22c55e" strokeWidth={3} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* DİNAMİK KUR MODALI */}
      {modalAcik && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white p-6 rounded-3xl w-full max-w-2xl relative shadow-2xl animate-in zoom-in duration-300">
            <button onClick={() => setModalAcik(false)} className="absolute top-4 right-4 text-slate-400 hover:text-red-500 bg-slate-100 rounded-full p-1">
              <X size={24} />
            </button>
            
            <div className="mb-6">
              <h2 className="text-2xl font-bold text-slate-800 flex items-center gap-2">
                {seciliGrafik.baslik}
              </h2>
              <p className="text-slate-500 text-sm mt-1">Son 1 yıllık değişim grafiği</p>
            </div>
            
            <div className="w-full h-72">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={seciliGrafik.veri}>
                  <defs>
                    <linearGradient id="renkKur" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor={seciliGrafik.renk} stopOpacity={0.3}/>
                      <stop offset="95%" stopColor={seciliGrafik.renk} stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis dataKey="ay" stroke="#94a3b8" />
                  <YAxis domain={['dataMin - 2', 'dataMax + 2']} stroke="#94a3b8" tickFormatter={(val) => `₺${val}`} />
                  <Tooltip />
                  <Area type="monotone" dataKey="kur" stroke={seciliGrafik.renk} strokeWidth={3} fill="url(#renkKur)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;