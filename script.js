
function hesapla() {

    // Bahçe alanını al
    const alan = Number(
        document.getElementById("metrekare").value
    );

    // Zemin birim fiyatını al
    const zeminFiyat = Number(
        document.getElementById("zemin").value
    );

    // Çiçek birim fiyatını al
    const cicekFiyat = Number(
        document.getElementById("cicek").value
    );

    const sonuc = document.getElementById("sonuc");

    // Metrekare kontrolü
    if (alan <= 0 || !Number.isFinite(alan)) {
        sonuc.textContent =
            "Lütfen geçerli bir metrekare giriniz.";
        return;
    }

    // Zemin maliyetini hesapla
    const zeminMaliyet = zeminFiyat * alan;

    // Çiçek maliyetini hesapla
    const cicekMaliyet = cicekFiyat * alan;

    // Toplam fiyatı hesapla
    const toplam = zeminMaliyet + cicekMaliyet;

    // Sonucu ekrana yazdır
    sonuc.textContent =
        "Toplam Fiyat: " +
        toplam.toLocaleString("tr-TR") + " TL";
}
