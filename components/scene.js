import Image from "next/image";
import { useEffect, useRef } from "react";
import DeskCat from "./DeskCat";

// All scene elements use the original illustration's coordinate system.
const windows = [
  [890, 383],
  [905, 415],
  [961, 343],
  [944, 365],
  [985, 411],
  [1057, 371],
  [1096, 343],
  [1130, 406],
  [1163, 334],
  [1198, 304],
  [1211, 323],
  [1225, 402],
  [1246, 364],
  [1268, 427],
  [1293, 391],
  [1317, 381],
  [1403, 341],
  [1482, 320],
  [1510, 394],
  [1539, 381],
  [1610, 406],
];

function City() {
  return (
    <svg className="city" viewBox="0 0 1672 941" preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <linearGradient id="meteor">
          <stop stopColor="white" />
          <stop offset="1" stopColor="#9074ff" stopOpacity="0" />
        </linearGradient>
        <clipPath id="glass">
          <path d="M1040 44H1547V283H1040Z" />
        </clipPath>
      </defs>
      <g clipPath="url(#glass)">
        <g className="mist" fill="#f1adff" opacity=".15">
          <path d="M1041 233h45v-5h32v-7h24v5h12v4h45v4h-158zM1278 243h54v-5h15v-5h32v4h23v3h17v4h-141z" />
          <path d="M1317 191h39v-3h26v-4h15v-4h32v7h17v2h28v3h-157z" />
        </g>
        <g className="meteor">
          <path fill="url(#meteor)" d="M0 0h180v3H0z" transform="rotate(-24)" />
          <path fill="#fff" d="M-2 -3h3v2h3v4H1v3h-3V3h-3v-4h3z" />
        </g>
      </g>
      {windows.map(([x, y], i) => (
        <rect
          className="window-light"
          key={x}
          x={x}
          y={y}
          width="4"
          height="6"
          fill={i % 2 ? "#ffc480" : "#fffcee"}
          style={{ animationDelay: -i * 1.68 + "s", animationDuration: 4 + (i % 5) + "s" }}
        />
      ))}
      <g className="screen">
        <path fill="#201b4d" d="M1060 545l202 -3 2 96 -200 8Z" />
        <g transform="matrix(1 -.024 .04 1 1074 554)">
          {[123, 74, 142, 57, 94, 125, 78, 148].map((width, i) => (
            <g key={i} transform={"translate(" + (i % 4 ? 18 : 0) + " " + i * 11 + ")"}>
              <g className="typing" style={{ animationDelay: i * 0.79 + "s" }}>
                <rect width={width * 0.28} height="5" fill={i % 2 ? "#b28aff" : "#60dfcc"} />
                <rect
                  x={width * 0.28 + 7}
                  width={width * 0.5}
                  height="5"
                  fill={i % 3 ? "#ff9ab5" : "#93afff"}
                />
                <rect
                  x={width * 0.78 + 12}
                  width={width * 0.2}
                  height="5"
                  fill={i % 3 ? "#c19bff" : "#ffb68c"}
                />
              </g>
            </g>
          ))}
        </g>
      </g>
      <path
        className="steam"
        fill="none"
        stroke="#ffd0d4"
        strokeWidth="4"
        d="M939 639h7v-5h4v-6h-5v-5h-6v-6h6v-7h6"
      />
      <g className="notes" fill="#dac1ff">
        <path d="M1322 448h6v-16h12v4h-8v16h-10z" />
        <path d="M1341 423h5v-14h15v16h-8v-4h5v-8h-9v14h-8z" />
      </g>
    </svg>
  );
}

// Leave small, short-lived pixel stars behind the pointer.
function Stardust() {
  const layer = useRef(null);
  useEffect(() => {
    const field = layer.current;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    let last = 0;
    const sparkle = (e) => {
      if (motion.matches || e.pointerType !== "mouse" || e.timeStamp - last < 55) return;
      last = e.timeStamp;
      const star = document.createElement("i");
      star.style.left = e.clientX + "px";
      star.style.top = e.clientY + "px";
      field.appendChild(star);
      const float = star.animate(
        [
          { opacity: 0, transform: "scale(.5)" },
          { opacity: 0.85, offset: 0.18 },
          {
            opacity: 0,
            transform: "translate(" + (Math.random() - 0.5) * 36 + "px,32px) scale(0)",
          },
        ],
        { duration: 680, easing: "ease-out" },
      );
      float.onfinish = () => star.remove();
    };
    window.addEventListener("pointermove", sparkle);
    return () => window.removeEventListener("pointermove", sparkle);
  }, []);
  return <div ref={layer} className="stardust" aria-hidden="true" />;
}

export default function Scene() {
  return (
    <>
      <Stardust />
      <div className="scene">
        <div className="stage">
          <Image src="/skyline.webp" fill unoptimized priority alt="" />
          <City />
          <div className="lamplight" />
          <div className="starlight" aria-hidden="true">
            <i />
            <i />
            <i />
            <i />
          </div>
          <DeskCat />
        </div>
      </div>
    </>
  );
}
