'use client';

import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Play, Volume2, X } from '@/components/Icons';

export default function VideoModal(){
  const [open,setOpen] = useState(false);
  const [mounted,setMounted] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(()=>setMounted(true),[]);

  useEffect(()=>{
    if(!open) return;
    const oldOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => { if(e.key === 'Escape') setOpen(false); };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = oldOverflow;
      window.removeEventListener('keydown', onKey);
    };
  },[open]);

  const openVideo = () => setOpen(true);
  const closeVideo = () => {
    videoRef.current?.pause();
    setOpen(false);
  };

  const modal = open ? (
    <div className="video-modal-overlay" onMouseDown={closeVideo} role="dialog" aria-modal="true" aria-label="ORVYN tanıtım videosu">
      <div className="video-modal-box" onMouseDown={e=>e.stopPropagation()}>
        <button className="video-modal-close" onClick={closeVideo} aria-label="Videoyu kapat"><X /></button>
        <div className="video-modal-title"><Volume2 size={18}/> ORVYN Technology Tanıtımı</div>
        <video
          ref={videoRef}
          className="video-modal-player"
          src="/videos/intro.mp4"
          autoPlay
          controls
          playsInline
          preload="auto"
        />
      </div>
    </div>
  ) : null;

  return <>
    <button className="play-button" onClick={openVideo} aria-label="ORVYN logo videosunu tam ekranda izle">
      <span><Play size={34} fill="currentColor" /></span>
      <b>Videoyu İzle</b>
      <small>Tam ekran • Sesli</small>
    </button>
    {mounted && modal ? createPortal(modal, document.body) : null}
  </>;
}
