/* ============================================================
   ARCADIA GAME STORE - Artwork SVG per genre
   Ilustrasi dibuat manual (bukan aset eksternal / berhak cipta).
   Tiap scene full-bleed di atas gradient kartu (g1/g2).
   ============================================================ */

const GAME_ART = {
  /* RPG cyberpunk - kota neon + bulan */
  cyber: `
    <svg class="art" viewBox="0 0 320 200" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
      <circle cx="244" cy="54" r="30" fill="rgba(255,255,255,.92)"/>
      <circle cx="232" cy="48" r="30" fill="rgba(0,0,0,.10)"/>
      <g fill="rgba(7,11,20,.5)">
        <rect x="14" y="118" width="32" height="82"/><rect x="52" y="86" width="28" height="114"/>
        <rect x="86" y="138" width="24" height="62"/><rect x="146" y="68" width="34" height="132"/>
        <rect x="186" y="108" width="26" height="92"/><rect x="220" y="92" width="32" height="108"/>
        <rect x="262" y="128" width="30" height="72"/><rect x="116" y="104" width="26" height="96"/>
      </g>
      <g fill="rgba(0,229,255,.85)">
        <rect x="156" y="80" width="5" height="5"/><rect x="166" y="80" width="5" height="5"/>
        <rect x="156" y="94" width="5" height="5"/><rect x="166" y="94" width="5" height="5"/>
        <rect x="58" y="98" width="4" height="4"/><rect x="68" y="98" width="4" height="4"/>
        <rect x="58" y="112" width="4" height="4"/><rect x="228" y="104" width="4" height="4"/>
        <rect x="238" y="104" width="4" height="4"/><rect x="228" y="118" width="4" height="4"/>
      </g>
      <g fill="rgba(255,43,214,.8)">
        <rect x="122" y="118" width="4" height="4"/><rect x="132" y="118" width="4" height="4"/>
        <rect x="194" y="124" width="4" height="4"/><rect x="270" y="142" width="4" height="4"/>
      </g>
    </svg>`,

  /* FPS taktis - crosshair + scope */
  fps: `
    <svg class="art" viewBox="0 0 320 200" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
      <g stroke="rgba(255,255,255,.55)" stroke-width="2" fill="none">
        <circle cx="160" cy="100" r="64"/><circle cx="160" cy="100" r="44"/>
      </g>
      <g stroke="rgba(255,255,255,.92)" stroke-width="3" stroke-linecap="round">
        <line x1="160" y1="26" x2="160" y2="62"/><line x1="160" y1="138" x2="160" y2="174"/>
        <line x1="86" y1="100" x2="122" y2="100"/><line x1="198" y1="100" x2="234" y2="100"/>
      </g>
      <circle cx="160" cy="100" r="6" fill="#ff4d6d"/>
      <g fill="rgba(255,255,255,.3)">
        <path d="M40 40 l16 0 0 4 -12 0 0 12 -4 0 z"/>
        <path d="M280 160 l-16 0 0 -4 12 0 0 -12 4 0 z"/>
      </g>
      <g fill="rgba(255,209,102,.85)">
        <rect x="44" y="150" width="14" height="5" rx="2"/><rect x="62" y="150" width="14" height="5" rx="2"/>
        <rect x="80" y="150" width="14" height="5" rx="2"/>
      </g>
    </svg>`,

  /* Strategi - benteng + bendera */
  strategy: `
    <svg class="art" viewBox="0 0 320 200" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
      <circle cx="262" cy="50" r="26" fill="rgba(255,255,255,.85)"/>
      <g fill="rgba(7,11,20,.5)">
        <rect x="78" y="96" width="164" height="104"/>
        <rect x="60" y="120" width="34" height="80"/><rect x="226" y="120" width="34" height="80"/>
        <path d="M60 120 h34 v-14 h-6 v8 h-6 v-8 h-6 v8 h-6 v-8 h-4 z"/>
        <path d="M226 120 h34 v-14 h-6 v8 h-6 v-8 h-6 v8 h-6 v-8 h-4 z"/>
        <path d="M78 96 h164 v-14 h-8 v8 h-8 v-8 h-8 v8 h-8 v-8 h-8 v8 h-8 v-8 h-8 v8 h-8 v-8 h-8 v8 h-8 v-8 h-8 v8 h-8 v-8 h-8 v8 h-8 v-8 h-6 z"/>
      </g>
      <rect x="74" y="150" width="22" height="50" fill="rgba(0,0,0,.35)"/>
      <g stroke="rgba(255,209,102,.95)" stroke-width="2"><line x1="160" y1="40" x2="160" y2="82"/></g>
      <path d="M160 42 l26 8 -26 8 z" fill="#ffd166"/>
    </svg>`,

  /* Adventure indie - gunung + matahari + burung */
  adventure: `
    <svg class="art" viewBox="0 0 320 200" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
      <circle cx="226" cy="66" r="32" fill="rgba(255,255,255,.9)"/>
      <path d="M0 200 L70 96 L128 156 L150 130 L210 200 Z" fill="rgba(7,11,20,.42)"/>
      <path d="M150 200 L226 84 L320 200 Z" fill="rgba(7,11,20,.55)"/>
      <path d="M226 84 l-14 22 28 0 z" fill="rgba(255,255,255,.7)"/>
      <g stroke="rgba(255,255,255,.85)" stroke-width="2.4" fill="none" stroke-linecap="round">
        <path d="M60 54 q8 -8 16 0 q8 -8 16 0"/>
        <path d="M96 38 q6 -6 12 0 q6 -6 12 0"/>
      </g>
    </svg>`,

  /* Action - katana + bulan + sakura */
  katana: `
    <svg class="art" viewBox="0 0 320 200" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
      <circle cx="232" cy="64" r="38" fill="rgba(255,255,255,.16)"/>
      <circle cx="232" cy="64" r="30" fill="rgba(255,255,255,.9)"/>
      <g transform="rotate(-32 160 100)">
        <rect x="60" y="96" width="150" height="8" rx="4" fill="rgba(255,255,255,.95)"/>
        <rect x="208" y="94" width="10" height="12" rx="2" fill="rgba(255,209,102,.95)"/>
        <rect x="218" y="92" width="34" height="16" rx="4" fill="rgba(7,11,20,.6)"/>
      </g>
      <g fill="rgba(255,43,214,.7)">
        <circle cx="70" cy="40" r="4"/><circle cx="100" cy="60" r="3"/>
        <circle cx="50" cy="70" r="3"/><circle cx="120" cy="36" r="3"/>
      </g>
    </svg>`,

  /* Racing - mobil balap + speed line + bendera kotak */
  racing: `
    <svg class="art" viewBox="0 0 320 200" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
      <g fill="rgba(255,255,255,.85)">
        <rect x="10" y="64" width="60" height="6" rx="3"/><rect x="6" y="92" width="44" height="6" rx="3"/>
        <rect x="14" y="120" width="54" height="6" rx="3"/>
      </g>
      <path d="M96 132 q10 -34 44 -34 l52 0 q26 0 40 22 l30 12 q8 4 8 12 l0 8 -222 0 z" fill="rgba(7,11,20,.6)"/>
      <path d="M132 102 l46 0 18 24 -78 0 z" fill="rgba(0,229,255,.65)"/>
      <circle cx="132" cy="158" r="18" fill="rgba(7,11,20,.85)"/><circle cx="132" cy="158" r="7" fill="rgba(255,255,255,.85)"/>
      <circle cx="232" cy="158" r="18" fill="rgba(7,11,20,.85)"/><circle cx="232" cy="158" r="7" fill="rgba(255,255,255,.85)"/>
      <g fill="rgba(255,255,255,.9)">
        <rect x="262" y="40" width="10" height="10"/><rect x="282" y="40" width="10" height="10"/>
        <rect x="272" y="50" width="10" height="10"/><rect x="262" y="60" width="10" height="10"/>
        <rect x="282" y="60" width="10" height="10"/>
      </g>
    </svg>`,

  /* Survival horror - laut dalam + mata + tentakel */
  horror: `
    <svg class="art" viewBox="0 0 320 200" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
      <rect x="0" y="0" width="320" height="200" fill="rgba(7,11,20,.45)"/>
      <g fill="none" stroke="rgba(7,11,20,.6)" stroke-width="14" stroke-linecap="round">
        <path d="M70 210 q10 -50 -10 -80 q-18 -26 6 -50"/>
        <path d="M250 210 q-8 -46 12 -78 q16 -26 -6 -48"/>
        <path d="M160 210 q0 -60 0 -90"/>
      </g>
      <circle cx="132" cy="92" r="13" fill="rgba(255,255,255,.95)"/><circle cx="135" cy="93" r="5" fill="#070b14"/>
      <circle cx="188" cy="100" r="13" fill="rgba(255,255,255,.95)"/><circle cx="185" cy="101" r="5" fill="#070b14"/>
      <g fill="rgba(255,255,255,.55)">
        <circle cx="60" cy="50" r="3"/><circle cx="248" cy="44" r="4"/><circle cx="90" cy="150" r="3"/>
        <circle cx="220" cy="156" r="3"/><circle cx="160" cy="40" r="2.5"/>
      </g>
    </svg>`,

  /* Fighting - kepalan + ledakan impact */
  fighting: `
    <svg class="art" viewBox="0 0 320 200" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
      <path d="M160 100 l16 -40 10 30 38 -20 -22 34 42 8 -38 16 24 36 -38 -18 -8 44 -18 -40 -34 26 12 -40 -42 6 32 -24z" fill="rgba(255,209,102,.85)"/>
      <g fill="rgba(7,11,20,.7)">
        <path d="M120 96 q0 -18 18 -18 l30 0 q14 0 14 14 l0 6 q12 -2 12 10 q0 10 -12 10 q10 0 10 10 q0 10 -12 10 l-44 0 q-16 0 -16 -16 z"/>
      </g>
      <rect x="112" y="120" width="22" height="16" rx="4" fill="rgba(255,255,255,.5)"/>
    </svg>`,

  /* Simulasi bisnis - semangkok bakso + uap + koin */
  business: `
    <svg class="art" viewBox="0 0 320 200" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
      <g stroke="rgba(255,255,255,.6)" stroke-width="3" fill="none" stroke-linecap="round">
        <path d="M134 54 q-10 -10 0 -20 q10 -10 0 -20"/>
        <path d="M160 50 q-10 -10 0 -20 q10 -10 0 -20"/>
        <path d="M186 54 q-10 -10 0 -20 q10 -10 0 -20"/>
      </g>
      <path d="M96 92 l128 0 q-8 64 -64 64 q-56 0 -64 -64 z" fill="rgba(255,255,255,.92)"/>
      <path d="M96 92 l128 0 0 -2 q0 -6 -8 -6 l-112 0 q-8 0 -8 6 z" fill="rgba(7,11,20,.5)"/>
      <g fill="rgba(7,11,20,.45)"><circle cx="134" cy="118" r="11"/><circle cx="170" cy="124" r="11"/><circle cx="150" cy="138" r="9"/></g>
      <g fill="rgba(255,209,102,.95)" stroke="rgba(7,11,20,.4)" stroke-width="2">
        <circle cx="246" cy="150" r="16"/><circle cx="262" cy="138" r="13"/>
      </g>
    </svg>`,

  /* Arcade runner - motor + jalan */
  runner: `
    <svg class="art" viewBox="0 0 320 200" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
      <g fill="rgba(255,255,255,.7)">
        <rect x="16" y="150" width="34" height="7" rx="3"/><rect x="64" y="150" width="34" height="7" rx="3"/>
        <rect x="112" y="150" width="34" height="7" rx="3"/>
      </g>
      <circle cx="120" cy="140" r="26" fill="none" stroke="rgba(7,11,20,.8)" stroke-width="7"/>
      <circle cx="218" cy="140" r="26" fill="none" stroke="rgba(7,11,20,.8)" stroke-width="7"/>
      <path d="M120 140 l24 -34 34 0 14 14 26 14" fill="none" stroke="rgba(255,255,255,.95)" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M144 106 l30 0 q14 0 18 12 l-30 0 z" fill="rgba(0,229,255,.7)"/>
      <circle cx="178" cy="86" r="14" fill="rgba(255,209,102,.9)"/>
      <path d="M166 86 a12 12 0 0 1 24 0 z" fill="rgba(7,11,20,.55)"/>
    </svg>`,

  /* MOBA - dua pedang silang + perisai */
  moba: `
    <svg class="art" viewBox="0 0 320 200" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
      <circle cx="160" cy="100" r="74" fill="none" stroke="rgba(255,255,255,.25)" stroke-width="2"/>
      <g stroke="rgba(255,255,255,.95)" stroke-width="9" stroke-linecap="round">
        <line x1="96" y1="52" x2="224" y2="150"/><line x1="224" y1="52" x2="96" y2="150"/>
      </g>
      <g stroke="rgba(255,209,102,.95)" stroke-width="5" stroke-linecap="round">
        <line x1="86" y1="58" x2="100" y2="44"/><line x1="234" y1="58" x2="220" y2="44"/>
      </g>
      <path d="M160 70 l34 14 0 22 q0 26 -34 38 q-34 -12 -34 -38 l0 -22 z" fill="rgba(7,11,20,.6)"/>
      <path d="M160 84 l16 7 0 12 q0 13 -16 20 q-16 -7 -16 -20 l0 -12 z" fill="rgba(0,229,255,.7)"/>
    </svg>`,

  /* Puzzle - candi + keping puzzle + permata */
  puzzle: `
    <svg class="art" viewBox="0 0 320 200" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
      <g fill="rgba(7,11,20,.5)">
        <path d="M110 200 l0 -30 100 0 0 30 z"/><path d="M122 170 l0 -26 76 0 0 26 z"/>
        <path d="M134 144 l0 -24 52 0 0 24 z"/><path d="M148 120 l12 -22 12 22 z"/>
      </g>
      <g fill="rgba(255,255,255,.85)">
        <path d="M40 96 l28 0 0 10 q8 -6 8 4 q0 10 -8 4 l0 10 -28 0 0 -10 q-8 6 -8 -4 q0 -10 8 -4 z"/>
      </g>
      <g fill="rgba(0,229,255,.7)">
        <path d="M250 92 l28 0 0 12 q8 -6 8 4 q0 10 -8 4 l0 12 -16 0 q6 -8 -4 -8 q-10 0 -4 8 l-4 0 z"/>
      </g>
      <path d="M160 44 l12 10 -12 10 -12 -10 z" fill="rgba(255,209,102,.95)"/>
    </svg>`,

  /* Voucher - tiket hadiah */
  voucher: `
    <svg class="art" viewBox="0 0 320 200" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
      <path d="M60 70 l200 0 q10 0 10 10 l0 14 q-10 0 -10 12 q0 12 10 12 l0 14 q0 10 -10 10 l-200 0 q-10 0 -10 -10 l0 -14 q10 0 10 -12 q0 -12 -10 -12 l0 -14 q0 -10 10 -10 z" fill="rgba(255,255,255,.92)"/>
      <line x1="190" y1="72" x2="190" y2="148" stroke="rgba(7,11,20,.35)" stroke-width="3" stroke-dasharray="6 7"/>
      <g fill="rgba(7,11,20,.6)"><circle cx="120" cy="110" r="16"/></g>
      <path d="M120 96 q-12 -14 -22 -4 q-6 8 6 12 m16 -8 q12 -14 22 -4 q6 8 -6 12" fill="none" stroke="rgba(255,209,102,.95)" stroke-width="4"/>
      <text x="230" y="120" font-family="Orbitron, sans-serif" font-size="30" font-weight="900" fill="rgba(7,11,20,.7)" text-anchor="middle">%</text>
    </svg>`,

  /* Pre-order - roket lepas landas */
  preorder: `
    <svg class="art" viewBox="0 0 320 200" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
      <g fill="rgba(255,255,255,.5)">
        <circle cx="60" cy="50" r="3"/><circle cx="250" cy="40" r="3"/><circle cx="90" cy="150" r="2.5"/>
        <circle cx="270" cy="150" r="3"/><circle cx="40" cy="110" r="2.5"/><circle cx="160" cy="36" r="2.5"/>
      </g>
      <g transform="rotate(35 160 100)">
        <path d="M160 40 q22 24 22 64 l-44 0 q0 -40 22 -64 z" fill="rgba(255,255,255,.95)"/>
        <circle cx="160" cy="88" r="9" fill="rgba(0,229,255,.85)"/>
        <path d="M138 104 l-16 18 16 -2 z" fill="rgba(255,43,214,.85)"/>
        <path d="M182 104 l16 18 -16 -2 z" fill="rgba(255,43,214,.85)"/>
        <path d="M148 116 l24 0 -6 24 -12 0 z" fill="rgba(255,209,102,.95)"/>
      </g>
    </svg>`
};

function gameArt(key) {
  return GAME_ART[key] || "";
}
