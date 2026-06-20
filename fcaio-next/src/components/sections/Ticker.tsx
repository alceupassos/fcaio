import { tickerItems } from "@/lib/content";

export default function Ticker() {
  const loop = [...tickerItems, ...tickerItems];
  return (
    <div className="ticker" aria-hidden="true">
      <div className="ticker-track">
        {loop.map((item, i) => (
          <div className="ticker-item" key={i}>
            {item}
          </div>
        ))}
      </div>
    </div>
  );
}
