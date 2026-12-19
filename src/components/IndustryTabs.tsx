"use client";

import { useState } from "react";
import { industries } from "@/lib/fingpay";
import Icon from "./Icon";
import { onTablistKeyDown } from "@/lib/tabKeys";

function productIcon(label: string) {
  const value = label.toLowerCase();
  if (value.includes("kyc") || value.includes("aadhaar")) return "fingerprint" as const;
  if (value.includes("agent") || value.includes("field")) return "cart" as const;
  if (value.includes("qr") || value.includes("static")) return "qr" as const;
  if (value.includes("cash management") || value.includes("cash")) return "banknote" as const;
  if (value.includes("white label")) return "card" as const;
  if (value.includes("voice")) return "bot" as const;
  if (value.includes("reconciliation") && value.includes("ledger")) return "calculator" as const;
  if (value.includes("reconciliation")) return "calculator" as const;
  if (value.includes("outlet") || value.includes("merchant")) return "store" as const;
  if (value.includes("matm") || value.includes("atm")) return "atm" as const;
  if (value.includes("virtual")) return "card" as const;
  if (value.includes("unified")) return "layers" as const;
  if (value.includes("invoice") || value.includes("payment options")) return "file" as const;
  return "layers" as const;
}

export default function IndustryTabs() {
  const [industryIndex, setIndustryIndex] = useState(0);
  const [productIndex, setProductIndex] = useState(0);
  const industry = industries[industryIndex];
  const product = industry.products[productIndex] ?? industry.products[0];

  return (
    <div className="industry-tabs">
      <div className="tabs-bar ind-tabs-bar" role="tablist" aria-label="Industries" onKeyDown={onTablistKeyDown}>
        {industries.map((item, index) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={index === industryIndex}
            tabIndex={index === industryIndex ? 0 : -1}
            aria-controls={`industry-panel-${item.id}`}
            id={`industry-tab-${item.id}`}
            className={`tab-btn ${index === industryIndex ? "is-active" : ""}`}
            onClick={() => {
              setIndustryIndex(index);
              setProductIndex(0);
            }}
          >
            <Icon name={item.icon} className="tab-icon" />
            <span>{item.label}</span>
          </button>
        ))}
      </div>

      <div
        className="ind-panel"
        role="tabpanel"
        id={`industry-panel-${industry.id}`}
        aria-labelledby={`industry-tab-${industry.id}`}
      >
        <div
          className="product-list"
          role="tablist"
          aria-label={`${industry.label} products`}
          aria-orientation="vertical"
          onKeyDown={(event) => onTablistKeyDown(event, "vertical")}
        >
          {industry.products.map((item, index) => (
            <button
              key={item.label}
              type="button"
              role="tab"
              aria-selected={index === productIndex}
              tabIndex={index === productIndex ? 0 : -1}
              id={`product-tab-${industry.id}-${index}`}
              className={`product-tab ${index === productIndex ? "is-active" : ""}`}
              onClick={() => setProductIndex(index)}
            >
              <Icon name={productIcon(item.label)} className="product-icon" />
              <span>{item.label}</span>
            </button>
          ))}
        </div>

        <div className="ind-center">
          <div className="ind-media">
            {product.media.kind === "youtube" ? (
              <iframe
                key={`${industry.id}-${product.media.id}`}
                src={`https://www.youtube.com/embed/${product.media.id}?rel=0&modestbranding=1`}
                title={`${product.label} overview video`}
                loading="lazy"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              />
            ) : (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={product.media.src} alt={`${product.label} preview`} />
            )}
          </div>
          <p className="ind-intro">{product.intro}</p>
          <p className="stack-title">Our Product Stack</p>
          <div className="stack-logos">
            {industry.logos.map((src) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img key={src} src={src} alt="" />
            ))}
          </div>
        </div>

        <div
          className="ind-side-card"
          role="group"
          aria-label={`${product.label} highlights`}
          key={`${industry.id}-${product.label}`}
        >
          <h3>{product.headline}</h3>
          <ul>
            {product.points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
