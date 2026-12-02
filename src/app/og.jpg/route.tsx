import { ImageResponse } from 'next/og';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import sharp from 'sharp';

/**
 * Imagem de partilha (1200 × 630) que aparece no WhatsApp, Facebook, LinkedIn e X
 * quando alguém partilha um link do site. Gerada uma vez no build.
 * Os perfis de criador usam a capa ou a foto do próprio criador em vez desta.
 * Foto da porta (public/img/porta.jpg) com a letra Archivo do site (fontes/, licença OFL). Sem preços.
 * Sai em JPEG: em PNG, por causa da fotografia, passava dos 500 KB, e o WhatsApp
 * deixa de mostrar a pré-visualização em imagens pesadas.
 */
export const dynamic = 'force-static';

const LOGO = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 160"><rect width="160" height="160" rx="36" fill="#fff"/><g transform="translate(20 7)"><g fill="#D0103C"><polygon points="8,125 112,134 88,122 25,122"/><polygon points="25,28 82,12 82,122 25,122"/><polygon points="85,12 90,15 90,122 85,122"/></g><g fill="#fff"><circle cx="67" cy="72" r="4.5"/><polygon points="65,75 69,75 70.5,87 63.5,87"/></g></g></svg>`;

const FONTES = join(process.cwd(), 'src/app/og.jpg/fontes');

export async function GET() {
  const [foto, f800, f500] = await Promise.all([
    readFile(join(process.cwd(), 'public/img/porta.jpg')),
    readFile(join(FONTES, 'archivo-800.ttf')),
    readFile(join(FONTES, 'archivo-500.ttf')),
  ]);
  const fotoSrc = `data:image/jpeg;base64,${foto.toString('base64')}`;
  const logoSrc = `data:image/svg+xml;base64,${Buffer.from(LOGO).toString('base64')}`;
  const pilula = { display: 'flex', alignItems: 'center', height: 48, padding: '0 22px', borderRadius: 999, fontSize: 22 } as const;
  const png = new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', position: 'relative', background: '#1E070C', fontFamily: 'Archivo' }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={fotoSrc} width={1200} height={751} alt="" style={{ position: 'absolute', left: 0, top: -40 }} />
        <div style={{ position: 'absolute', left: 0, top: 0, width: 1200, height: 630, display: 'flex', backgroundImage: 'linear-gradient(90deg, rgba(18,10,14,0.95) 0%, rgba(18,10,14,0.75) 38%, rgba(18,10,14,0) 62%)' }} />
        <div style={{ position: 'absolute', right: 40, top: 36, display: 'flex', alignItems: 'center', height: 40, padding: '0 18px', borderRadius: 999, background: '#D0103C', color: '#fff', fontSize: 18, fontWeight: 800, letterSpacing: 1.5 }}>
          <div style={{ width: 10, height: 10, borderRadius: 999, background: '#fff', marginRight: 10 }} />AO VIVO
        </div>
        <div style={{ position: 'relative', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: '54px 0 50px 64px', width: 700, height: 630, color: '#fff' }}>
          <div style={{ display: 'flex', alignItems: 'center' }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={logoSrc} width={60} height={60} alt="" />
            <div style={{ display: 'flex', fontSize: 34, fontWeight: 800, marginLeft: 18, letterSpacing: -0.8 }}>A Porta Fechada</div>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <div style={{ display: 'flex', fontSize: 62, lineHeight: 1.08, fontWeight: 800, letterSpacing: -2 }}>Os teus criadores favoritos, o que só partilham contigo.</div>
            <div style={{ display: 'flex', marginTop: 34 }}>
              <div style={{ ...pilula, background: '#D0103C', fontWeight: 800 }}>Conta grátis</div>
              <div style={{ ...pilula, marginLeft: 12, border: '1.5px solid rgba(255,255,255,0.35)', background: 'rgba(255,255,255,0.08)', fontWeight: 500 }}>Exclusivos · Mensagens · Lives</div>
            </div>
          </div>
          <div style={{ display: 'flex', fontSize: 24, fontWeight: 500, opacity: 0.75 }}>aportafechada.net</div>
        </div>
      </div>
    ),
    { width: 1200, height: 630, fonts: [{ name: 'Archivo', data: f800, weight: 800, style: 'normal' }, { name: 'Archivo', data: f500, weight: 500, style: 'normal' }] },
  );
  const jpg = await sharp(Buffer.from(await png.arrayBuffer())).jpeg({ quality: 84, mozjpeg: true }).toBuffer();
  return new Response(new Uint8Array(jpg), { headers: { 'Content-Type': 'image/jpeg', 'Cache-Control': 'public, max-age=86400' } });
}
