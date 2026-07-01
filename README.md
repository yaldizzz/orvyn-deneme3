# ORVYN Corporate v5.4

## Bu sürümde
- Açılış videosu sesli başlatılır. Tarayıcıların sesli otomatik oynatma kısıtı nedeniyle ziyaretçi önce **Sesli Tanıtımı Başlat** düğmesine dokunur.
- Açılış videosu ekranın tamamını kaplar ve bittiğinde ana siteye geçer.
- Hero alanındaki **Videoyu İzle** düğmesi videoyu React Portal ile doğrudan `body` altında açar; böylece video hiçbir kartın veya köşenin içinde sıkışmaz.
- Video masaüstünde ekranın merkezinde büyük oynatıcıda, mobilde tam ekran açılır.
- ESC, kapatma düğmesi veya karanlık arka plana tıklama ile kapanır.

## GitHub / Vercel
ZIP içeriğini repository köküne yükleyin. `app`, `components`, `public` klasörleri ve `package.json` aynı seviyede olmalıdır. Vercel projeyi otomatik olarak Next.js şeklinde algılar.
