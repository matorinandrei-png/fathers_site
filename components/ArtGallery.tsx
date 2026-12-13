'use client';
import Image from 'next/image';
import { useState, useRef, useEffect } from 'react';
import { galleryImageAlt, galleryZoomLabel, ui, type Locale } from '../lib/i18n';
export default function ArtGallery({ images, title, locale }: { images: string[]; title: string; locale: Locale }) {
  const t = ui(locale).gallery;
  const [active, setActive] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const d = dialog.current;
    if (!d) return;
    const close = () => document.body.style.overflow = '';
    d.addEventListener('close', close);
    return () => { d.removeEventListener('close', close); document.body.style.overflow = ''; };
  }, []);
  function show() { dialog.current?.showModal(); document.body.style.overflow = 'hidden'; }
  return <div className="work-gallery">
    <button className="gallery-main" onClick={show} aria-label={galleryZoomLabel(locale, title)}>
      <Image src={images[active]} alt={galleryImageAlt(locale, title, active > 0)} width={1800} height={1200} sizes="(max-width: 760px) 100vw, 65vw" priority/>
      <span>{t.viewCloser}</span>
    </button>
    {images.length > 1 && <div className="thumbnails">{images.map((src, i) => <button key={src} onClick={() => setActive(i)} aria-pressed={active === i} aria-label={`${t.photo} ${i + 1}`}><Image src={src} alt="" width={180} height={120}/></button>)}</div>}
    <dialog ref={dialog} className="lightbox" onClick={e => { if (e.target === e.currentTarget) dialog.current?.close(); }}>
      <button className="lightbox-close" onClick={() => dialog.current?.close()}>{t.close}</button>
      <Image src={images[active]} alt={title} width={2400} height={1600} sizes="100vw"/>
      <p>{title}</p>
    </dialog>
  </div>;
}

