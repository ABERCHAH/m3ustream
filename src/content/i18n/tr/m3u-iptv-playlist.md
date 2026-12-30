---
title: "IPTV için M3U listesi: ekleme, kontrol etme ve düzeltme"
seoTitle: "M3U IPTV listesi: ekleme, kontrol ve düzeltme"
description: "VLC, Kodi veya TiviMate’e M3U listesi ekleyin, içeriğini okumayı öğrenin ve bozuk bir bağlantıyı ya da boş yayın akışını dört kontrolle bulun."
updatedDate: 2026-12-30
---

M3U listesi, oynatıcınıza her kanalın nerede olduğunu söyleyen bir metin dosyasıdır. Kullanmak için bağlantıyı veya dosyayı bir IPTV oynatıcısına kopyalayın, kanal listesini o oluştursun.

Bir liste çalışmayınca genelde oynatıcı suçlanır. Oysa sorun çoğu zaman tek bir bozuk satır veya ölü bir bağlantıdır ve birkaç dakikada kendiniz bulabilirsiniz.

## Oynatıcınıza M3U listesi ekleyin

**Windows veya Linux’ta VLC:** Ctrl + N tuşlarına basın, bağlantıyı yapıştırın ve oynatın. Kanalları görmek için Ctrl + L tuşlarına basın.

**Kodi:** PVR IPTV Simple Client eklentisini kurun. Ayarlarında genel bölümü açın, uzak yolu (bağlantı) veya yerel yolu (dosya) seçin ve listenizi girin.

**TiviMate ve benzeri TV uygulamaları:** Liste eklemeyi, ardından M3U’yu seçin ve bağlantıyı girin. Uzun bir bağlantıyı kumandayla yazmak eziyettir, önce telefon veya web seçeneği arayın.

## Bir listeyi 30 saniyede okuyun

Dosyayı Not Defteri’nde veya başka bir düz metin düzenleyicide açın:

```text
#EXTM3U x-tvg-url="https://example.com/guide.xml"
#EXTINF:-1 tvg-id="news.example" tvg-logo="https://example.com/news.png" group-title="News",Example News
https://example.com/live/news.m3u8
```

Her kanal iki satırdan oluşur. İlki kanalı tanımlar, ikincisi adresidir. Biri eksikse o kanal çalışmaz ve bir sonrakini de bozabilir.

| Bölüm | Ne işe yarar |
| --- | --- |
| `#EXTM3U` | Dosyanın liste olduğunu belirtir. İlk satır olmalıdır |
| `x-tvg-url` | Yayın akışının adresi |
| `tvg-id` | Kanalı yayın akışıyla eşleştirir |
| `group-title` | Kanalın göründüğü klasör |
| Virgülden sonraki metin | Ekranda gördüğünüz ad |

## Arızaların çoğunu bulan dört kontrol

1. **Bağlantıyı tarayıcıda açın.** İndirme başlaması veya metin sayfası iyi işarettir. Hata sayfası, bağlantının ölü, süresi dolmuş veya yanlış yazılmış olduğunu gösterir.
2. **İlk satıra bakın.** `#EXTM3U` yerine `<html>` yazıyorsa sunucu liste değil, web sayfası göndermiştir.
3. **Tek bir kanalı deneyin.** Bir yayın adresini VLC’ye kopyalayın. Orada da açılmıyorsa yayın kapalıdır ve hiçbir oynatıcı bunu düzeltemez.
4. **İkinci bir kanal deneyin.** Tek bir ölü kanal normaldir. Hepsi ölüyse sorun bağlantıda, hesapta veya ağdadır.

## Boş yayın akışını düzeltin

Oynatıcılar kanalları yayın akışıyla bir kimlik üzerinden eşleştirir. Örneğin Kodi eklentisi [önce `tvg-id`, sonra `tvg-name`, ardından kanal adını dener](https://github.com/kodi-pvr/pvr.iptvsimple).

Yalnızca bir kanalda bilgi yoksa kanalı yayın akışı dosyasında arayın ve tam kimliğini `tvg-id` alanına kopyalayın. Hepsi boşsa büyük olasılıkla yayın akışının adresi yanlıştır.

## Çok uzun bir listeyi kısaltın

5.000 kanallı bir liste yavaş yüklenir ve kullanması zordur. Bir kopyasını kaydedin, sonra:

- Hiç izlemeyeceğiniz satır çiftlerini silin.
- Favorilerinizi ayrı bir gruba koyun, örneğin `group-title="Favoriler"`.
- Dosyayı UTF-8 düz metin olarak saklayın, yoksa Türkçe harfler bozulabilir.

## Yasal bir liste nereden bulunur?

- **Evdeki TV alıcısı.** Birçok ağ alıcısı, anteninizin aldığı kanallar için M3U bağlantısı oluşturur.
- **TV veya internet sağlayıcınız**, harici oynatıcılara izin veriyorsa.
- **Kendi yayın adresini paylaşan kanallar.**
- **Kendi videolarınız veya kameralarınız.**

Büyük ligleri vaat eden ücretsiz listelere güvenmeyin. Yayın hakları nadiren vardır ve çoğu maçın ortasında kapanır.

## Bağlantınızı gizli tutun

Bazı bağlantılar kullanıcı adınızı ve şifrenizi içerir. Bağlantıyı alan herkes hesabınızı kullanabilir. Forumlarda paylaşmayın, tanımadığınız kontrol sitelerine yüklemeyin.

## Kısa sorular

**M3U ile M3U8 arasındaki fark nedir?** M3U8, UTF-8 olarak kaydedilmiş listedir. Aynı biçim, tek bir canlı yayını yöneten küçük listelerde de kullanılır.

**M3U yasal mı?** Evet, yalnızca bir dosya biçimidir. Önemli olan içindeki yayınlardır.

**M3U mu, Xtream Codes mu?** [İki giriş türünün karşılaştırmasına](/tr/m3u-vs-xtream-codes/) bakın.
