import { useState } from "react";
import styles from "@/styles/Cat.module.css";

export default function DeskCat() {
  const [pets, setPets] = useState(0);

  return (
    <button
      className={styles.cat}
      type="button"
      aria-label="Pet the cat"
      onPointerEnter={(event) => {
        if (event.pointerType === "mouse") setPets((n) => n + 1);
      }}
      onClick={() => setPets((n) => n + 1)}
    >
      <svg
        viewBox="0 0 70 60"
        preserveAspectRatio="none"
        shapeRendering="crispEdges"
        aria-hidden="true"
      >
        <path fill="#0c0721" opacity=".68" d="M16 56h42v1h6v2H22v-1h-6z" />
        <g className={styles.tail}>
          <path
            fill="#170f30"
            d="M39 48H23v-1h-5v-2h-3v-3h-2v-5h1v-7h-2v-3H9v-1H5v2H3v3h2v3h1v9h1v4h2v3h3v2h3v2h6v1h9v-1h9z"
          />
          <path
            fill="#6854ad"
            d="M6 26h3v1H6v1H4v3H3v-4h3zm-1 6h1v2H5zm1 3h1v8H6zm1 8h1v4H7zm1 4h2v3H9v-2H8zm3 4h3v1h-3zm4 2h5v1h-5z"
          />
          <path
            fill="#362460"
            d="M4 28h5v1H7v1H5v1H4zm2 3h3v2H6zm1 4h4v2H9v4H7zm1 9h4v2H9v1H8zm4 4h3v2h-2v-1h-1zm5 3h3v1h-3z"
          />
          <path
            fill="#a75b67"
            d="M10 27h2v2h-1v-1h-1zm3 3h1v6h-1zm0 11h1v2h-1zm2 3h2v2h-2zm4 2h4v1h-4z"
          />
        </g>
        {/* Haunches and front paws */}
        <path
          fill="#100c27"
          d="M36 26h19v4h3v5h1v4h2v13h-2v3h2v3H26v-2h-3v-4h-1v-8h2v-5h3v-4h3v-2h3v-3h3z"
        />
        <path
          fill="#33245a"
          d="M36 27h4v5h-3v3h-3v5h-2v2h3v3h2v5h-2v-4h-2v-2h-6v2h-2v6h-2v-9h2v-4h2v-3h3v-3h3v-2h3z"
        />
        <path
          fill="#7258ad"
          d="M34 30h2v2h-2v2h-3v-1h2v-2h1zm-5 4h2v2h-2v2h-2v2h-1v2h-2v-3h2v-2h2v-2h1zm-5 8h1v4h-1v6h-2v-7h1v-2h1z"
        />
        <path
          fill="#463066"
          d="M24 52h2v2h4v1h4v1h-7v-1h-3zm15-9h2v8h2v2h-3v2h-2v-4h1zm11 2h1v6h2v2h-2v2h-2z"
        />
        <path
          fill="#793951"
          d="M53 30h3v2h2v6h-2v3h-3v2h-4v-3h2v-3h2zm4 10h3v10h-2v3h-2v-3h1zm-6 13h6v1h-6zm-11 0h5v1h-5z"
        />
        <path
          fill="#ffa15b"
          d="M55 29h2v2h1v2h1v4h-1v-2h-1v-3h-2zm3 9h2v3h1v6h-1v-5h-1zm0 15h2v2h-2zm-5 2h2v1h-2zm-10 0h2v1h-2z"
        />
        <path fill="#291b44" d="M32 28h22v7h-2v3h-4v3h-6v-2h-3v-3h-3v-3h-4z" />
        <path fill="#ae3660" d="M35 30h6v1h11v-1h4v2h-4v1h-9v-1h-6v-1h-2z" />
        <path fill="#ffac38" d="M45 32h3v1h1v3h-1v1h-3v-1h-1v-3h1z" />
        <path fill="#fff1ae" d="M45 33h2v2h-2z" />
        <g className={styles.head}>
          <g className={styles.ear}>
            <path fill="#20143a" d="M30 16V4h1V2h2v1h2v1h2v2h3v2h2v8z" />
            <path fill="#966bc6" d="M30 15V4h1V2h2v1h-1v3h-1v9z" />
            <path fill="#643059" d="M33 6h1v1h2v2h2v3h-3v2h-2z" />
            <path fill="#ec7771" d="M33 2h1v1h2v1h2v2h-1V5h-2V4h-2z" />
          </g>
          <path fill="#251531" d="M50 11V8h2V6h2V4h3V2h3v2h1v14H50z" />
          <path fill="#933c50" d="M54 12V9h2V7h2V5h1v9z" />
          <path fill="#ffc06c" d="M53 7V6h2V4h2V2h3v2h1v13h-1V8h-1V4h-1v1h-2v2z" />
          <path
            fill="#100c27"
            d="M27 18h1v-3h2v-2h4v-2h4V9h4V8h6v1h6v2h4v2h3v3h1v3h2v3h-2v2h2v1h-3v2h-3v2h-5v1H40v-1h-5v-1h-3v-2h-4v-1h2v-2h-4v-1h2v-2h-1z"
          />
          <path
            fill="#2f204e"
            d="M28 17h3v-3h4v-2h4v-2h12v1h-6v1h-6v3h-4v2h-3v3h-2v2h-2zm4 7h4v2h4v1h-5v-1h-3z"
          />
          <path
            fill="#7053ae"
            d="M30 13h1v3h-1v2h-2v2h-1v-4h2v-2h1zm-3 8h3v1h-3zm1 3h4v1h-4zm5 2h2v1h-2z"
          />
          <path
            fill="#763950"
            d="M44 9h8v1h3v1h3v2h2v2h-3v-2h-7v-2h-6zm14 12h4v4h-3v2h-4v1h-2v-2h3v-2h2z"
          />
          <path
            fill="#ffa965"
            d="M46 8h7v1h-7zm13 6h2v2h1v3h2v1h-3v-3h-2zm2 8h3v1h-2v2h-2v-1h1zm-3 4h2v1h-2zm-4 2h3v1h-3z"
          />
          <g className={styles.eyes}>
            <path fill="#ffb632" d="M36 17h6v5h-5v-1h-1zm15 0h6v4h-1v1h-5z" />
            <path fill="#fff1a2" d="M37 17h5v2h-5zm14 0h5v2h-5z" />
            <path fill="#241126" d="M39 17h2v4h-2zm14 0h2v4h-2z" />
          </g>
          <path fill="#f09694" d="M45 22h3v1h-1v1h-1v-1h-1z" />
          <path fill="#9c6e98" d="M25 21h8v1h-8zm4 2h6v1h-6zm29-2h9v1h-9zm0 2h6v1h-6z" />
        </g>
        {pets > 0 && (
          <g key={pets} className={styles.heart}>
            <path
              fill="#ff6098"
              d="M41 0v-5h1v-1h3v1h2v-1h3v1h1v5h-1v1h-1v1h-2v2h-2V2h-2V1h-1V0z"
            />
            <path fill="#ffe3eb" d="M42-4h2v2h-2z" />
          </g>
        )}
      </svg>
    </button>
  );
}
