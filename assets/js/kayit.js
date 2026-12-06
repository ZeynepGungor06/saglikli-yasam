// Kayıt formu: tüm sayfalarda ortak
const kayitFormu = document.getElementById('kayitFormu');

if (kayitFormu) {
  kayitFormu.addEventListener('submit', function (e) {
    e.preventDefault();
    const mesaj = document.getElementById('kayitMesaj');

    // İki şifre aynı mı?
    if (document.getElementById('kSifre').value !== document.getElementById('kSifre2').value) {
      mesaj.innerHTML = '<div class="alert alert-danger">Şifreler birbiriyle eşleşmiyor.</div>';
      return;
    }

    const ad = document.getElementById('kAd').value;
    mesaj.innerHTML = '<div class="alert alert-success">Hoş geldin ' + ad + '! Kaydın oluşturuldu, diyetisyenin en kısa sürede seninle iletişime geçecek.</div>';
    kayitFormu.reset();
  });
}