// Takip kodları ve doğrulama etiketleri: panelde "Reklam ve SEO → Takip kodları" bölümünden girilir.
import data from '../data/takip.json';

// Panel boş bırakılan alanları JSON'a hiç yazmaz; bu yüzden her alan eksik olabilir.
interface Takip {
  ga4Id?: string | null;
  gtmId?: string | null;
  googleAdsId?: string | null;
  metaPixelId?: string | null;
  googleVerification?: (string | null)[];
  bingVerification?: string | null;
  facebookDomainVerification?: string | null;
  yandexVerification?: string | null;
  extraMeta?: { name?: string | null; content?: string | null }[];
}
const t = data as Takip;
const clean = (s?: string | null) => (s ?? '').trim();

export const tracking = {
  ga4Id: clean(t.ga4Id),
  gtmId: clean(t.gtmId),
  googleAdsId: clean(t.googleAdsId),
  metaPixelId: clean(t.metaPixelId),
};

// Çerez kullanan bir takip kodu girildiyse KVKK gereği onay bandı gösterilir.
export const trackersEnabled = Object.values(tracking).some(Boolean);

// Etiketin tamamı ya da "google-site-verification=..." biçimi yapıştırılırsa yalnızca kodu alır.
const code = (s?: string | null) => {
  const v = clean(s);
  const tag = v.match(/content\s*=\s*["'“”]([^"'“”]+)["'“”]/i);
  return (tag ? tag[1] : v.replace(/^[\w.-]*verification=/i, '')).trim();
};

export const verificationMeta: { name: string; content: string }[] = [
  ...(t.googleVerification ?? []).map((c) => ({ name: 'google-site-verification', content: code(c) })),
  { name: 'msvalidate.01', content: code(t.bingVerification) },
  { name: 'facebook-domain-verification', content: code(t.facebookDomainVerification) },
  { name: 'yandex-verification', content: code(t.yandexVerification) },
  ...(t.extraMeta ?? []).map((m) => ({ name: clean(m.name), content: clean(m.content) })),
].filter((m) => m.name && m.content);
