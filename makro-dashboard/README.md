# 📊 MakroPanel - ERP & Makroekonomik Veri Yönetim Sistemi

Bu proje, finansal verileri ve makroekonomik göstergeleri anlık olarak takip etmek, analiz etmek ve yönetmek için geliştirilmiş **Full-Stack** bir yönetim paneli (Dashboard) uygulamasıdır. Kurumsal kaynak planlaması (ERP) mimarisi örnek alınarak tasarlanmıştır.

## 🚀 Kullanılan Teknolojiler (Teknoloji Yığını)

**Frontend (Kullanıcı Arayüzü):**
*   **React.js** (Modern ve dinamik arayüz mimarisi)
*   **Tailwind CSS** (Hızlı ve responsive kurumsal UI tasarımı)
*   **Recharts** (Veri görselleştirme ve trend analiz grafikleri)
*   **Lucide-React** (Modern vektörel ikon seti)

**Backend (Sunucu & API):**
*   **C# / ASP.NET Core Web API** (Veri akışı ve iş mantığı yönetimi)
*   **RESTful Mimarisi** (İstemci - sunucu arası asenkron iletişim)

**Veritabanı (Database):**
*   **Microsoft SQL Server (MSSQL)** (Makro verilerin güvenli depolanması ve sorgulanması)

**Dış Servis (3rd Party API):**
*   **Fawaz Ahmed Currency API (jsDelivr CDN)** (Canlı ve kesintisiz uluslararası döviz kurları)

---

## ✨ Temel Özellikler

*   **📈 Dinamik Yönetici Özeti (Dashboard):** Sistem verilerini özetleyen AI destekli piyasa analiz kartları ve son 1 yıllık finansal trendleri gösteren akıllı grafikler.
*   **🔄 Canlı Döviz Çevirici (Forex Engine):** Uluslararası CDN üzerinden anlık veri çeken, çapraz kur hesaplaması yapabilen gelişmiş simülasyon ekranı.
*   **🗄️ SQL Entegreli Veri Tablosu:** Veritabanına doğrudan bağlı, verinin durumuna göre (Örn: Enflasyon > %50 ise "Kritik") otomatik analiz rozetleri üreten akıllı grid sistemi.
*   **📱 UI/UX Odaklı Tasarım:** Kullanıcı dostu modal pencereleri, bekleme animasyonları ve şık asimetrik menü geçişleri.

---

## 🔮 Gelecek Güncellemeler (V2.0 Planlaması)

Bu projenin bir sonraki aşamasında, sistemi çok oyunculu bir "FinTech" uygulamasına dönüştürecek şu özellikler eklenecektir:
1.  **Kullanıcı Yönetimi (Auth):** JWT Token tabanlı güvenli giriş ve yetkilendirme sistemi.
2.  **Sanal Portföy & Cüzdan:** Kullanıcıların kendilerine tanımlı bakiye ile canlı piyasa fiyatları üzerinden sanal döviz alım-satımı yapabilmesi.
3.  **İlişkisel Veritabanı Mimarisi:** `Users` ve `Investments` tablolarının oluşturularak çoklu kullanıcı takibinin sağlanması.

---
*Geliştirici: **Vahap Mayda** | Yönetim Bilişim Sistemleri (YBS)*