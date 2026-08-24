import { galleryImages } from "../data/siteData";
import "./Gallery.css";

function Gallery() {
  return (
    <section id="gallery" className="gallery">
      <div className="container">
        <div className="gallery__header">
          <p className="eyebrow">Hình ảnh</p>
          <h2 className="gallery__title">Một góc quán, một bữa ăn</h2>
        </div>

        <div className="gallery__grid">
          {galleryImages.map((img) => (
            <figure className="gallery__item" key={img.id}>
              <img src={img.src} alt={img.alt} loading="lazy" />
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Gallery;
