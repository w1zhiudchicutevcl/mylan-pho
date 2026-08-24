import { useReveal } from "../hooks/useReveal";
import "./About.css";

function About() {
  const ref = useReveal<HTMLDivElement>();

  return (
    <section id="about" className="about">
      <div className="container about__grid">
        <div className="about__image">
          <img
            src="https://images.unsplash.com/photo-1591814468924-caf88d1232e1?q=80&w=1200&auto=format&fit=crop"
            alt="Đầu bếp chuẩn bị phở tại bếp Mylan Pho Express"
          />
        </div>

        <div ref={ref} className="about__text reveal">
          <p className="eyebrow">Câu chuyện của chúng tôi</p>
          <h2 className="about__title">
            Từ bếp nhà ở Sài Gòn,
            <br />
            đến Plano.
          </h2>
          <p>
            Mylan mở quán đầu tiên với một nồi nước dùng và công thức của bà
            ngoại. Không có lối tắt: xương bò được hầm chậm suốt đêm, quế hồi
            được rang tay từng mẻ, rau thơm được đặt tươi mỗi sáng.
          </p>
          <p>
            Hơn 6 năm sau, công thức ấy vẫn không đổi — chỉ có nhiều bàn hơn,
            và nhiều người bạn hơn ghé quán mỗi ngày.
          </p>

          <dl className="about__stats">
            <div>
              <dt>12h</dt>
              <dd>Thời gian hầm nước dùng</dd>
            </div>
            <div>
              <dt>2018</dt>
              <dd>Năm mở quán tại Plano</dd>
            </div>
            <div>
              <dt>100%</dt>
              <dd>Nấu mới mỗi ngày</dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}

export default About;
