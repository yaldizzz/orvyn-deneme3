'use client';

import { useEffect, useRef, useState } from 'react';
import { Play, Volume2, VolumeX, X } from '@/components/Icons';

export default function IntroSplash(){
  const videoRef = useRef<HTMLVideoElement>(null);
  const [hidden,setHidden] = useState(false);
  const [started,setStarted] = useState(false);
  const [muted,setMuted] = useState(false);

  useEffect(()=>{
    const done = sessionStorage.getItem('orvynIntroDone');
    if(done) setHidden(true);
  },[]);

  const finish = () => {
    sessionStorage.setItem('orvynIntroDone','1');
    setHidden(true);
  };

  const startWithSound = async () => {
    const video = videoRef.current;
    if(!video) return;
    try{
      video.currentTime = 0;
      video.muted = false;
      setMuted(false);
      await video.play();
      setStarted(true);
    }catch{
      // Tarayıcı sesli otomatik oynatmayı engellerse kullanıcı tıklamasıyla
      // ikinci denemede oynatma garantilenir.
      video.muted = false;
      setMuted(false);
      setStarted(true);
      void video.play();
    }
  };

  const toggleSound = () => {
    const video = videoRef.current;
    if(!video) return;
    video.muted = !video.muted;
    setMuted(video.muted);
  };

  if(hidden) return null;

  return (
    <div className="splash" aria-label="ORVYN sesli açılış videosu">
      <div className="splash-glow" />
      <video
        ref={videoRef}
        className="splash-video"
        src="/videos/intro.mp4"
        playsInline
        preload="auto"
        onEnded={finish}
      />

      {!started && (
        <div className="splash-start">
          <img src="/images/orvyn-logo.png" alt="ORVYN Technology" />
          <p>ORVYN Technology deneyimini sesli başlatın.</p>
          <button type="button" onClick={startWithSound}>
            <Play size={22} fill="currentColor" /> Sesli Tanıtımı Başlat
          </button>
          <small>Tarayıcı kuralları nedeniyle sesli video bir kullanıcı dokunuşuyla başlar.</small>
        </div>
      )}

      {started && (
        <div className="splash-controls">
          <button type="button" onClick={toggleSound} aria-label={muted?'Sesi aç':'Sesi kapat'}>
            {muted ? <VolumeX size={21}/> : <Volume2 size={21}/>} {muted?'Sesi Aç':'Sesi Kapat'}
          </button>
          <button type="button" onClick={finish} aria-label="Açılışı geç">
            <X size={21}/> Geç
          </button>
        </div>
      )}
    </div>
  );
}
