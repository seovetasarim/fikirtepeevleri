import Icon from "./Icon";

export default function PageTitle({ total }: { total: number }) {
  return (
    <section className="page-title">
      <div className="container">
        <nav className="breadcrumb" aria-label="Sayfa yolu">
          <Icon name="home" size={18} />
          <a href="/">Ana Sayfa</a>
          <Icon name="chevronDown" size={14} rotate={-90} />
          <a href="#">Kiralık İlanlar</a>
          <Icon name="chevronDown" size={14} rotate={-90} />
          <span>Fikirtepe Kiralık Daireler</span>
        </nav>

        <div className="title-row">
          <div className="title-text">
            <h1>Fikirtepe Kiralık Daireler — {total} İlan</h1>
            <p>Fikirtepe&apos;de kiralık daire seçeneklerini filtreleyerek hemen inceleyin.</p>
          </div>
          <div className="title-actions">
            <a href="#" className="btn btn-outline-light">
              <Icon name="mapPin" size={22} /> Haritada Gör
            </a>
            <a href="#" className="btn btn-outline-light">
              <Icon name="heart" size={22} /> Kaydedilenler
            </a>
            <a href="#" className="btn btn-outline-light">
              <Icon name="bell" size={22} /> Filtreyi Kaydet
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
