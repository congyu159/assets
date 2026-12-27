// Inline artwork in a 200 × 140 viewBox. All strokes inherit the gallery's ink.
window.artB = {
  bike: `
    <ellipse cx="100" cy="125" rx="77" ry="5" fill="#392a1f" opacity=".11" stroke="none"/>
    ${[48, 152]
      .map(
        (x) => `
      <g transform="translate(${x} 91)">
        <circle r="30" fill="#464645"/>
        <circle r="26.5" fill="#ffebc4" stroke-width="1.5"/>
        <circle r="23.5" fill="#fffcf4" stroke-width="1.6"/>
        <path d="M-23 0H23 M0-23V23 M-12-20L12 20 M12-20L-12 20 M20-12L-20 12 M20 12L-20-12"
          opacity=".48" stroke-width="1.3"/>
        <circle r="4.5" fill="#b3bec2" stroke-width="2"/>
      </g>
    `,
      )
      .join('')}
    <path d="M16 79C24 53 63 45 79 75M122 75Q140 43 176 66" stroke-width="5.8"/>
    <path d="M16 79C24 53 63 45 79 75M122 75Q140 43 176 66" stroke="#86b5f7" stroke-width="2"/>
    <path d="M72 53L67 38M128 54L119 25H108" stroke-width="6"/>
    <path d="M72 53L67 38M128 54L119 25H108" stroke="#fffaee" stroke-width="2"/>
    <path d="M59 36Q54 33 58 30Q62 28 79 32Q84 33 83 36L81 38 66 40Q61 40 59 36Z" fill="#bc7145"/>
    <rect x="100" y="21.5" width="14" height="7" rx="3" fill="#d9814b"/>
    <path d="M48 91L73 50H127L87 91H48M70 44L87 91M125 44L136 77Q141 87 152 91" stroke-width="8"/>
    <path d="M48 91L73 50H127L87 91H48M70 44L87 91M125 44L136 77Q141 87 152 91" stroke="#6c9ce8" stroke-width="3.5"/>
    <path d="M79 49H111M99 77L118 57M54 80L68 57" stroke="#d1e8ff" stroke-width="1.5"/>
    <path d="M46 86L86 82C100 82 100 100 87 100L46 96Q39 91 46 86Z" fill="#a1c7f8"/>
    <circle cx="87" cy="91" r="6" fill="#fff9e9" stroke-width="2"/>
    <path d="M87 91L94 102H100M89 102H95M47 91H48"/>
    <path d="M123 38H134M158 52L152 66" stroke-width="2"/>
    <path d="M131 34H166L162 53H136Z" fill="#efb568"/>
    <path d="M139 39L141 52M148 39V52M157 39L155 52M135 45H163" stroke-width="1.4" stroke="#9d5b33"/>
    <rect x="129" y="31" width="39" height="6" rx="3" fill="#ffd994"/>
  `,
  coffee: `
    <ellipse cx="101" cy="126" rx="59" ry="6" fill="#392a1f" opacity=".11" stroke="none"/>
    <path d="M56 115V122H68V115M131 115V122H143V115" fill="#454749"/>
    <rect x="48" y="23" width="104" height="96" rx="8" fill="#ce5541"/>
    <rect x="48" y="23" width="88" height="96" rx="8" fill="#fa744c"/>
    <rect x="63" y="16" width="71" height="9" rx="4.5" fill="#fff5dc"/>
    <path d="M56 98V50H126V98Z" fill="#803e33"/>
    <path d="M68 63H126V98H68Z" fill="#d1cabb"/>
    <path d="M74 63V98M80 63V98M114 63V98" stroke="#f8f0da" stroke-width="2"/>
    <rect x="44" y="20" width="111" height="39" rx="10" fill="#dd5b43"/>
    <rect x="44" y="20" width="94" height="39" rx="10" fill="#fb7753"/>
    <path d="M51 35V32Q51 26 58 26H76" stroke="#ffd5b3" stroke-width="3"/>
    <circle cx="91" cy="39.5" r="13" fill="#fff8dc"/>
    <path d="M84 38Q91 26 98 38M91 42L95 36" stroke-width="1.8"/>
    <circle cx="91" cy="42" r="2" fill="#292821" stroke="none"/>
    <circle cx="62" cy="41" r="7" fill="#41464b"/>
    <path d="M62 37V40" stroke="#fff5da" stroke-width="2"/>
    <circle cx="117" cy="40" r="5" fill="#ffdc78" stroke-width="2"/>
    <path d="M145 33V45" stroke="#963f38" stroke-width="3"/>
    <path d="M77 59H104V65L99 70H82L77 65Z" fill="#a3aaac"/>
    <path d="M87 70V74M95 70V74" stroke-width="4"/>
    <path d="M79 64H59" stroke-width="6"/>
    <path d="M79 64H59" stroke="#d2d8d7" stroke-width="2"/>
    <rect x="28" y="60" width="36" height="8" rx="4" fill="#424345"/>
    <path d="M34 63H52" stroke-width="1.6" stroke="#838184"/>
    <path d="M131 61V70L144 78V91" stroke-width="6"/>
    <path d="M131 61V70L144 78V91" stroke="#e2e9e7" stroke-width="2"/>
    <path d="M144 86V92" stroke-width="7"/>
    <rect x="44" y="97" width="94" height="22" rx="6" fill="#fb7753"/>
    <rect x="49" y="97" width="84" height="9" rx="3" fill="#b8c2bf"/>
    <path d="M57 101H74M80 101H110" stroke="#fff9eb" stroke-width="2"/>
    <path d="M104 81C121 77 118 92 106 91" fill="#fff7df"/>
    <path d="M75 79H106Q106 97 94 97H87Q76 96 75 79Z" fill="#fff9e9"/>
    <path d="M80 83H101" stroke="#d58e54" stroke-width="2"/>
  `,
  chair: `
    <ellipse cx="101" cy="125" rx="60" ry="6" fill="#392a1f" opacity=".11" stroke="none"/>
    <path d="M58 93L52 118Q52 121 57 120L69 95M106 97L110 123H116L117 98M136 90L145 113H150L147 88" fill="#c28151"/>
    <path d="M61 80L52 40C47 23 57 14 72 13L116 14Q140 14 146 30L154 74L145 96L79 96Z" fill="#728a59"/>
    <path d="M61 84L51 38Q47 15 66 14L113 15Q128 15 131 35L138 79L123 88Z" fill="#b0c986"/>
    <path d="M60 42Q55 21 70 21H108" stroke="#e0edb9" stroke-width="4"/>
    <path d="M72 69Q91 64 127 69" stroke-width="1.8" stroke="#879d63"/>
    <circle cx="79" cy="42" r="3" fill="#899f67" stroke-width="1.8"/>
    <circle cx="108" cy="43" r="3" fill="#899f67" stroke-width="1.8"/>
    <path d="M48 75Q39 65 49 58L63 53Q75 49 81 59L87 82Z" fill="#9db875"/>
    <path d="M48 84L140 74L154 85Q154 96 146 98L119 108L58 105Q49 105 48 97Z" fill="#78905d"/>
    <path d="M53 85L77 70Q81 67 91 68L135 70L137 91L116 101L53 98Z" fill="#b6cf88"/>
    <path d="M55 83L115 85L133 77" stroke-width="1.9" stroke="#7d955f"/>
    <path d="M45 93L40 72Q38 60 48 58Q61 55 64 71L67 87L107 89L110 107L59 105Q47 105 45 93Z" fill="#a5be7c"/>
    <path d="M101 91Q98 71 109 64L137 55Q154 51 157 66L155 84Q155 94 145 98L121 107Q105 112 102 102Z" fill="#8ea868"/>
    <path d="M101 91Q97 66 109 64Q122 61 125 74L125 95Q124 105 117 108H108Q101 107 101 91Z" fill="#b6ce8d"/>
    <path d="M131 65L144 61M47 72Q46 66 52 65M107 83Q106 72 112 71" stroke="#e0edb9" stroke-width="3"/>
    <path d="M52 95L98 97" stroke-width="1.8" stroke="#7c915d"/>
  `,
  gamepad: `
    <ellipse cx="100" cy="125" rx="68" ry="5" fill="#392a1f" opacity=".11" stroke="none"/>
    <g transform="translate(1.5 -4) scale(.985) rotate(-9 100 73)">
      <rect x="48" y="24" width="33" height="17" rx="6" fill="#414346"/>
      <rect x="119" y="24" width="33" height="17" rx="6" fill="#414346"/>
      <path d="M44 46Q49 31 63 31H137Q152 31 157 47L175 94C182 119 162 128 147 113L125 93H75L53 113C38 128 18 119 25 94Z" fill="#b8bdbb"/>
      <path d="M43 46Q49 31 63 31H137Q152 31 157 47L175 91C181 111 164 122 149 108L125 86H75L51 108C36 122 19 111 25 91Z" fill="#fffaf0"/>
      <path d="M35 85L48 50Q52 37 66 37H87" stroke="white" stroke-width="5"/>
      <path d="M32 96L38 83M166 96L161 83" stroke="#d2d5cc" stroke-width="3"/>
      <path d="M87 52H93M107 52H113" stroke-width="4"/>
      <path d="M57 45H67V54H76V64H67V73H57V64H48V54H57Z" fill="#494b4b"/>
      <path d="M61 50H63M53 59H55" stroke="#a6abae" stroke-width="2"/>
      <circle cx="137" cy="47" r="5.5" fill="#ffdc78" stroke-width="2.1"/>
      <circle cx="137" cy="70" r="5.5" fill="#79bb8f" stroke-width="2.1"/>
      <circle cx="125" cy="58.5" r="5.5" fill="#719de2" stroke-width="2.1"/>
      <circle cx="149" cy="58.5" r="5.5" fill="#fa7550" stroke-width="2.1"/>
      <circle cx="100" cy="65" r="3" fill="#75b2ff" stroke-width="1.8"/>
      ${[82, 118]
        .map(
          (x) => `
        <circle cx="${x}" cy="84" r="13.5" fill="#d3d7d6"/>
        <circle cx="${x}" cy="82" r="10" fill="#414346" stroke-width="2"/>
        <path d="M${x - 6} 82Q${x - 5} 76 ${x + 1} 76" stroke="#7e8282" stroke-width="2"/>
      `,
        )
        .join('')}
    </g>
  `,
  box: `
    <ellipse cx="100" cy="123.5" rx="63" ry="7" fill="#392a1f" opacity=".11" stroke="none"/>
    <path d="M38 44L113 58L161 39V103L114 124L38 105Z" fill="#be7441"/>
    <path d="M38 44L115 58V124L38 105Z" fill="#edaf64"/>
    <path d="M39 57L115 73L160 54" stroke="#874b29" stroke-opacity=".34" stroke-width="5"/>
    <path d="M34 34L82 15L166 29L116 51Z" fill="#ffda94"/>
    <path d="M34 34L116 50L166 29V47L116 68L34 51Z" fill="#d68647"/>
    <path d="M34 34L116 50V68L34 51Z" fill="#f7b971"/>
    <path d="M38 39L109 53M44 68V99" stroke="#ffda94" stroke-width="3.4"/>
    <path d="M64 38L112 21L130 24L83 42V60L78 56L75 59L71 55L68 57L64 54Z" stroke-width="1.7" fill="#fff0bb"/>
    <path d="M126 74L146 65Q152 63 152 70Q152 75 147 77L129 85Q123 87 123 81Q123 76 126 74Z" fill="#654432"/>
    <path d="M62 72L94 79V100L62 93Z" fill="#fff6dc" stroke-width="2"/>
    <path d="M69 80L86 84M69 86L81 89" stroke-width="2"/>
    <path d="M133 104L148 97M137 96V88L134 93M137 88L140 90M145 93V85L142 90M145 85L148 87" stroke-width="2"/>
  `,
  speaker: `
    <ellipse cx="100" cy="124" rx="68" ry="6" fill="#392a1f" opacity=".11" stroke="none"/>
    <path d="M48 111L49 121H60L62 111M125 111L127 121H139L140 111" fill="#565456"/>
    <path d="M55 45V32Q55 17 71 17H130Q145 17 145 32V45H134V33Q134 27 128 27H72Q66 27 66 33V45Z" fill="#b47142"/>
    <path d="M61 32Q61 22 71 22H103" stroke="#f2c088" stroke-width="2.4"/>
    <rect x="77" y="33" width="12" height="10" rx="2" fill="#f9c875"/>
    <rect x="94" y="33" width="12" height="10" rx="2" fill="#f9c875"/>
    <rect x="112" y="34" width="8" height="8" rx="2" fill="#ea7147"/>
    <rect x="33" y="38" width="134" height="79" rx="15" fill="#393b3d"/>
    <rect x="33" y="38" width="120" height="79" rx="15" fill="#535455"/>
    <path d="M42 48Q45 43 51 43H77" stroke="#868783" stroke-width="2.6"/>
    <rect x="42" y="47" width="102" height="61" rx="10" fill="#ffdb91" stroke-width="2"/>
    <rect x="46" y="51" width="94" height="53" rx="7" fill="#fff0cb" stroke-width="1.8"/>
    <path d="M159 59V87" stroke="#616260" stroke-width="3"/>
    <path d="${Array.from({ length: 8 }, (_, i) => 'M' + (52 + (i % 2) * 3) + ' ' + (56 + i * 6) + 'h81').join(' ')}"
      stroke="#a47748" stroke-width="2.2" stroke-dasharray=".4 5.6"/>
    <rect x="78" y="67" width="30" height="20" rx="6" fill="#484a4b" stroke-width="2"/>
    <path d="M85 77H88L91 73L95 81L98 77H101" stroke="#ffdc78" stroke-width="2.4"/>
  `,
};
