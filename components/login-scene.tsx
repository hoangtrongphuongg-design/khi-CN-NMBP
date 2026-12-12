import type { CSSProperties } from "react";

// Tranh nhà máy xi măng (minh họa tự vẽ) nằm sau thẻ đăng nhập — lấy từ mẫu trang đăng nhập VICEM Hà Tiên.
const farPlant = {
  "--sc1": "#9cc0e6",
  "--sc2": "#8db5df",
  "--scln": "rgba(255,255,255,.35)",
  "--scsm": "rgba(255,255,255,.5)",
} as CSSProperties;

export function LoginScene() {
  return (
    <div className="lg-scene" aria-hidden="true">
      <svg className="lg-sky" viewBox="0 0 1200 400" preserveAspectRatio="xMidYMin meet" focusable="false">
        <circle cx="930" cy="96" r="34" fill="#fff6d8" opacity=".9" />
        <ellipse cx="250" cy="110" rx="62" ry="13" fill="#fff" opacity=".9" /><ellipse cx="292" cy="100" rx="40" ry="12" fill="#fff" opacity=".9" />
        <ellipse cx="640" cy="150" rx="74" ry="14" fill="#fff" opacity=".85" /><ellipse cx="1090" cy="170" rx="56" ry="11" fill="#fff" opacity=".8" />
      </svg>
      <svg className="lg-ground" viewBox="0 0 1200 340" preserveAspectRatio="xMidYMax slice" focusable="false">
        <defs>
          <g id="scPlant">
            <rect className="sc-m2" x="116" y="70" width="14" height="230" /><rect className="sc-m1" x="112" y="64" width="22" height="8" />
            <path className="sc-ln" d="M116 104h14M116 144h14M116 184h14M116 224h14" />
            <circle className="sc-sm" cx="123" cy="52" r="9" /><circle className="sc-sm" cx="137" cy="36" r="12" /><circle className="sc-sm" cx="157" cy="22" r="15" />
            <rect className="sc-m1" x="168" y="128" width="64" height="172" /><rect className="sc-m2" x="182" y="108" width="36" height="22" /><rect className="sc-m1" x="194" y="94" width="12" height="16" />
            <path className="sc-m2" d="M172 140h56l-28 36zM172 180h56l-28 36zM172 220h56l-28 36z" />
            <path className="sc-ln" d="M232 150h14M232 190h14M232 230h14M246 150v110" />
            <rect className="sc-m1" x="238" y="246" width="252" height="30" rx="15" transform="rotate(3.5 238 246)" />
            <rect className="sc-m2" x="292" y="240" width="7" height="42" /><rect className="sc-m2" x="362" y="245" width="7" height="42" /><rect className="sc-m2" x="432" y="250" width="7" height="42" />
            <rect className="sc-m2" x="286" y="276" width="20" height="24" /><rect className="sc-m2" x="356" y="280" width="20" height="20" /><rect className="sc-m2" x="426" y="284" width="20" height="16" />
            <rect className="sc-m1" x="494" y="254" width="80" height="46" /><path className="sc-ln" d="M504 264v28M518 264v28M532 264v28M546 264v28M560 264v28" /><rect className="sc-m2" x="560" y="228" width="10" height="28" />
            <path className="sc-m2" d="M572 270L612 184l7 4-40 86z" /><path className="sc-ln" d="M596 232v68M606 208v92" />
            <rect className="sc-m1" x="600" y="178" width="34" height="122" /><path className="sc-m1" d="M600 178a17 17 0 0 1 34 0z" />
            <rect className="sc-m1" x="640" y="178" width="34" height="122" /><path className="sc-m1" d="M640 178a17 17 0 0 1 34 0z" />
            <rect className="sc-m1" x="680" y="178" width="34" height="122" /><path className="sc-m1" d="M680 178a17 17 0 0 1 34 0z" />
            <path className="sc-ln" d="M600 214h34M640 214h34M680 214h34M600 250h34M640 250h34M680 250h34M596 164h126" />
            <path className="sc-m2" d="M252 276h96v24h-96zM252 276l20-14h56l20 14z" />
            <rect className="sc-win" x="262" y="284" width="8" height="8" /><rect className="sc-win" x="278" y="284" width="8" height="8" /><rect className="sc-win" x="294" y="284" width="8" height="8" />
            <rect className="sc-win" x="184" y="150" width="6" height="6" /><rect className="sc-win" x="184" y="190" width="6" height="6" /><rect className="sc-win" x="184" y="230" width="6" height="6" />
            <rect className="sc-win" x="610" y="226" width="5" height="9" /><rect className="sc-win" x="650" y="226" width="5" height="9" /><rect className="sc-win" x="690" y="226" width="5" height="9" />
            <path className="sc-m2" d="M20 280h54v20H20zM20 280l10-10h34l10 10z" /><rect className="sc-win" x="30" y="286" width="7" height="7" /><rect className="sc-win" x="46" y="286" width="7" height="7" />
            <path className="sc-m2" d="M722 262h30v38h-30z" />
          </g>
        </defs>
        <path d="M0 270L50 215 90 240 140 180 190 235 240 205 300 258 360 222 420 250 500 195 560 240 640 208 700 255 780 205 840 238 920 190 980 232 1040 210 1100 250 1160 215 1200 235V330H0Z" fill="#a9c9e8" />
        <path d="M0 300C140 262 260 292 400 280S640 256 780 284 1040 268 1200 290V330H0Z" fill="#7fb0df" />
        <use href="#scPlant" transform="translate(30,56) scale(.72)" style={farPlant} />
        <use href="#scPlant" transform="translate(650,56) scale(.72)" style={farPlant} />
        <use href="#scPlant" transform="translate(230,20)" />
        <rect x="0" y="318" width="1200" height="22" fill="#0a3a74" /><rect x="0" y="327" width="1200" height="3" fill="#7fb0df" opacity=".6" />
        <g fill="#2f8f6e"><circle cx="60" cy="306" r="15" /><circle cx="86" cy="311" r="10" /><circle cx="190" cy="309" r="11" /><circle cx="1010" cy="309" r="11" /><circle cx="1130" cy="306" r="15" /><circle cx="1158" cy="311" r="10" /></g>
        <rect x="1040" y="312" width="38" height="12" fill="#fff" /><rect x="1078" y="306" width="16" height="18" fill="#0e4b93" /><circle cx="1050" cy="326" r="4" fill="#0a3a74" /><circle cx="1086" cy="326" r="4" fill="#0a3a74" />
      </svg>
    </div>
  );
}
