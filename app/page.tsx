import Image from 'next/image';
import IntroSplash from '@/components/IntroSplash';
import VideoModal from '@/components/VideoModal';
import OfferWizard from '@/components/OfferWizard';
import { Flame, Users, ClipboardCheck, Route, ShieldCheck, Leaf, Phone, Mail, MapPin, Menu, ArrowRight, Building2, Headphones, CheckCircle2, Factory, FileText, SearchCheck, Settings, MapPinned, Clock3, Globe2, Layers3, BarChart3 } from '@/components/Icons';

const services = [
  { icon: Flame, title: 'Yangın Mühendisliği', text: 'Tesis yapısına, yönetmeliğe ve kullanım senaryosuna göre yangın güvenliği tasarımı ve teknik değerlendirme.', img:'/images/sprinkler-room.jpg' },
  { icon: Users, title: 'Yangın Danışmanlığı', text: 'Mevzuat uyumu, saha riskleri, raporlama ve kurumsal yangın güvenliği süreçlerinde danışmanlık.', img:'/images/office-orvyn.jpg' },
  { icon: ClipboardCheck, title: 'Periyodik Kontroller', text: 'Yangın sistemleri ve ekipmanları için düzenli kontrol, uygunsuzluk tespiti ve teknik raporlama.', img:'/images/alarm-panel.jpg' },
  { icon: Route, title: 'Acil Tahliye Planı', text: 'Kaçış güzergâhı, acil durum layout’u, toplanma alanı ve yönlendirme levhalandırma kurgusu.', img:'/images/exit-sign.jpg' },
  { icon: ShieldCheck, title: 'Risk Analizi', text: 'Yangın risk senaryoları, tesis özelinde kritik noktalar ve iyileştirme önceliklerinin belirlenmesi.', img:'/images/hero-fire-room.jpg' },
  { icon: Leaf, title: 'Karbon Yönetimi', text: 'Fatura, yakıt, enerji, nakliye ve faaliyet verilerinden karbon ayak izi hesabı ve raporlama yaklaşımı.', img:'/images/carbon-dashboard.jpg' },
  { icon: BarChart3, title: 'Karbon Yazılım Platformu', text: 'Muhasebe entegrasyonu, otomatik fatura sınıflandırma ve ürün bazlı karbon hesabı için dijital altyapı.', img:'/images/carbon-dashboard.jpg' }
];

const products = [
  { title: 'Yangın Söndürme Cihazları', text: 'KKT, CO₂, köpüklü ve farklı kapasitede söndürme cihazları.', img:'/images/product-extinguisher.jpg' },
  { title: 'Yangın Dolapları', text: 'Yangın dolabı, hortum, lans, vana ve bağlantı ekipmanları.', img:'/images/product-cabinet.jpg' },
  { title: 'Yangın Algılama Sistemleri', text: 'Dedektör, buton, siren, flaşör ve alarm paneli çözümleri.', img:'/images/product-alarm.jpg' },
  { title: 'Sprinkler Sistemleri', text: 'Sprinkler başlığı, borulama, pompa, vana ve su bazlı sistemler.', img:'/images/product-sprinkler.jpg' },
  { title: 'Acil Aydınlatma ve Yönlendirme', text: 'Kaçış yönlendirme, acil aydınlatma ve levhalandırma ürünleri.', img:'/images/product-exit.jpg' },
  { title: 'Gazlı Söndürme Sistemleri', text: 'FM200, Novec 1230, CO₂ ve özel hacim söndürme sistemleri.', img:'/images/product-gas.jpg' }
];

const process = [
  ['1','İhtiyacı Dinliyoruz'],['2','Ön Değerlendirme'],['3','Yerinde Keşif'],['4','Proje Tasarımı'],['5','Teklif Planlama'],['6','Uygulama'],['7','Periyodik Takip']
];

const values = [
  {icon:Factory,title:'Endüstriyel Odak',text:'Fabrika, depo, OSB ve kurumsal tesis ihtiyaçlarına uygun yaklaşım.'},
  {icon:CheckCircle2,title:'Mevzuata Uyum',text:'Yangın güvenliği ve acil durum süreçlerinde standartlara uygun planlama.'},
  {icon:Settings,title:'Teknik Çözüm',text:'Ürün satışı değil, ihtiyaca uygun mühendislik destekli çözüm.'},
  {icon:Globe2,title:'Türkiye Geneli',text:'İstanbul şube ve Çankırı merkez ofis üzerinden hizmet ağı.'}
];

export default function Home(){
  return <>
    <IntroSplash />
    <header className="nav">
      <div className="container nav-inner">
        <a href="#top" className="brand" aria-label="ORVYN ana sayfa"><Image src="/images/orvyn-logo.png" alt="ORVYN Technology" width={280} height={96} priority /></a>
        <nav className="links" aria-label="Ana menü">
          <a href="#top">ANA SAYFA</a><a href="#kurumsal">KURUMSAL</a><a href="#hizmetler">HİZMETLERİMİZ</a><a href="#urunler">ÜRÜNLER</a><a href="#karbon">KARBON YÖNETİMİ</a><a href="#blog">BLOG</a><a href="#iletisim">İLETİŞİM</a>
        </nav>
        <div className="nav-actions"><a className="btn primary small" href="#teklif">Teklif Al <ArrowRight size={17}/></a><a className="phone" href="tel:+905078959294"><Phone size={18}/> 0507 895 92 94</a></div>
        <Menu className="mobile-menu" />
      </div>
    </header>

    <main id="top">
      <section className="hero next-level">
        <div className="hero-bg-wrap"><img src="/images/hero-fire-room.jpg" alt="Yangın sistemleri ve mühendislik altyapısı" /></div>
        <div className="hero-mesh" />
        <div className="container hero-content">
          <div className="hero-copy reveal">
            <div className="eyebrow">Güvenlik • Mühendislik • Teknoloji • Sürdürülebilirlik</div>
            <h1>Yangın Güvenliği, Mühendislik ve <span className="gradient">Karbon Yönetimi</span> Tek Platformda.</h1>
            <p>Geleceğin güvenlik teknolojilerini bugünden geliştiriyor, sürdürülebilir bir dünya için mühendislik çözümleri üretiyoruz.</p>
            <div className="hero-actions"><a className="btn primary" href="#hizmetler">Hizmetlerimizi Keşfet <ArrowRight size={18}/></a><a className="btn ghost" href="#teklif">Teklif Al <ArrowRight size={18}/></a></div>
          </div>
          <div className="hero-video reveal delay"><VideoModal /></div>
        </div>
        <div className="container service-strip">
          {services.slice(0,7).map((s)=>{const Icon=s.icon;return <a className="strip-card" href="#teklif" key={s.title}><Icon/><span>{s.title}</span><ArrowRight size={18}/></a>})}
        </div>
      </section>

      <section id="hizmetler" className="section dark-section">
        <div className="container">
          <div className="section-head center"><div className="eyebrow">Hizmetlerimiz</div><h2>İhtiyaca özel teknik çözümler</h2><p>Her hizmet için ayrı teknik kapsam, doğru ürün seçimi ve sahaya uygun mühendislik yaklaşımı.</p></div>
          <div className="service-grid">
            {services.map((s)=>{const Icon=s.icon;return <article className="service-card" key={s.title}>
              <div className="service-img"><img src={s.img} alt={s.title}/></div><div className="service-content"><Icon/><h3>{s.title}</h3><p>{s.text}</p><a href="#teklif">Bu konuda teklif iste <ArrowRight size={16}/></a></div>
            </article>})}
          </div>
        </div>
      </section>

      <section id="kurumsal" className="section split-section">
        <div className="container split-grid">
          <div className="panel process-panel">
            <div className="eyebrow">Çalışma Sürecimiz</div><h2>İhtiyacınıza özel 7 adımda çözüm</h2><div className="process-line">{process.map(([n,t])=><div className="process-step" key={n}><b>{n}</b><span>{t}</span></div>)}</div><a className="text-link" href="#teklif">Süreci birlikte başlatalım <ArrowRight size={16}/></a>
          </div>
          <div id="karbon" className="panel carbon-panel">
            <div className="eyebrow">Karbon Yönetim Platformu</div><h2>Sürdürülebilir gelecek için dijital çözümler</h2><ul><li>CBAM ve ISO 14064 yaklaşımı</li><li>TSRS ve ESG raporlamalarına hazırlık</li><li>Fatura ve faaliyet verilerinden hesaplama</li><li>Muhasebe entegrasyonu hedefli altyapı</li></ul><a className="btn primary" href="#teklif">Platformu Keşfet <ArrowRight size={18}/></a>
          </div>
          <OfferWizard />
        </div>
      </section>

      <section id="urunler" className="section products-section">
        <div className="container">
          <div className="section-head"><div><div className="eyebrow">Ürünlerimiz</div><h2>Doğru ürün, doğru teknik kapsam</h2></div><p>Yangın güvenliği ürünlerinde marka, kapasite ve teknik uygunluk proje bazında değerlendirilir. Ürünleri formalite katalog olarak değil, teklif sürecine yönlendiren çözümler olarak kurguladık.</p></div>
          <div className="product-grid">{products.map(p=><a className="product-card" href="#teklif" key={p.title}><img src={p.img} alt={p.title}/><div><h3>{p.title}</h3><p>{p.text}</p><span>Teklif iste <ArrowRight size={15}/></span></div></a>)}</div>
        </div>
      </section>

      <section className="section dark-section why">
        <div className="container">
          <div className="section-head"><div><div className="eyebrow">Neden ORVYN?</div><h2>Gerçekçi, teknik ve uzun vadeli yaklaşım</h2></div><p>Yeni bir marka olarak abartılı müşteri/proje sayıları yerine, güven veren teknik çalışma biçimini öne çıkarıyoruz.</p></div>
          <div className="value-grid">{values.map(v=>{const Icon=v.icon;return <div className="value" key={v.title}><Icon/><h3>{v.title}</h3><p>{v.text}</p></div>})}</div>
        </div>
      </section>

      <section id="blog" className="section blog-section">
        <div className="container">
          <div className="section-head center"><div className="eyebrow">Bilgi Merkezi</div><h2>SEO için büyüyecek içerik alanı</h2><p>Bu bölüm ileride yangın yönetmeliği, tahliye planı, karbon ayak izi, CBAM ve ürün seçim rehberleriyle büyütülecek.</p></div>
          <div className="blog-grid"><article><FileText/><h3>Acil tahliye planı nasıl hazırlanır?</h3><p>Layout, yönlendirme levhası ve kaçış senaryosu nasıl kurgulanır?</p></article><article><SearchCheck/><h3>Yangın risk analizi nedir?</h3><p>Bir tesiste kritik yangın riskleri nasıl belirlenir?</p></article><article><Layers3/><h3>Karbon ayak izi nasıl hesaplanır?</h3><p>Fatura, enerji, yakıt ve tedarik verilerinden karbon hesabı yaklaşımı.</p></article></div>
        </div>
      </section>

      <section id="iletisim" className="section contact-section">
        <div className="container contact-grid">
          <div><div className="eyebrow">İletişim</div><h2>Projeniz için doğru çözümü birlikte planlayalım</h2><p>Yangın güvenliği, ürün tedariği, acil tahliye planı veya karbon yönetimi ihtiyacınız için bize ulaşın.</p><div className="contact-actions"><a className="btn primary" href="mailto:inforvyn@gmail.com">E-posta Gönder</a><a className="btn ghost-dark" href="tel:+905078959294">Hemen Ara</a></div></div>
          <div className="contact-cards"><div><Building2/><b>İstanbul Şube</b><p>Dudullu OSB, 6. Cd. No:35, 34776 Ümraniye / İstanbul</p></div><div><MapPinned/><b>Çankırı Merkez Ofis</b><p>ÇANKIRI YAKINKENT OSB, 2. Cadde No:4, 18702 Çankırı</p></div><div><Phone/><b>Telefon</b><p>0507 895 92 94<br/>0541 783 77 18</p></div><div><Mail/><b>E-posta</b><p>inforvyn@gmail.com</p></div></div>
        </div>
      </section>
    </main>

    <div className="float-actions"><a className="whatsapp" href="https://wa.me/905078959294" target="_blank" rel="noreferrer">WhatsApp</a><a className="call" href="tel:+905417837718">Hemen Ara</a><a className="mail" href="mailto:inforvyn@gmail.com">E-Posta Gönder</a></div>

    <footer className="footer"><div className="container footer-grid"><div><Image src="/images/orvyn-logo.png" alt="ORVYN Technology" width={220} height={84}/><p>Mühendislik, teknoloji, yangın güvenliği ve sürdürülebilirlik çözümleri.</p></div><div><h4>Hizmetler</h4><a href="#hizmetler">Yangın mühendisliği</a><a href="#hizmetler">Yangın danışmanlığı</a><a href="#hizmetler">Acil tahliye planı</a><a href="#karbon">Karbon yönetimi</a></div><div><h4>Ürünler</h4><a href="#urunler">Yangın söndürme</a><a href="#urunler">Yangın dolapları</a><a href="#urunler">Sprinkler</a><a href="#urunler">Algılama sistemleri</a></div><div><h4>İletişim</h4><p>0507 895 92 94<br/>0541 783 77 18<br/>inforvyn@gmail.com</p></div></div></footer>
  </>
}
