import { hours, restaurantInfo } from "../data/siteData";
import "./LocationHours.css";

function LocationHours() {
  return (
    <section id="visit" className="visit">
      <div className="container visit__grid">
        <div>
          <p className="eyebrow">Ghé quán</p>
          <h2 className="visit__title">Hẹn gặp bạn ở Plano</h2>

          <div className="visit__block">
            <h3>Địa chỉ</h3>
            <p>
              {restaurantInfo.addressLine1}
              <br />
              {restaurantInfo.addressLine2}
            </p>
            <a className="visit__link" href={restaurantInfo.mapsUrl} target="_blank" rel="noreferrer">
              Chỉ đường trên Google Maps →
            </a>
          </div>

          <div className="visit__block">
            <h3>Liên hệ</h3>
            <p>
              <a href={restaurantInfo.phoneHref}>{restaurantInfo.phone}</a>
            </p>
            <a className="visit__link" href={restaurantInfo.instagramUrl} target="_blank" rel="noreferrer">
              @mylanphoexpress trên Instagram →
            </a>
          </div>

          <a className="btn btn--chili visit__cta" href={restaurantInfo.orderUrl} target="_blank" rel="noreferrer">
            Đặt món trực tuyến
          </a>
        </div>

        <div className="visit__hours">
          <h3>Giờ mở cửa</h3>
          <ul>
            {hours.map((h) => (
              <li key={h.day}>
                <span>{h.day}</span>
                <span className="visit__hours-time">{h.hours}</span>
              </li>
            ))}
          </ul>
          <p className="visit__note">Order online mở đến trước giờ đóng cửa 30 phút.</p>
        </div>
      </div>
    </section>
  );
}

export default LocationHours;
