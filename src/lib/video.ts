// Video linkini tanır ve sayfaya gömülecek adresini verir. Video değilse undefined döner.
export interface Video { site: 'Instagram' | 'YouTube'; embed: string; url: string; portrait: boolean }

export function parseVideo(href?: string | null): Video | undefined {
  let u: URL;
  try { u = new URL(href ?? ''); } catch { return undefined; }
  const host = u.hostname.replace(/^(www|m)\./, '');

  if (host === 'instagram.com') {
    // /reel/KOD, /reels/KOD, /p/KOD, /tv/KOD ve /kullanici/reel/KOD
    const m = u.pathname.match(/^\/(?:[\w.]+\/)?(reels?|p|tv)\/([\w-]+)/);
    if (!m) return undefined;
    const path = `${m[1] === 'reels' ? 'reel' : m[1]}/${m[2]}`;
    return { site: 'Instagram', embed: `https://www.instagram.com/${path}/embed/`, url: `https://www.instagram.com/${path}/`, portrait: true };
  }

  const short = u.pathname.match(/^\/shorts\/([\w-]{11})/)?.[1];
  const id =
    host === 'youtu.be' ? u.pathname.slice(1, 12)
    : host === 'youtube.com' ? short ?? u.searchParams.get('v') ?? undefined
    : undefined;
  if (!id || !/^[\w-]{11}$/.test(id)) return undefined;
  return { site: 'YouTube', embed: `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`, url: `https://www.youtube.com/watch?v=${id}`, portrait: !!short };
}
