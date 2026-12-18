"use client";

import Image from "next/image";
import { useInView } from "framer-motion";
import { useRef } from "react";
import styles from "./FooterMascot.module.css";

function MascotImage() {
  return (
    <Image
      src="/images/acadoai-mascot.webp"
      alt=""
      width={459}
      height={780}
      sizes="(min-width: 1024px) 165px, 94px"
      className="block h-full w-full"
    />
  );
}

// The visor and eye positions use the original artwork's 459 × 780 coordinates.
function Face() {
  return (
    <svg viewBox="0 0 459 780" className="absolute inset-0 h-full w-full">
      <defs>
        <radialGradient id="mascot-visor" cx="68%" cy="8%" r="85%">
          <stop stopColor="#233e87" />
          <stop offset=".55" stopColor="#071637" />
          <stop offset="1" stopColor="#02081c" />
        </radialGradient>
        <linearGradient id="mascot-iris" x2="0" y2="1">
          <stop stopColor="#040c30" />
          <stop offset=".53" stopColor="#0a288c" />
          <stop offset=".8" stopColor="#076fff" />
          <stop offset="1" stopColor="#33f5ff" />
        </linearGradient>
        <clipPath id="mascot-eye">
          <ellipse rx="35" ry="38" />
        </clipPath>
      </defs>
      <path fill="url(#mascot-visor)" d="M114 217Q114 132 189 132Q235 128 281 132Q352 134 352 216Q352 295 289 297Q229 301 171 297Q112 293 114 217Z" />
      <g className={styles.expression}>
        {[165, 301].map((x, index) => (
          <g key={x} transform={`translate(${x} 227)`}>
            <path d={index ? "M-14 -65 Q1 -71 15 -59" : "M-14 -59 Q0 -71 14 -65"} fill="none" stroke="#55edff" strokeWidth="6" strokeLinecap="round" />
            <path d="M-29 6 Q0 -25 29 6" fill="none" stroke="#90f4ff" strokeWidth="10" strokeLinecap="round" />
            <g className={styles.lids}>
              <g clipPath="url(#mascot-eye)">
                <ellipse rx="35" ry="38" fill="#fafaff" />
                <g className={styles.pupil}>
                  <ellipse cy="5" rx="27" ry="31" fill="url(#mascot-iris)" />
                  <ellipse cy="3" rx="16" ry="20" fill="#010822" />
                  <circle cx="10" cy="-14" r="7" fill="white" />
                  <circle cx="-11" cy="15" r="3" fill="#9aefff" />
                </g>
              </g>
            </g>
          </g>
        ))}
        <path d="M211 260 Q231 269 252 260 C248 288 215 288 211 260" fill="#fff" />
      </g>
      <path className={styles.twinkle} fill="#93f5ff" d="M404 61Q407 91 434 94Q407 97 404 127Q401 97 374 94Q401 91 404 61" />
    </svg>
  );
}

export function FooterMascot() {
  const ref = useRef<HTMLDivElement>(null);
  const visible = useInView(ref, { amount: 0.35 });
  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={`pointer-events-none absolute right-4 bottom-8 aspect-[459/780] h-40 select-none sm:right-6 lg:right-8 lg:h-[280px] ${visible ? styles.active : ""}`}
    >
      <div className={styles.robot}>
        <div className={styles.body}><MascotImage /></div>
        <div className={styles.head}>
          <MascotImage />
          <Face />
        </div>
      </div>
    </div>
  );
}
