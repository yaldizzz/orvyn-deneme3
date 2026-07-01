'use client';
import { useState } from 'react';
import { ArrowRight, Send } from '@/components/Icons';

const steps = [
  { key:'need', title:'İhtiyacınızı seçin', items:['Yangın Tüpü','Yangın Dolabı','Sprinkler Sistemi','FM200 / Gazlı Söndürme','Acil Tahliye Planı','Risk Analizi','Periyodik Kontrol','Karbon Yazılımı'] },
  { key:'facility', title:'Tesis türü nedir?', items:['Fabrika','Depo','Ofis','AVM','Otel','Hastane','Okul','Diğer'] },
  { key:'area', title:'Yaklaşık alan', items:['100 m² altı','100 - 500 m²','500 - 1.000 m²','1.000 - 5.000 m²','5.000 m² üzeri','Bilmiyorum'] },
];

export default function OfferWizard(){
  const [step,setStep]=useState(0);
  const [data,setData]=useState<Record<string,string>>({});
  const choose=(key:string,value:string)=>{ setData({...data,[key]:value}); if(step<steps.length) setStep(step+1); };
  const subject = encodeURIComponent('ORVYN Teklif Talebi');
  const body = encodeURIComponent(`İhtiyaç: ${data.need||''}\nTesis: ${data.facility||''}\nAlan: ${data.area||''}\n\nLütfen bu talebim için dönüş yapınız.`);

  return <div className="wizard-box" id="teklif">
    <div className="wizard-top"><span>Teklif Sihirbazı</span><b>{Math.min(step+1,4)} / 4</b></div>
    {step < steps.length ? <>
      <h3>{steps[step].title}</h3>
      <p>Size doğru ürün veya hizmeti önermek için birkaç kısa bilgi seçin.</p>
      <div className="wizard-options">
        {steps[step].items.map(item=><button key={item} onClick={()=>choose(steps[step].key,item)}>{item}<ArrowRight size={16}/></button>)}
      </div>
    </> : <>
      <h3>Son adım: iletişim bilgilerinizi gönderin</h3>
      <form className="wizard-form" action="mailto:inforvyn@gmail.com" method="post" encType="text/plain">
        <input name="adSoyad" placeholder="Ad Soyad" required />
        <input name="telefon" placeholder="Telefon" required />
        <input name="email" placeholder="E-posta" type="email" />
        <textarea name="mesaj" defaultValue={`İhtiyaç: ${data.need || ''}\nTesis: ${data.facility || ''}\nAlan: ${data.area || ''}`} />
        <button className="btn primary" type="submit"><Send size={18}/> Talebi Gönder</button>
      </form>
      <a className="mini-mail" href={`mailto:inforvyn@gmail.com?subject=${subject}&body=${body}`}>Mail uygulamasında aç</a>
    </>}
  </div>
}
