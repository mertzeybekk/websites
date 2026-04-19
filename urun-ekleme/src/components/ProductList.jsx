import "./ProductList.css";

function ProductList({ products, onDelete }) {
  if (products.length === 0) {
    return (
      <div className="list-card bos">
        <div className="bos-ikon">📦</div>
        <p>Henüz ürün eklenmedi.</p>
        <span>Sol formu kullanarak ürün ekleyebilirsiniz.</span>
      </div>
    );
  }

  return (
    <div className="list-card">
      <h2>Ürün Listesi <span className="sayi">({products.length})</span></h2>
      <div className="urun-listesi">
        {products.map((p) => (
          <div key={p.id} className="urun-karti">
            <div className="urun-bilgi">
              <div className="urun-ad">{p.ad}</div>
              <div className="urun-kategori">{p.kategori}</div>
              {p.aciklama && <div className="urun-aciklama">{p.aciklama}</div>}
            </div>
            <div className="urun-sag">
              <div className="urun-fiyat">{p.fiyat.toLocaleString("tr-TR")} ₺</div>
              <div className="urun-stok">Stok: {p.stok}</div>
              <button className="sil-btn" onClick={() => onDelete(p.id)}>Sil</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ProductList;
