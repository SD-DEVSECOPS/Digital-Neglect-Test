// Canonical labels for new exports, including headers from earlier Turkish workbooks.
const workbookLabel = (() => {
  const fold = value => String(value).trim().toLowerCase().replace(/ı/g, "i").normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  const names = new Map();
  for (const [oldName, english] of Object.entries({
  "Hasta No": "Patient ID",
  "Numara": "Patient ID",
  "Hasta": "Patient Name",
  "Yaş": "Age",
  "Hasta özeti": "Patient Summary",
  "Çizgiler": "Lines",
  "Dosya": "File",
  "Ölçülen": "Measured",
  "Boş": "Blank",
  "Ölçülemedi": "Unmeasurable",
  "Sağ": "Right",
  "Sol": "Left",
  "Merkez": "Centre",
  "Yönlü ortalama": "Mean signed deviation",
  "Mutlak ortalama": "Mean absolute deviation",
  "Standart sapma": "Standard deviation",
  "Uzunluk (cm)": "Length (cm)",
  "Durum": "Status",
  "Sapma (%)": "Deviation (%)",
  "Tahmini sapma (mm)": "Estimated deviation (mm)",
  "Hasta özetine dahil": "Included in summary",
  "hesap dışı": "excluded",
  "yüzde puanı": "percentage points",
  "Çizgi": "Line",
  "Ölçüldü": "Measured",
  "Kontrol gerekli": "Review required",
  "Evet": "Yes",
  "Hayır": "No",
  "Ölçülen (n)": "Measured (n)",
  "Ölçülen (%)": "Measured (%)",
  "Boş (n)": "Blank (n)",
  "Boş (%)": "Blank (%)",
  "Ölçülemedi (n)": "Unmeasurable (n)",
  "Ölçülemedi (%)": "Unmeasurable (%)",
  "Sağ (n)": "Right (n)",
  "Sağ (%)": "Right (%)",
  "Sol (n)": "Left (n)",
  "Sol (%)": "Left (%)",
  "Merkez (n)": "Centre (n)",
  "Merkez (%)": "Centre (%)",
  "Yönlü ortalama (%)": "Mean signed deviation (%)",
  "Mutlak ortalama (%)": "Mean absolute deviation (%)",
  "Standart sapma (yüzde puanı)": "Standard deviation (percentage points)",
  "Toplam Çizim": "Total Draws",
  "Negatif Hatalar": "Negative Errors",
  "Pozitif Hatalar": "Positive Errors",
  "Yönsel Sapma (İşaretli Ortalama Hata %)": "Directional Bias (Signed Avg %)",
  "Genel Doğruluk Hatası (Mutlak Ortalama Hata %)": "Overall Accuracy (Abs Avg %)",
  "Standart Sapma (%)": "Standard Deviation (%)",
  "Yönsel Sapma (Piksel)": "Directional Bias (Pixels)",
  "Ort. Hata (Piksel)": "Avg Error (Abs Pixels)",
  "Ort. Hata (Tahmini cm)": "Avg Error (Est. cm)",
  "Ort. Hata (Tahmini inch)": "Avg Error (Est. inch)",
  "Ort. Negatif Piksel": "Avg Negative Pixels",
  "Ort. Pozitif Piksel": "Avg Positive Pixels",
  "Negatif Hataların Ortalaması (%)": "Avg Negative %",
  "Pozitif Hataların Ortalaması (%)": "Avg Positive %",
  "En Yakın İşaretleme %": "Closest Mark %",
  "En Uzak İşaretleme %": "Biggest Miss %",
  "Toplam küçük yıldız": "Total small stars",
  "Demo yıldızı sayısı": "Demonstration stars",
  "Maksimum skor": "Maximum score",
  "Silinen yıldız": "Stars cancelled",
  "Sol tarafta silinen": "Left stars cancelled",
  "Sağ tarafta silinen": "Right stars cancelled",
  "Lateralite indeksi": "Laterality index",
  "USN": "USN",
  "Süre (sn)": "Duration (s)",
  "Ortalama süre (sn)": "Mean time (s)",
  "Yıldızlı çizgi": "Strokes with stars",
  "Boş çizgi": "Strokes without stars",
  "Solda toplam bekleme (sn)": "Total left dwell time (s)",
  "Sağda toplam bekleme (sn)": "Total right dwell time (s)",
  "İşaretleme sırası": "Cancellation order",
  "Sapma (px)": "Deviation (px)",
  "Sapma (cm)": "Deviation (cm)",
  "Sapma (inç)": "Deviation (in)",
  "Yıldız adları": "Star names",
  "Yön": "Direction",
  "Doğru": "Correct",
  "Çizgi Bölme": "Line Bisection",
  "Yıldız Silme": "Star Cancellation",
  "Kâğıt testi": "Paper test"
})) {
    names.set(fold(oldName), english);
    if (!names.has(fold(english))) names.set(fold(english), english);
  }
  for (const alias of ["PatientID","Patient ID","HastaNo","Hasta no","Number"]) names.set(fold(alias),"Patient ID");
  for (const alias of ["Hasta adı","Ad soyad","Adı soyadı","Hasta adı soyadı","Ad soyadı","İsim soyisim"]) names.set(fold(alias),"Patient Name");
  return function translate(label) {
    if (typeof label !== "string") return label;
    if (label.includes(" | ")) return label.split(" | ").map(translate).join(" | ");
    const row = label.match(/^Çizgi (\d+)(.*)$/);
    if (row) return "Line " + row[1] + row[2].replace(" (hesap dışı)", " (excluded)").replace(/ · (.+)$/, (_, field) => " · " + translate(field));
    return names.get(fold(label)) || label;
  };
})();
