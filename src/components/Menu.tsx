import { useState } from "react";
import { menuGroups } from "../data/menuData";
import { restaurantInfo } from "../data/siteData";
import "./Menu.css";

function Menu() {
  const [activeGroup, setActiveGroup] = useState(menuGroups[0].id);
  const current = menuGroups.find((g) => g.id === activeGroup) ?? menuGroups[0];

  return (
    <section id="menu" className="menu">
      <div className="container">
        <div className="menu__header">
          <p className="eyebrow">Thực đơn</p>
          <h2 className="menu__title">Chọn món hôm nay</h2>
        </div>

        <div className="menu__tabs" role="tablist" aria-label="Danh mục thực đơn">
          {menuGroups.map((group) => (
            <button
              key={group.id}
              role="tab"
              aria-selected={group.id === activeGroup}
              className={`menu__tab ${group.id === activeGroup ? "is-active" : ""}`}
              onClick={() => setActiveGroup(group.id)}
            >
              {group.label}
            </button>
          ))}
        </div>

        <div className="menu__grid">
          {current.items.map((item, i) => (
            <article className="ticket" key={item.id} style={{ ["--i" as string]: i }}>
              <div className="ticket__row">
                <h3 className="ticket__name">{item.name}</h3>
                <span className="ticket__price">${item.price}</span>
              </div>
              <p className="ticket__desc">{item.description}</p>
              {item.tag && <span className="ticket__tag">{item.tag}</span>}
              <div className="ticket__perf" aria-hidden="true" />
            </article>
          ))}
        </div>

        <div className="menu__footer">
          <p>Thực đơn đầy đủ và giá có thể thay đổi theo mùa.</p>
          <a className="btn btn--chili" href={restaurantInfo.orderUrl} target="_blank" rel="noreferrer">
            Đặt món trực tuyến
          </a>
        </div>
      </div>
    </section>
  );
}

export default Menu;
