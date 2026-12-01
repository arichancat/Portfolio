import React from "react";

export function HandDrawnFlower({
  className = "h-8 w-8",
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M32 22C32 14 38 9 32 5C26 9 32 14 32 22Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M32 42C32 50 26 55 32 59C38 55 32 50 32 42Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M22 32C14 32 9 26 5 32C9 38 14 32 22 32Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M42 32C50 32 55 38 59 32C55 26 50 32 42 32Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M25 25C19 19 20 12 13 13C12 20 19 19 25 25Z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.75"
      />
      <path
        d="M39 39C45 45 44 52 51 51C52 44 45 45 39 39Z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.75"
      />
      <path
        d="M39 25C45 19 52 20 51 13C44 12 45 19 39 25Z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.75"
      />
      <path
        d="M25 39C19 45 12 44 13 51C20 52 19 45 25 39Z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.75"
      />
      <circle
        cx="32"
        cy="32"
        r="5"
        fill="currentColor"
        fillOpacity="0.22"
        stroke="currentColor"
        strokeWidth="1.6"
      />
    </svg>
  );
}

export function SparkleStar({
  className = "h-5 w-5",
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M12 2L14.2 9.2L21.5 11.5L14.2 13.8L12 21L9.8 13.8L2.5 11.5L9.8 9.2L12 2Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
        fill="currentColor"
        fillOpacity="0.18"
      />
    </svg>
  );
}

export function TinyHeartDoodle({
  className = "h-4 w-4",
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M12 20C12 20 4 14.4 4 8.8C4 6.2 6 4.2 8.4 4.2C10 4.2 11.3 5 12 6.3C12.7 5 14 4.2 15.6 4.2C18 4.2 20 6.2 20 8.8C20 14.4 12 20 12 20Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function HandDrawnArrow({
  className = "h-8 w-16",
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 80 32"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M4 22C22 10 46 8 68 15"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeDasharray="3 4"
      />
      <path
        d="M62 9L70 15.5L61 19.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function BotanicalIllustration({
  className = "w-full h-full",
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 320 320"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      {/* Soft organic backdrop blobs */}
      <path
        d="M162 28C226 26 284 74 288 142C292 212 238 278 164 286C90 294 34 236 32 162C30 88 98 30 162 28Z"
        fill="currentColor"
        fillOpacity="0.08"
      />
      <path
        d="M178 52C228 60 264 102 260 158C256 214 206 258 148 254C90 250 56 202 62 146C68 90 128 44 178 52Z"
        stroke="currentColor"
        strokeOpacity="0.22"
        strokeWidth="1.2"
        strokeDasharray="5 6"
      />

      {/* Central delicate botanical stem */}
      <path
        d="M160 260C156 210 158 160 166 96"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      {/* Side stems & leaves */}
      <path
        d="M159 208C136 196 122 178 114 158"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M114 158C96 154 88 140 94 128C108 128 118 140 114 158Z"
        fill="currentColor"
        fillOpacity="0.14"
        stroke="currentColor"
        strokeWidth="1.4"
      />
      <path
        d="M161 178C186 168 202 150 212 130"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M212 130C228 128 238 114 230 102C216 102 206 114 212 130Z"
        fill="currentColor"
        fillOpacity="0.14"
        stroke="currentColor"
        strokeWidth="1.4"
      />

      {/* Main blossom */}
      <g transform="translate(166 92)">
        <ellipse
          cx="0"
          cy="-22"
          rx="11"
          ry="18"
          fill="currentColor"
          fillOpacity="0.16"
          stroke="currentColor"
          strokeWidth="1.5"
        />
        <ellipse
          cx="21"
          cy="-7"
          rx="18"
          ry="11"
          transform="rotate(-18 21 -7)"
          fill="currentColor"
          fillOpacity="0.14"
          stroke="currentColor"
          strokeWidth="1.5"
        />
        <ellipse
          cx="14"
          cy="18"
          rx="11"
          ry="17"
          transform="rotate(-34 14 18)"
          fill="currentColor"
          fillOpacity="0.14"
          stroke="currentColor"
          strokeWidth="1.5"
        />
        <ellipse
          cx="-14"
          cy="18"
          rx="11"
          ry="17"
          transform="rotate(34 -14 18)"
          fill="currentColor"
          fillOpacity="0.14"
          stroke="currentColor"
          strokeWidth="1.5"
        />
        <ellipse
          cx="-21"
          cy="-7"
          rx="18"
          ry="11"
          transform="rotate(18 -21 -7)"
          fill="currentColor"
          fillOpacity="0.16"
          stroke="currentColor"
          strokeWidth="1.5"
        />
        <circle
          cx="0"
          cy="0"
          r="9"
          fill="currentColor"
          fillOpacity="0.3"
          stroke="currentColor"
          strokeWidth="1.5"
        />
      </g>

      {/* Small sparkles */}
      <path
        d="M92 84L94.5 91.5L102 94L94.5 96.5L92 104L89.5 96.5L82 94L89.5 91.5L92 84Z"
        stroke="currentColor"
        strokeWidth="1.3"
        fill="currentColor"
        fillOpacity="0.2"
      />
      <path
        d="M236 204L238 210L244 212L238 214L236 220L234 214L228 212L234 210L236 204Z"
        stroke="currentColor"
        strokeWidth="1.3"
        fill="currentColor"
        fillOpacity="0.2"
      />
      <circle cx="242" cy="76" r="2.5" fill="currentColor" fillOpacity="0.45" />
      <circle cx="82" cy="214" r="2.5" fill="currentColor" fillOpacity="0.45" />
    </svg>
  );
}
