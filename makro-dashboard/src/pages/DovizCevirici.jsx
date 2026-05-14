import React, { useState, useEffect } from 'react';
import { ArrowRightLeft, RefreshCcw, Info, TrendingUp, DollarSign, Euro, PoundSterling } from 'lucide-react';
// YENİ: Canlı API servisimizi projemize dahil ettik
import { fetchMakroVeriler } from '../services/api'; 

const DovizCevirici = () => {
  const [miktar, setMiktar] = useState(100);
  const [kaynak, setKaynak] = useState('USD');
  const [hedef, setHedef] = useState('TRY');
  const [sonuc, setSonuc] = useState(0);
  const [yukleniyor, setYukleniyor] = useState(false);
  // YENİ: Sayfa ilk açıldığında verilerin gelmesini beklediğimiz state
  const [veriBekleniyor, setVeriBekleniyor] = useState(true);

  // YENİ: Kurları artık sabit değil, State (değişken) içinde tutuyoruz
  const [kurlar, setKurlar] = useState({
    TRY: 1,
    USD: 1,
    EUR: 1,
    GBP: 1
  });

  const kurIsimleri = {
    TRY: "Türk Lirası",
    USD: "Amerikan Doları",
    EUR: "Euro",
    GBP: "İngiliz Sterlini"
  };

  // 1. ADIM: Sayfa açıldığında Canlı API'den güncel kurları çekiyoruz
  useEffect(() => {
    const canliVerileriGetir = async () => {
      const data = await fetchMakroVeriler();
      if (data) {
        // API'den gelen virgüllü metinleri (ör: "32.45") matematiksel işleme sokmak için sayıya çeviriyoruz
        setKurlar({
          TRY: 1,
          USD: parseFloat(data.dolar),
          EUR: parseFloat(data.euro),
          GBP: parseFloat(data.sterlin)
        });
      }
      setVeriBekleniyor(false); // Veri geldi, bekleme ekranını kapat
    };
    canliVerileriGetir();
  }, []);

  // 2. ADIM: Kurlar yüklendiğinde veya miktar değiştiğinde hesapla
  useEffect(() => {
    if (!veriBekleniyor) {
      hesapla();
    }
  }, [miktar, kaynak, hedef, kurlar, veriBekleniyor]);

  const hesapla = () => {
    setYukleniyor(true); 
    
    setTimeout(() => {
      const tlKarsiligi = miktar * kurlar[kaynak];
      const finalSonuc = tlKarsiligi / kurlar[hedef];
      setSonuc(finalSonuc);
      setYukleniyor(false); 
    }, 400); 
  };

  const yonDegistir = () => {
    setKaynak(hedef);
    setHedef(kaynak);
  };

  const birimDeger = (kurlar[kaynak] / kurlar[hedef]).toFixed(4);

  // EĞER API'DEN VERİ GELİYORSA YÜKLENİYOR EKRANI GÖSTER
  if (veriBekleniyor) {
    return (
      <div className="p-8 w-full bg-slate-50 min-h-screen flex flex-col items-center justify-center">
        <RefreshCcw className="animate-spin text-blue-600 mb-4" size={48} />
        <h2 className="text-xl font-bold text-slate-700 animate-pulse">Canlı Piyasa Verileri Yükleniyor...</h2>
        <p className="text-slate-500 mt-2">Uluslararası API'ye bağlanılıyor</p>
      </div>
    );
  }

  return (
    <div className="p-8 w-full bg-slate-50 min-h-screen">
      <div className="mb-8 flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold text-slate-800 mb-2">Çapraz Kur Hesaplayıcı</h1>
          <p className="text-slate-500">Güncel piyasa verileriyle anlık ve çapraz döviz hesaplaması yapın.</p>
        </div>
        {/* YENİ: Sağ üste canlı veri bildirimi ekledik */}
        <div className="hidden md:flex items-center gap-2 bg-green-100 text-green-700 px-3 py-1.5 rounded-lg border border-green-200">
          <div className="w-2 h-2 bg-green-500 rounded-full animate-ping"></div>
          <span className="text-sm font-bold">Canlı Veri Aktif</span>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        
        {/* SOL: ÇEVİRİCİ PANELİ */}
        <div className="lg:w-2/3 bg-white p-8 rounded-3xl shadow-sm border border-slate-200 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-blue-50 rounded-full blur-3xl -z-10 opacity-60 translate-x-20 -translate-y-20"></div>

          <div className="flex flex-col md:flex-row items-center gap-6 mb-8">
            <div className="w-full md:w-1/3">
              <label className="text-sm font-bold text-slate-600 mb-2 block uppercase tracking-wider">Çevrilecek Tutar</label>
              <div className="relative">
                <input 
                  type="number" 
                  value={miktar}
                  onChange={(e) => setMiktar(e.target.value)}
                  className="w-full p-4 text-2xl font-bold text-slate-800 border-2 border-slate-200 rounded-2xl outline-none focus:border-blue-500 transition-colors bg-slate-50 focus:bg-white shadow-inner"
                />
              </div>
            </div>

            <div className="w-full md:w-1/3">
              <label className="text-sm font-bold text-slate-600 mb-2 block uppercase tracking-wider">Nereden (Satış)</label>
              <select 
                value={kaynak}
                onChange={(e) => setKaynak(e.target.value)}
                className="w-full p-4 text-lg font-semibold text-slate-700 border-2 border-slate-200 rounded-2xl outline-none focus:border-blue-500 appearance-none bg-white cursor-pointer hover:border-blue-300 transition-colors"
              >
                {Object.keys(kurlar).map(kur => (
                  <option key={kur} value={kur}>{kur} - {kurIsimleri[kur]}</option>
                ))}
              </select>
            </div>

            <div className="flex items-end justify-center pt-6 z-10">
              <button 
                onClick={yonDegistir}
                className="bg-slate-100 hover:bg-blue-600 text-slate-500 hover:text-white p-4 rounded-full transition-all duration-300 shadow-sm transform hover:rotate-180 hover:scale-110"
                title="Para Birimlerinin Yerini Değiştir"
              >
                <ArrowRightLeft size={24} />
              </button>
            </div>

            <div className="w-full md:w-1/3">
              <label className="text-sm font-bold text-slate-600 mb-2 block uppercase tracking-wider">Nereye (Alış)</label>
              <select 
                value={hedef}
                onChange={(e) => setHedef(e.target.value)}
                className="w-full p-4 text-lg font-semibold text-slate-700 border-2 border-slate-200 rounded-2xl outline-none focus:border-blue-500 appearance-none bg-white cursor-pointer hover:border-blue-300 transition-colors"
              >
                {Object.keys(kurlar).map(kur => (
                  <option key={kur} value={kur}>{kur} - {kurIsimleri[kur]}</option>
                ))}
              </select>
            </div>
          </div>

          {/* SONUÇ EKRANI */}
          <div className="bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 rounded-3xl p-8 text-white shadow-xl relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-400 to-cyan-300"></div>
            
            <div className="flex justify-between items-center mb-4 relative z-10">
              <span className="text-blue-200 font-medium tracking-widest text-sm uppercase">Hesaplanan Tutar</span>
              {yukleniyor && <RefreshCcw className="animate-spin text-cyan-400" size={20} />}
            </div>
            
            <div className="flex items-baseline gap-3 relative z-10">
              <span className={`text-5xl md:text-6xl font-black tracking-tight transition-opacity duration-200 ${yukleniyor ? 'opacity-50' : 'opacity-100'}`}>
                {sonuc.toLocaleString('tr-TR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </span>
              <span className="text-3xl font-bold text-cyan-300">{hedef}</span>
            </div>

            <div className="mt-8 pt-6 border-t border-slate-700/50 flex items-center gap-2 text-sm text-blue-200 relative z-10">
              <Info size={16} className="text-cyan-400" />
              <span>Güncel Çapraz Kur: <strong className="text-white ml-1">1 {kaynak} = {birimDeger} {hedef}</strong></span>
            </div>
          </div>
        </div>

        {/* SAĞ: HIZLI REFERANS PANELİ */}
        <div className="lg:w-1/3 flex flex-col gap-6">
          <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-200">
            <h3 className="font-bold text-slate-800 mb-6 flex items-center gap-2">
              <TrendingUp className="text-blue-600" /> Canlı Kurlar (TRY)
            </h3>
            <div className="flex flex-col gap-3">
              <div className="flex justify-between items-center p-4 bg-slate-50 hover:bg-blue-50 transition-colors rounded-2xl border border-slate-100 cursor-default">
                <div className="flex items-center gap-3 font-semibold text-slate-700">
                  <div className="bg-white p-1.5 rounded-lg shadow-sm"><DollarSign size={18} className="text-green-600" /></div>
                  USD / TRY
                </div>
                <span className="font-bold text-slate-900">{kurlar.USD.toFixed(2)} ₺</span>
              </div>
              
              <div className="flex justify-between items-center p-4 bg-slate-50 hover:bg-blue-50 transition-colors rounded-2xl border border-slate-100 cursor-default">
                <div className="flex items-center gap-3 font-semibold text-slate-700">
                  <div className="bg-white p-1.5 rounded-lg shadow-sm"><Euro size={18} className="text-blue-600" /></div>
                  EUR / TRY
                </div>
                <span className="font-bold text-slate-900">{kurlar.EUR.toFixed(2)} ₺</span>
              </div>
              
              <div className="flex justify-between items-center p-4 bg-slate-50 hover:bg-blue-50 transition-colors rounded-2xl border border-slate-100 cursor-default">
                <div className="flex items-center gap-3 font-semibold text-slate-700">
                  <div className="bg-white p-1.5 rounded-lg shadow-sm"><PoundSterling size={18} className="text-purple-600" /></div>
                  GBP / TRY
                </div>
                <span className="font-bold text-slate-900">{kurlar.GBP.toFixed(2)} ₺</span>
              </div>
            </div>
          </div>

          <div className="bg-amber-50 p-6 rounded-3xl border border-amber-200/60 shadow-sm">
            <h4 className="font-bold text-amber-800 mb-2 flex items-center gap-2">
              <Info size={18} /> Yasal Uyarı
            </h4>
            <p className="text-sm text-amber-700/80 leading-relaxed">
              Hesaplanan veriler uluslararası API'den alınan canlı piyasa verilerini baz alır. Kur dalgalanmaları anlık olarak sisteme yansıtılır.
            </p>
          </div>
        </div>

      </div>
    </div>
  );
};

export default DovizCevirici;