---
title: "IPTV’de yayın akışı (EPG) boş mu? Ekleme ve düzeltme"
seoTitle: "IPTV’de EPG boş mu? Yayın akışını ekleme, düzeltme"
description: "IPTV oynatıcınıza yayın akışı (EPG) ekleyin; boş veya saati kaymış programları tek bir kimliği, saati ve bağlantıyı kontrol ederek düzeltin."
updatedDate: 2026-12-30
---

EPG, ekrandaki yayın akışıdır. Oynatıcı onu genelde XMLTV biçiminde ayrı bir dosyadan yükler ve kanallarla bir kimlik üzerinden eşleştirir. Programlar eksikse çoğu zaman bu eşleşme olmamıştır.

Bu yüzden bakılacak üç şey vardır: bağlantı, kimlik ve saat.

## Yayın akışı ekleyin

1. Yayın akışının adresini alın. Genelde `.xml` veya `.xml.gz` ile biter.
2. Oynatıcının ayarlarında EPG, TV rehberi veya XMLTV’yi arayın.
3. Adresi yapıştırıp kaydedin.
4. Yenileyin ve bekleyin: büyük bir dosya birkaç dakika sürebilir.

Xtream Codes girişinde yayın akışı çoğu zaman kendiliğinden yüklenir. [M3U mu, Xtream Codes mu?](/tr/m3u-vs-xtream-codes/)

## Tüm kanallar boş

- Bağlantıyı tarayıcıda açın. Hata, adresin ölü olduğunu gösterir.
- Dosyadaki tarihlere bakın. Geçen hafta biten bir akış hiçbir şey göstermez.
- Yayın akışı önbelleğini temizleyip yenileyin.

## Bazı kanallar boş

Yayın akışı dosyasını açın ve kanal adını arayın. Şöyle bir satır görürsünüz:

```text
<channel id="news.example">
```

Bu kimliği listenize aynen kopyalayın:

```text
#EXTINF:-1 tvg-id="news.example",Example News
```

Tek bir farklı harf eşleşmeyi bozar. [M3U denetleyicimiz](/tr/tools/m3u-checker/) kimliği olmayan kanalları sayar.

## Tüm programların saati kaymış

Bu bir saat dilimi sorunudur. Bu sırayla ve her seferinde tek ayarı değiştirerek kontrol edin:

1. Televizyonun veya kutunun saat dilimi
2. Oynatıcıdaki yayın akışı kaydırması
3. Oynatıcı destekliyorsa listedeki `tvg-shift` değeri

## Veriler nereden gelir?

En iyi kaynak, kanallarınızı sağlayan yerdir. Herkese açık kanallar için [iptv-org/epg](https://github.com/iptv-org/epg) açık projesi yayın akışı oluşturur, ama Node.js ve biraz deneyim ister. Rastgele ücretsiz bağlantılara güvenmeyin, çoğu kaybolur.

## Kısa sorular

**Ne sıklıkla yenilenmeli?** Günde bir kez yeter.

**Neden bu kadar yavaş?** Büyük olasılıkla sizde olmayan binlerce kanalı kapsıyordur. Daha küçük bir akış kullanın veya [listeyi kısaltın](/tr/m3u-iptv-playlist/).
