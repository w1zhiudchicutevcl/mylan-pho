import { restaurantInfo } from "../data/siteData";
import "./Hero.css";

function Hero() {
  return (
    <section id="top" className="hero">
      <div className="hero__steam" aria-hidden="true">
        <span />
        <span />
        <span />
      </div>

      <div className="hero__content container">
        <p className="eyebrow">Plano, Texas · Từ 2018</p>
        <h1 className="hero__title">
          Nước dùng
          <br />
          hầm <em>12 giờ</em>,
          <br />
          mỗi ngày.
        </h1>
        <p className="hero__subtitle">
          Phở Việt Nam chuẩn vị, nấu thủ công mỗi sáng — từ xương bò hầm chậm
          đến rau thơm hái tươi. Không đường tắt, không công thức nhanh.
        </p>
        <div className="hero__actions">
          <a className="btn btn--chili" href={restaurantInfo.orderUrl} target="_blank" rel="noreferrer">
            Đặt món trực tuyến
          </a>
          <a className="btn btn--ghost" href="#menu">
            Xem thực đơn
          </a>
        </div>
      </div>

      <div className="hero__bowl" aria-hidden="true">
        <img
          src="https://images.unsplash.com/photo-1600891964599-f61ba0e24092?q=80&w=1400&auto=format&fit=crop"
          alt=""
        />
      </div>
    </section>
  );
}

export default Hero;
