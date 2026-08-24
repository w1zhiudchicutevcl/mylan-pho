import { restaurantInfo } from "../data/siteData";
import "./Footer.css";

function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand">
          <p className="footer__logo">
            Mylan <span>Phở</span> Express
          </p>
          <p>{restaurantInfo.addressLine2}</p>
        </div>

        <div className="footer__links">
          <a href="#menu">Thực đơn</a>
          <a href="#about">Câu chuyện</a>
          <a href="#gallery">Hình ảnh</a>
          <a href="#visit">Ghé quán</a>
          <a href={restaurantInfo.orderUrl} target="_blank" rel="noreferrer">
            Đặt món
          </a>
        </div>

        <p className="footer__copy">© {year} Mylan Pho Express. Made with phở in Plano, TX.</p>
      </div>
    </footer>
  );
}

export default Footer;
