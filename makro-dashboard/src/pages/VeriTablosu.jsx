import React, { useState, useEffect } from 'react';
import { Plus, Edit, Trash2, X } from 'lucide-react';

const VeriTablosu = () => {
  const [veriler, setVeriler] = useState([]);
  const [aramaMetni, setAramaMetni] = useState('');
  const [modalAcik, setModalAcik] = useState(false);
  const [formVerisi, setFormVerisi] = useState({ id: null, donem: '', enflasyon: '', buyume: '', dolar: '', euro: '' });

  // 1. C# API'mizden Verileri Çekme
  useEffect(() => {
    fetch('https://localhost:7137/api/makro')
      .then((cevap) => cevap.json())
      .then((data) => {
        const temizlenmisVeri = data.map(item => ({
          ...item,
          dolar: item.dolar.replace('?', '₺'),
          euro: item.euro.replace('?', '₺')
        }));
        setVeriler(temizlenmisVeri);
      })
      .catch((hata) => console.error("Veritabanına bağlanılamadı:", hata));
  }, []);

  const filtrelenmisVeriler = veriler.filter(item =>
    item.donem.toLowerCase().includes(aramaMetni.toLowerCase())
  );

  const kaydet = (e) => {
    e.preventDefault();
    if (formVerisi.id) {
      setVeriler(veriler.map(v => v.id === formVerisi.id ? formVerisi : v));
    } else {
      setVeriler([{ ...formVerisi, id: Date.now() }, ...veriler]);
    }
    setModalAcik(false);
  };

  return (
    <div className="p-8 w-full bg-slate-50 min-h-screen">
      
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-slate-800">Makro Veri Yönetimi</h1>
        <div className="flex items-center gap-3">
          <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-bold animate-pulse">
            SQL Server Aktif
          </span>
          <button onClick={() => { setFormVerisi({ id: null, donem: '', enflasyon: '', buyume: '', dolar: '', euro: '' }); setModalAcik(true); }} className="bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-blue-700 transition-all shadow-md">
            <Plus size={20} /> Yeni Ekle
          </button>
        </div>
      </div>

      <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-200">
        <input 
          type="text" 
          placeholder="Dönem ara... (Örn: 2023)" 
          className="w-full md:w-1/3 p-2 mb-4 border rounded-lg outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all" 
          value={aramaMetni} 
          onChange={e => setAramaMetni(e.target.value)} 
        />
        
        <div className="overflow-x-auto rounded-lg border border-slate-200">
          <table className="w-full text-left border-collapse whitespace-nowrap">
            <thead>
              <tr className="bg-slate-800 text-white border-b-2 border-slate-800">
                <th className="p-4 font-semibold text-sm tracking-wide">Dönem</th>
                <th className="p-4 font-semibold text-sm tracking-wide">Dolar (USD)</th>
                <th className="p-4 font-semibold text-sm tracking-wide">Euro (EUR)</th>
                <th className="p-4 font-semibold text-sm tracking-wide">Enflasyon</th>
                <th className="p-4 font-semibold text-sm tracking-wide">Büyüme</th>
                <th className="p-4 font-semibold text-sm tracking-wide w-32 text-center">İşlemler</th>
              </tr>
            </thead>
            <tbody>
              {filtrelenmisVeriler.map((row) => {
                // YENİ: Akıllı Analiz Mantığı (Yüzde işaretlerini temizleyip sayıya çeviriyoruz)
                const enflasyonDegeri = parseFloat(row.enflasyon.replace('%', '').trim());
                const buyumeDegeri = parseFloat(row.buyume.replace('%', '').trim());

                return (
                  <tr key={row.id} className="border-b border-slate-100 hover:bg-blue-50 transition-colors group">
                    <td className="p-4 font-semibold text-slate-800">{row.donem}</td>
                    <td className="p-4 font-medium text-slate-600 bg-slate-50 group-hover:bg-transparent">{row.dolar}</td>
                    <td className="p-4 font-medium text-slate-600">{row.euro}</td>
                    
                    {/* YENİ: Enflasyon ve Rozet */}
                    <td className="p-4">
                      <div className="flex flex-col gap-1">
                        <span className="text-red-600 font-bold">{row.enflasyon}</span>
                        {enflasyonDegeri > 50 ? (
                          <span className="text-[10px] bg-red-100 text-red-700 px-2 py-0.5 rounded-md font-bold w-fit uppercase">Kritik Seviye</span>
                        ) : (
                          <span className="text-[10px] bg-yellow-100 text-yellow-700 px-2 py-0.5 rounded-md font-bold w-fit uppercase">Yüksek</span>
                        )}
                      </div>
                    </td>

                    {/* YENİ: Büyüme ve Rozet */}
                    <td className="p-4">
                      <div className="flex flex-col gap-1">
                        <span className="text-green-600 font-bold">{row.buyume}</span>
                        {buyumeDegeri > 5 ? (
                          <span className="text-[10px] bg-green-100 text-green-700 px-2 py-0.5 rounded-md font-bold w-fit uppercase">Hızlı Büyüme</span>
                        ) : (
                          <span className="text-[10px] bg-blue-100 text-blue-700 px-2 py-0.5 rounded-md font-bold w-fit uppercase">Stabil</span>
                        )}
                      </div>
                    </td>

                    <td className="p-4">
                      <div className="flex gap-2 justify-center">
                        <button onClick={() => { setFormVerisi(row); setModalAcik(true); }} className="text-slate-400 hover:text-blue-600 hover:bg-blue-100 p-2 rounded-lg transition-all" title="Düzenle"><Edit size={18} /></button>
                        <button onClick={() => setVeriler(veriler.filter(v => v.id !== row.id))} className="text-slate-400 hover:text-red-600 hover:bg-red-100 p-2 rounded-lg transition-all" title="Sil"><Trash2 size={18} /></button>
                      </div>
                    </td>
                  </tr>
                );
              })}
              {filtrelenmisVeriler.length === 0 && (
                <tr>
                  <td colSpan="6" className="p-12 text-center text-slate-500 font-medium">
                    Veriler yükleniyor veya kayıt bulunamadı... (API'nin açık olduğundan emin olun)
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        
        <div className="mt-4 flex justify-between items-center text-sm text-slate-500 font-medium px-2">
          <span>Veritabanı Bağlantısı: <span className="text-green-500 font-bold">Aktif</span></span>
          <span>Toplam <span className="text-slate-800 font-bold">{filtrelenmisVeriler.length}</span> makroekonomik kayıt listeleniyor.</span>
        </div>
        
      </div>

      {/* MODAL */}
      {modalAcik && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4 transition-all">
          <div className="bg-white p-6 rounded-2xl w-full max-w-md relative shadow-2xl max-h-[90vh] overflow-y-auto">
            <button onClick={() => setModalAcik(false)} className="absolute top-4 right-4 text-slate-400 hover:text-red-500 transition-colors"><X size={24} /></button>
            <h2 className="text-2xl font-bold mb-6 text-slate-800">{formVerisi.id ? 'Veriyi Düzenle' : 'Yeni Veri Ekle'}</h2>
            <form onSubmit={kaydet} className="flex flex-col gap-4">
              <div>
                <label className="text-sm font-semibold text-slate-600 mb-1 block">Dönem Bilgisi</label>
                <input required className="w-full p-2 border border-slate-300 rounded-lg focus:border-blue-500 outline-none" placeholder="Örn: 2024 - 2. Çeyrek" value={formVerisi.donem} onChange={e => setFormVerisi({...formVerisi, donem: e.target.value})} />
              </div>
              <div className="flex gap-4">
                <div className="w-1/2">
                  <label className="text-sm font-semibold text-slate-600 mb-1 block">Dolar (USD)</label>
                  <input required className="w-full p-2 border border-slate-300 rounded-lg focus:border-blue-500 outline-none" placeholder="Örn: 32.50 ₺" value={formVerisi.dolar} onChange={e => setFormVerisi({...formVerisi, dolar: e.target.value})} />
                </div>
                <div className="w-1/2">
                  <label className="text-sm font-semibold text-slate-600 mb-1 block">Euro (EUR)</label>
                  <input required className="w-full p-2 border border-slate-300 rounded-lg focus:border-blue-500 outline-none" placeholder="Örn: 35.10 ₺" value={formVerisi.euro} onChange={e => setFormVerisi({...formVerisi, euro: e.target.value})} />
                </div>
              </div>
              <div className="flex gap-4">
                <div className="w-1/2">
                  <label className="text-sm font-semibold text-slate-600 mb-1 block">Enflasyon</label>
                  <input required className="w-full p-2 border border-slate-300 rounded-lg focus:border-blue-500 outline-none" placeholder="Örn: % 55.0" value={formVerisi.enflasyon} onChange={e => setFormVerisi({...formVerisi, enflasyon: e.target.value})} />
                </div>
                <div className="w-1/2">
                  <label className="text-sm font-semibold text-slate-600 mb-1 block">Büyüme</label>
                  <input required className="w-full p-2 border border-slate-300 rounded-lg focus:border-blue-500 outline-none" placeholder="Örn: % 3.2" value={formVerisi.buyume} onChange={e => setFormVerisi({...formVerisi, buyume: e.target.value})} />
                </div>
              </div>
              <button className="bg-blue-600 text-white py-3 rounded-lg font-bold hover:bg-blue-700 transition-colors mt-2 shadow-md">
                {formVerisi.id ? 'Değişiklikleri Kaydet' : 'Sisteme Ekle'}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default VeriTablosu;