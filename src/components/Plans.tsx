import Link from "next/link";

const officialPlans = "https://fikirtepe.emlakkonut.com.tr/tr/parcels/3";

const plans = [
  {
    no: "01",
    type: "1+1",
    text: "Tek yaşam ve yatırım için sade plan.",
    rooms: [
      { x: 4, y: 4, w: 92, h: 78, label: "Salon" },
      { x: 4, y: 82, w: 46, h: 34, label: "Mutfak" },
      { x: 50, y: 82, w: 46, h: 34, label: "Banyo" },
      { x: 96, y: 4, w: 60, h: 112, label: "Yatak" },
    ],
  },
  {
    no: "02",
    type: "2+1",
    text: "Çift ve küçük aile için dengeli oda.",
    rooms: [
      { x: 4, y: 4, w: 88, h: 112, label: "Salon" },
      { x: 92, y: 4, w: 64, h: 52, label: "Yatak" },
      { x: 92, y: 56, w: 64, h: 32, label: "Yatak" },
      { x: 92, y: 88, w: 64, h: 28, label: "Banyo" },
    ],
  },
  {
    no: "03",
    type: "3+1",
    text: "Oturmak için en çok bakılan tip.",
    rooms: [
      { x: 4, y: 4, w: 50, h: 48, label: "Yatak" },
      { x: 54, y: 4, w: 50, h: 48, label: "Yatak" },
      { x: 104, y: 4, w: 52, h: 48, label: "Yatak" },
      { x: 4, y: 52, w: 102, h: 64, label: "Salon" },
      { x: 106, y: 52, w: 50, h: 32, label: "Mutfak" },
      { x: 106, y: 84, w: 50, h: 32, label: "Banyo" },
    ],
  },
  {
    no: "04",
    type: "4+1",
    text: "Geniş aile için ferah yerleşim.",
    rooms: [
      { x: 4, y: 4, w: 38, h: 46, label: "Oda" },
      { x: 42, y: 4, w: 38, h: 46, label: "Oda" },
      { x: 80, y: 4, w: 38, h: 46, label: "Oda" },
      { x: 118, y: 4, w: 38, h: 46, label: "Oda" },
      { x: 4, y: 50, w: 100, h: 66, label: "Salon" },
      { x: 104, y: 50, w: 52, h: 34, label: "Mutfak" },
      { x: 104, y: 84, w: 52, h: 32, label: "Banyo" },
    ],
  },
];

export default function Plans() {
  return (
    <section className="plans" id="daireler" aria-labelledby="plans-title">
      <header className="plans-head">
        <div>
          <p className="plans-kicker">Konut tipleri</p>
          <h2 id="plans-title">Fikirtepe’de daire seçenekleri</h2>
        </div>
        <p>
          Aşağıdaki çizimler yerleşimi anlatan şemalardır. Resmi kat planları
          blok bazında Emlak Konut sayfasında yayınlanır; metrekare yaklaşık
          62–210 m² aralığındadır.
        </p>
      </header>
      <ul>
        {plans.map((plan) => (
          <li key={plan.type}>
            <span>{plan.no}</span>
            <svg className="plan-sketch" viewBox="0 0 160 120" role="img" aria-label={`${plan.type} şematik plan`}>
              {plan.rooms.map((room) => (
                <g key={`${room.label}-${room.x}-${room.y}`}>
                  <rect x={room.x} y={room.y} width={room.w} height={room.h} />
                  <text x={room.x + room.w / 2} y={room.y + room.h / 2}>
                    {room.label}
                  </text>
                </g>
              ))}
            </svg>
            <h3>{plan.type}</h3>
            <p>{plan.text}</p>
            <a href={officialPlans} target="_blank" rel="noreferrer">
              Resmi plan
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
