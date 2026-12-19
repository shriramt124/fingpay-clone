"use client";

import { useState } from "react";
import { apiGroups } from "@/lib/fingpay";
import Icon from "./Icon";
import { onTablistKeyDown } from "@/lib/tabKeys";

export default function ApiTabs() {
  const [activeIndex, setActiveIndex] = useState(0);
  const group = apiGroups[activeIndex];

  return (
    <div className="api-tabs">
      <div className="tabs-bar api-tabs-bar" role="tablist" aria-label="Financial API solutions" onKeyDown={onTablistKeyDown}>
        {apiGroups.map((item, index) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={index === activeIndex}
            tabIndex={index === activeIndex ? 0 : -1}
            aria-controls={`api-panel-${item.id}`}
            id={`api-tab-${item.id}`}
            className={`tab-btn ${index === activeIndex ? "is-active" : ""}`}
            onClick={() => setActiveIndex(index)}
          >
            <Icon name={item.icon} className="tab-icon" />
            <span>{item.label}</span>
          </button>
        ))}
      </div>

      <div
        className="api-panel"
        role="tabpanel"
        id={`api-panel-${group.id}`}
        aria-labelledby={`api-tab-${group.id}`}
        key={group.id}
      >
        <ul className="api-list">
          {group.items.map((item) => (
            <li className="api-item" key={item.name}>
              <span className="api-item-icon">
                <Icon name={item.icon as Parameters<typeof Icon>[0]["name"]} />
              </span>
              <div>
                <h3>{item.name}</h3>
                <p>{item.text}</p>
              </div>
            </li>
          ))}
        </ul>
        <div className="api-visual">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={group.image} alt={`${group.label} solutions`} />
        </div>
      </div>
    </div>
  );
}
