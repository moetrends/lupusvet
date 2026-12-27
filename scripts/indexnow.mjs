// Sitemap'teki adresleri IndexNow ile Bing'e bildirir (ChatGPT ve Copilot aramaları Bing dizinini de kullanır).
// Yeni sayfa yayınlandıktan sonra çalıştırın: npm run indexnow
const site = 'https://lupusveteriner.com';
const key = '467156837138b512003183ad70aba52c'; // gizli değil: public/467156837138b512003183ad70aba52c.txt ile alan adının sahipliğini gösterir
const xml = await (await fetch(`${site}/sitemap-0.xml`)).text();
const urlList = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]);
const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host: 'lupusveteriner.com', key, urlList }),
});
console.log(`${urlList.length} adres gönderildi, yanıt: ${res.status}`);
if (!res.ok) process.exit(1);
