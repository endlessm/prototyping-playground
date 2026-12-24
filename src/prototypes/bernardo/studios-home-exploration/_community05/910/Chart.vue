<template>
  <svg
    class="chart"
    viewBox="0 0 1000 330"
    preserveAspectRatio="none"
    fill="none"
    aria-hidden="true"
  >
    <defs>
      <pattern
        id="atlas-waves"
        width="116"
        height="75"
        patternUnits="userSpaceOnUse"
      >
        <path
          d="M5 14q6 5 12 0q6 5 12 0m42 31q6 5 12 0q6 5 12 0M51 64h15"
          stroke="#fbffef"
          stroke-width="1.7"
          stroke-linecap="round"
          opacity=".62"
        />
        <path
          d="M12 23h10m35 33h11"
          stroke="#399ea5"
          stroke-width="1.6"
          stroke-linecap="round"
          opacity=".48"
        />
      </pattern>
      <g id="boat">
        <path d="M-17 0h34l-7 7H-9Z" fill="#1b5660" />
        <path d="M-13-3L-1-26V-3Z" fill="ivory" />
        <path d="M2-21L16-3H2Z" fill="#dc623f" />
        <path
          d="M-11 10h11m4 0h8m-17 5h10"
          stroke="ivory"
          stroke-width="1.5"
          stroke-linecap="round"
        />
      </g>
      <g id="rock">
        <ellipse cy="2" rx="23" ry="10" stroke="#f3fff5" stroke-width="1.5" />
        <path d="M-18 0Q-10-14 6-8Q20-10 16 3Q3 13-18 0" fill="#f6de9f" />
        <path d="M-9-3Q-5-20 0-19Q9-15 7 0Q-6 4-9-3" fill="#579767" />
        <path d="M-5-2L5-5" stroke="#428858" stroke-width="2" />
      </g>
    </defs>
    <path
      fill="#b2ecdc"
      opacity=".42"
      d="M0 49Q165 11 197 64T426 90T688 63T1000 50V300Q933 248 846 279T595 255T308 290T0 258Z"
    />
    <path fill="url(#atlas-waves)" d="M0 0H1000V330H0Z" />
    <g
      stroke="#367f80"
      stroke-width="2.4"
      stroke-linecap="round"
      stroke-dasharray="2 8"
    >
      <path
        d="M-12 118Q74 113 119 209C220 288 176 72 301 89S364 250 508 218S554 82 709 92S750 252 880 210Q982 186 1018 52"
      />
    </g>
    <use href="#boat" x="216" y="169" />
    <use href="#boat" x="824" y="118" />
    <use href="#rock" x="42" y="86" />
    <use href="#rock" x="392" y="252" />
    <use href="#rock" x="673" y="267" />
    <use href="#rock" x="597" y="50" />
    <use href="#rock" x="967" y="85" />
  </svg>
  <svg
    class="mini-chart"
    viewBox="0 0 340 366"
    preserveAspectRatio="none"
    fill="none"
    aria-hidden="true"
  >
    <rect width="100%" height="100%" fill="url(#atlas-waves)" />
    <path
      d="M-15 162Q31 178 70 70C143-6 165 139 170 180C171 276 99 310 70 285Q169 387 264 286Q320 178 267 76L345 29"
      stroke="#357776"
      stroke-width="2"
      stroke-linecap="round"
      stroke-dasharray="2 7"
    />
    <use href="#boat" x="75" y="208" />
    <use href="#rock" x="242" y="203" />
  </svg>
</template>
<style scoped>
svg {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
}
.mini-chart {
  display: none;
}
@container (max-width: 640px) {
  .chart {
    opacity: 0;
  }
  .mini-chart {
    display: block;
  }
}
</style>
