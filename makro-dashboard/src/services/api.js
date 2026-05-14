import axios from 'axios';

export const fetchMakroVeriler = async () => {
    try {
        // 1. Dolar Verisi
        const usdResponse = await axios.get('https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/usd.json');
        const dolarKuru = usdResponse.data.usd.try;

        // 2. Euro Verisi
        const eurResponse = await axios.get('https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/eur.json');
        const euroKuru = eurResponse.data.eur.try;

        // 3. Sterlin (GBP) Verisi - Altın yerine ekledik
        const gbpResponse = await axios.get('https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/gbp.json');
        const sterlinKuru = gbpResponse.data.gbp.try;

        // Üçünü de dinamik olarak paketleyip yolluyoruz
        return {
            dolar: dolarKuru.toFixed(2),
            euro: euroKuru.toFixed(2),
            sterlin: sterlinKuru.toFixed(2)
        };
        
    } catch (error) {
        console.error("API Engellendi! Hata Mesajı:", error.message);
        return { dolar: "Hata", euro: "Hata", sterlin: "Hata" };
    }
};