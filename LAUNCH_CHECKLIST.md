# Uçtan Uca Test Checklist (1 emlakçı)

Pilot emlakçı ile birlikte veya kendi hesabınızla adım adım test edin.

## A. Kayıt & Giriş

- [ ] `/auth/register` — yeni hesap oluştur
- [ ] E-posta onayı (açıksa) tamamlandı
- [ ] `/auth/login` — giriş yap
- [ ] `/dashboard` — özet sayfası yükleniyor

## B. İlan & AI Kurulum

- [ ] `/listings/new` — ilan oluştur (başlık, fiyat, şehir)
- [ ] `/listings/{id}/setup` — 6 adım tamamla
- [ ] Pazarlık payı (Evet/Hayır) test edildi
- [ ] En az 1 müsaitlik aralığı eklendi
- [ ] **AI asistanı aktifleştir** — hata yok
- [ ] `/listings/{id}/share` — link ve embed kodu görünüyor

## C. Müsaitlik Düzenleme

- [ ] `/listings/{id}/availability` — mevcut saatler yüklendi
- [ ] Tarih/saat değiştir → **Kaydet** — başarı mesajı

## D. Müşteri Sohbeti (gizli pencere / farklı tarayıcı)

- [ ] `/i/{slug}` — ilan bilgisi görünüyor
- [ ] KVKK checkbox + linkler çalışıyor (`/kvkk`, `/privacy`)
- [ ] Sohbete başla — AI yanıt veriyor
- [ ] İlan hakkında soru sor (fiyat, oda, konum)
- [ ] Pazarlık testi (min altı teklif reddediliyor mu?)

## E. Lead

- [ ] Telefon bırak — lead formu çalışıyor
- [ ] `/dashboard/leads` — yeni lead görünüyor

## F. Randevu

- [ ] Sohbette randevu / müsait slotlar
- [ ] Yalnızca tanımlı slotlardan seçim
- [ ] Randevu al — onay mesajı
- [ ] `/dashboard/appointments` — randevu listede

## G. Embed

- [ ] `/embed/{slug}` — iframe içinde sohbet çalışıyor

## H. Prod kontrolleri (deploy sonrası)

- [ ] `https://BACKEND/health` → ok
- [ ] `https://BACKEND/docs` → 404 (prod)
- [ ] HTTPS üzerinden tüm akış
- [ ] Mobil tarayıcıda sohbet kullanılabilir

## Notlar

| Adım | Sonuç | Not |
|------|-------|-----|
| | | |
| | | |

**Test eden:** _______________  
**Tarih:** _______________
