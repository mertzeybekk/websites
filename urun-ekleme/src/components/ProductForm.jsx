import { useState } from "react";
import "./ProductForm.css";

const KATEGORILER = ["Elektronik", "Giyim", "Gıda", "Ev & Yaşam", "Spor", "Diğer"];

const bos = { ad: "", fiyat: "", stok: "", kategori: "", aciklama: "" };

function ProductForm({ onAdd }) {
  const [form, setForm] = useState(bos);
  const [hatalar, setHatalar] = useState({});
  const [basari, setBasari] = useState(false);

  const dogrula = () => {
    const h = {};
    if (!form.ad.trim()) h.ad = "Ürün adı zorunludur.";
    if (!form.fiyat || isNaN(form.fiyat) || Number(form.fiyat) <= 0)
      h.fiyat = "Geçerli bir fiyat girin.";
    if (!form.stok || isNaN(form.stok) || Number(form.stok) < 0)
      h.stok = "Geçerli bir stok adedi girin.";
    if (!form.kategori) h.kategori = "Kategori seçiniz.";
    return h;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const h = dogrula();
    if (Object.keys(h).length > 0) {
      setHatalar(h);
      return;
    }
    onAdd({ ...form, fiyat: Number(form.fiyat), stok: Number(form.stok) });
    setForm(bos);
    setHatalar({});
    setBasari(true);
    setTimeout(() => setBasari(false), 2500);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setHatalar((prev) => ({ ...prev, [name]: undefined }));
  };

  return (
    <div className="form-card">
      <h2>Yeni Ürün Ekle</h2>
      {basari && <div className="basari-mesaj">Ürün başarıyla eklendi!</div>}
      <form onSubmit={handleSubmit} noValidate>
        <div className="form-group">
          <label>Ürün Adı</label>
          <input
            type="text"
            name="ad"
            value={form.ad}
            onChange={handleChange}
            placeholder="Örn: Kablosuz Kulaklık"
            className={hatalar.ad ? "hata" : ""}
          />
          {hatalar.ad && <span className="hata-mesaj">{hatalar.ad}</span>}
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>Fiyat (₺)</label>
            <input
              type="number"
              name="fiyat"
              value={form.fiyat}
              onChange={handleChange}
              placeholder="0.00"
              min="0"
              step="0.01"
              className={hatalar.fiyat ? "hata" : ""}
            />
            {hatalar.fiyat && <span className="hata-mesaj">{hatalar.fiyat}</span>}
          </div>

          <div className="form-group">
            <label>Stok Adedi</label>
            <input
              type="number"
              name="stok"
              value={form.stok}
              onChange={handleChange}
              placeholder="0"
              min="0"
              className={hatalar.stok ? "hata" : ""}
            />
            {hatalar.stok && <span className="hata-mesaj">{hatalar.stok}</span>}
          </div>
        </div>

        <div className="form-group">
          <label>Kategori</label>
          <select
            name="kategori"
            value={form.kategori}
            onChange={handleChange}
            className={hatalar.kategori ? "hata" : ""}
          >
            <option value="">Kategori seçin...</option>
            {KATEGORILER.map((k) => (
              <option key={k} value={k}>{k}</option>
            ))}
          </select>
          {hatalar.kategori && <span className="hata-mesaj">{hatalar.kategori}</span>}
        </div>

        <div className="form-group">
          <label>Açıklama <span className="opsiyonel">(opsiyonel)</span></label>
          <textarea
            name="aciklama"
            value={form.aciklama}
            onChange={handleChange}
            placeholder="Ürün hakkında kısa bir açıklama..."
            rows={3}
          />
        </div>

        <button type="submit" className="ekle-btn">Ürün Ekle</button>
      </form>
    </div>
  );
}

export default ProductForm;
