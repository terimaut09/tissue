import React from 'react';

interface ProductSVGProps {
  type: 'box' | 'toilet-role' | 'kitchen-roll' | 'napkins';
  className?: string;
  glow?: boolean;
}

/**
 * ProductSVG Component
 * Renders highly polished, beautiful vector illustrations of tissue products.
 * Includes realistic textures, shadows, soft gradients, and modern branding.
 * 
 * --- CUSTOMIZATION INSTRUCTIONS ---
 * If you want to use your OWN product images instead of these SVG illustrations:
 * 1. Inside this component, or in the parent component, replace the `<svg>` blocks 
 *    with an `<img>` tag:
 *    Example:
 *    <img 
 *      src="/assets/my-facial-tissue-box.png" 
 *      alt="Facial Tissue" 
 *      className={`${className} object-contain`} 
 *    />
 * 2. Place your high-quality PNG product images (preferably with transparent backgrounds) 
 *    inside the `/public/` or `/src/assets/` directory.
 */
export const ProductSVG: React.FC<ProductSVGProps> = ({ type, className = '', glow = false }) => {
  return (
    <div id={`product-svg-container-${type}`} className={`relative select-none ${className}`}>
      
      {/* Premium Ambient Backglow / Shadow */}
      {glow && (
        <div className="absolute inset-0 bg-sky-200/40 rounded-full blur-3xl scale-95 pointer-events-none transition-all duration-700" />
      )}

      {type === 'box' && (
        /* ----- FACIAL TISSUE BOX ----- */
        <svg
          viewBox="0 0 400 320"
          className="w-full h-full transition-transform duration-500 ease-out hover:scale-105"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Shadow */}
          <ellipse cx="200" cy="275" rx="140" ry="25" fill="black" fillOpacity="0.06" filter="blur(8px)" />
          <ellipse cx="200" cy="275" rx="90" ry="15" fill="black" fillOpacity="0.05" />

          {/* Tissue Paper sticking out (Top Layer) */}
          {/* Elegant draped papers */}
          <path
            d="M200 135 C170 120, 160 80, 165 45 C175 10, 215 5, 230 40 C240 65, 225 110, 203 133"
            fill="url(#tissueGradient1)"
            opacity="0.95"
            stroke="#e2e8f0"
            strokeWidth="0.5"
            filter="drop-shadow(0 4px 6px rgba(0,0,0,0.04))"
          />
          <path
            d="M203 133 C225 110, 245 90, 240 60 C235 30, 195 40, 185 70 C175 100, 185 125, 200 135"
            fill="url(#tissueGradient2)"
            opacity="0.9"
            stroke="#e2e8f0"
            strokeWidth="0.5"
          />

          {/* Box Cover top surface perspective */}
          <path
            d="M70 180 L200 135 L330 180 L200 225 Z"
            fill="url(#boxTopGradient)"
            stroke="#ffffff"
            strokeWidth="1.5"
          />

          {/* Box Front Face */}
          <path
            d="M70 180 L200 225 L200 265 L70 220 Z"
            fill="url(#boxLeftGradient)"
          />

          {/* Box Right Face */}
          <path
            d="M200 225 L330 180 L330 220 L200 265 Z"
            fill="url(#boxRightGradient)"
          />

          {/* Top Oval Dispenser Slot */}
          <ellipse cx="200" cy="180" rx="45" ry="15" fill="#f8fafc" stroke="#e2e8f0" strokeWidth="1" />
          <ellipse cx="200" cy="180" rx="38" ry="11" fill="url(#slotDepthGradient)" />

          {/* Brand/Design Elements inside Top Surface */}
          <path d="M120 162 C160 148, 240 148, 280 162" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" opacity="0.3" />
          <path d="M130 195 C170 205, 230 205, 270 195" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" opacity="0.25" />

          {/* Elegant Organic Leaf / Wave branding on the front side */}
          <path
            d="M95 200 C120 195, 140 215, 175 210 M110 208 C135 208, 150 222, 185 218"
            stroke="#e0f2fe"
            strokeWidth="2.5"
            strokeLinecap="round"
            opacity="0.6"
          />
          <circle cx="185" cy="210" r="3" fill="#38bdf8" opacity="0.8" />
          <circle cx="105" cy="215" r="2" fill="#38bdf8" opacity="0.6" />

          {/* "PURE" Text Brand on Right side of the box */}
          <text x="235" y="222" fill="#e0f2fe" fontFamily="var(--font-sans)" fontWeight="bold" fontSize="13" letterSpacing="2" opacity="0.75">AURA</text>
          <text x="235" y="235" fill="#ffffff" fontFamily="var(--font-sans)" fontWeight="normal" fontSize="9" letterSpacing="1" opacity="0.6">FACIAL LUXE</text>

          {/* DEFINITIONS FOR GRADIENTS */}
          <defs>
            <linearGradient id="tissueGradient1" x1="180" y1="10" x2="200" y2="135" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="50%" stopColor="#f8fafc" />
              <stop offset="100%" stopColor="#e2e8f0" />
            </linearGradient>
            <linearGradient id="tissueGradient2" x1="240" y1="40" x2="200" y2="135" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="60%" stopColor="#f1f5f9" />
              <stop offset="100%" stopColor="#cbd5e1" />
            </linearGradient>
            <linearGradient id="boxTopGradient" x1="70" y1="180" x2="330" y2="180" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#0284c7" />
              <stop offset="40%" stopColor="#38bdf8" />
              <stop offset="100%" stopColor="#0ea5e9" />
            </linearGradient>
            <linearGradient id="boxLeftGradient" x1="70" y1="200" x2="200" y2="245" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#0369a1" />
              <stop offset="100%" stopColor="#0284c7" />
            </linearGradient>
            <linearGradient id="boxRightGradient" x1="200" y1="245" x2="330" y2="200" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#0ea5e9" />
              <stop offset="100%" stopColor="#0284c7" />
            </linearGradient>
            <linearGradient id="slotDepthGradient" x1="200" y1="170" x2="200" y2="191" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#1e293b" />
              <stop offset="100%" stopColor="#475569" />
            </linearGradient>
          </defs>
        </svg>
      )}

      {type === 'toilet-role' && (
        /* ----- TOILET PAPER ROLL ----- */
        <svg
          viewBox="0 0 400 320"
          className="w-full h-full transition-transform duration-500 ease-out hover:scale-105"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Soft Shadow */}
          <ellipse cx="200" cy="270" rx="110" ry="24" fill="black" fillOpacity="0.06" filter="blur(8px)" />
          <ellipse cx="200" cy="270" rx="70" ry="14" fill="black" fillOpacity="0.04" />

          {/* Hanging strip behind */}
          <path
            d="M130 130 L130 262 C130 268, 142 274, 155 271 C165 269, 175 258, 175 258 L175 130 Z"
            fill="url(#paperWhiteGradient)"
            stroke="#e2e8f0"
            strokeWidth="1"
            opacity="0.9"
            filter="drop-shadow(-3px 4px 6px rgba(0,0,0,0.03))"
          />
          {/* Embossed perforation line on hanging strip */}
          <line x1="131" y1="230" x2="174" y2="230" stroke="#cbd5e1" strokeDasharray="3 3" strokeWidth="1" opacity="0.8" />
          <line x1="131" y1="180" x2="174" y2="180" stroke="#cbd5e1" strokeDasharray="3 3" strokeWidth="1" opacity="0.8" />

          {/* Roll Main Cylinder Body */}
          <rect x="130" y="90" width="140" height="150" rx="70" fill="url(#paperWhiteGradient)" stroke="#e2e8f0" strokeWidth="1" />
          <path d="M130 160 C130 198.66 270 198.66 270 160" fill="url(#paperHighlightGradient)" opacity="0.15" />
          
          {/* Subtle horizontal emboss lines on the toilet roll body */}
          <path d="M130 190 C165 198, 235 198, 270 190" stroke="#e2e8f0" strokeWidth="1.2" opacity="0.7" />
          <path d="M130 135 C165 143, 235 143, 270 135" stroke="#e2e8f0" strokeWidth="1.2" opacity="0.7" />

          {/* Top Ellipse representing the top roll surface */}
          <ellipse cx="200" cy="90" rx="70" ry="24" fill="url(#paperWhiteGradient)" stroke="#cbd5e1" strokeWidth="1" />

          {/* Concentric spiral lines to indicate layers of roll */}
          <ellipse cx="200" cy="90" rx="63" ry="21.5" stroke="#e2e8f0" strokeWidth="1" />
          <ellipse cx="200" cy="90" rx="55" ry="18.5" stroke="#e2e8f0" strokeWidth="1" />
          <ellipse cx="200" cy="90" rx="47" ry="15.5" stroke="#e2e8f0" strokeWidth="1" />
          <ellipse cx="200" cy="90" rx="38" ry="12.5" stroke="#e2e8f0" strokeWidth="1" />
          <ellipse cx="200" cy="90" rx="28" ry="9.5" stroke="#cbd5e1" strokeWidth="1" />

          {/* Brown Cardboard Tube center hole */}
          <ellipse cx="200" cy="90" rx="20" ry="7" fill="url(#cardboardDarkGradient)" stroke="#78350f" strokeWidth="0.5" />
          <path d="M180 90 C180 96, 220 96, 220 90 C220 84, 180 84, 180 90" fill="#3b2210" opacity="0.4" />
          <ellipse cx="200" cy="90" rx="17" ry="5.5" fill="#2d1502" />

          {/* Overlay Soft reflections for puffiness */}
          <path d="M260 95 C263 130, 263 210, 260 230" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" opacity="0.6" />
          <path d="M140 95 C137 130, 137 210, 140 230" stroke="#f1f5f9" strokeWidth="3" strokeLinecap="round" opacity="0.7" />

          {/* Accent Ribbon/Emblem in center (Removable brand band) */}
          <rect x="160" y="140" width="80" height="40" rx="4" fill="url(#bandGradient)" stroke="#fff" strokeWidth="1" filter="drop-shadow(0 2px 4px rgba(0,0,0,0.04))" />
          <text x="200" y="158" fill="#ffffff" fontFamily="var(--font-sans)" fontWeight="bold" fontSize="10" textAnchor="middle" letterSpacing="1">AURA</text>
          <text x="200" y="169" fill="#e0f2fe" fontFamily="var(--font-sans)" fontWeight="normal" fontSize="7" textAnchor="middle" letterSpacing="0.5">Cloud Soft</text>
          
          <defs>
            <linearGradient id="paperWhiteGradient" x1="130" y1="90" x2="270" y2="240" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="50%" stopColor="#fafaf9" />
              <stop offset="90%" stopColor="#f1f5f9" />
              <stop offset="100%" stopColor="#e2e8f0" />
            </linearGradient>
            <linearGradient id="paperHighlightGradient" x1="200" y1="90" x2="200" y2="240" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0" />
              <stop offset="100%" stopColor="#38bdf8" stopOpacity="1" />
            </linearGradient>
            <linearGradient id="cardboardDarkGradient" x1="180" y1="84" x2="220" y2="96" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#a16207" />
              <stop offset="60%" stopColor="#78350f" />
              <stop offset="100%" stopColor="#451a03" />
            </linearGradient>
            <linearGradient id="bandGradient" x1="160" y1="140" x2="240" y2="180" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#14b8a6" />
              <stop offset="100%" stopColor="#0ea5e9" />
            </linearGradient>
          </defs>
        </svg>
      )}

      {type === 'kitchen-roll' && (
        /* ----- KITCHEN TOWEL ROLL ----- */
        <svg
          viewBox="0 0 400 320"
          className="w-full h-full transition-transform duration-500 ease-out hover:scale-105"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Realistic Shadow */}
          <ellipse cx="200" cy="285" rx="105" ry="20" fill="black" fillOpacity="0.07" filter="blur(7px)" />
          <ellipse cx="200" cy="285" rx="65" ry="12" fill="black" fillOpacity="0.04" />

          {/* Rolled paper drape sticking out */}
          <path
            d="M140 70 L140 270 C140 275, 125 281, 110 278 C100 276, 92 268, 92 255 L92 120 Z"
            fill="url(#kitchenPaperGrid)"
            stroke="#e2e8f0"
            strokeWidth="0.75"
            opacity="0.95"
            filter="drop-shadow(-4px 4px 5px rgba(0,0,0,0.03))"
          />
          {/* Perforations */}
          <line x1="93" y1="210" x2="139" y2="210" stroke="#cbd5e1" strokeDasharray="3 3" strokeWidth="1" opacity="0.7" />
          <line x1="93" y1="140" x2="139" y2="140" stroke="#cbd5e1" strokeDasharray="3 3" strokeWidth="1" opacity="0.7" />

          {/* Kitchen Roll Core Cylinder */}
          <rect x="140" y="40" width="120" height="235" rx="60" fill="url(#kitchenPaperGradient)" stroke="#e2e8f0" strokeWidth="1" />
          <path d="M140 180 C140 230 260 230 260 180" fill="url(#towelTealShine)" opacity="0.1" />

          {/* Chevron Embossed Textures on core (represents abstract highly absorbent circles/diamonds) */}
          <g opacity="0.25" stroke="#94a3b8" strokeWidth="0.75" strokeLinecap="round">
            <path d="M160 100 Q170 95 180 100 M180 100 Q190 95 200 100 M200 100 Q210 95 220 100 M220 100 Q230 95 240 100" />
            <path d="M160 140 Q170 135 180 140 M180 140 Q190 135 200 140 M200 140 Q210 135 220 140 M220 140 Q230 135 240 140" />
            <path d="M160 180 Q170 175 180 180 M180 180 Q190 175 200 180 M200 180 Q210 175 220 180 M220 180 Q230 175 240 180" />
            <path d="M160 220 Q170 215 180 220 M180 220 Q190 215 200 220 M200 220 Q210 215 220 220 M220 220 Q230 215 240 220" />
          </g>

          {/* Embossed Water Droplets on main cylinder */}
          <g opacity="0.32" stroke="#0ea5e9" strokeWidth="0.5" fill="none">
            <path d="M150 115 C150 115, 155 110, 155 115 C155 120, 150 120, 150 115 Z" fill="#e0f2fe" />
            <path d="M230 165 C230 165, 235 160, 235 165 C235 170, 230 170, 230 165 Z" fill="#e0f2fe" />
            <path d="M190 205 C190 205, 195 200, 195 205 C195 210, 190 210, 190 205 Z" fill="#e0f2fe" />
          </g>

          {/* Circular top surface */}
          <ellipse cx="200" cy="40" rx="60" ry="18" fill="url(#kitchenPaperGradient)" stroke="#cbd5e1" strokeWidth="1" />
          <ellipse cx="200" cy="40" rx="52" ry="15" stroke="#e2e8f0" strokeWidth="1" />
          <ellipse cx="200" cy="40" rx="44" ry="12.5" stroke="#e2e8f0" strokeWidth="1" />
          <ellipse cx="200" cy="40" rx="35" ry="10" stroke="#cbd5e1" strokeWidth="0.75" />
          <ellipse cx="200" cy="40" rx="26" ry="7.5" stroke="#cbd5e1" strokeWidth="0.75" />

          {/* Core tube hole */}
          <ellipse cx="200" cy="40" rx="14" ry="4" fill="#a16207" stroke="#78350f" strokeWidth="0.5" />
          <ellipse cx="200" cy="40" rx="11" ry="3.2" fill="#2d1502" />

          {/* Premium Paper brand tag sleeve */}
          <rect x="155" y="110" width="90" height="50" rx="3" fill="url(#towelTagGradient)" stroke="#fff" strokeWidth="1.2" filter="drop-shadow(0 4px 6px rgba(0,0,0,0.04))" />
          <text x="200" y="130" fill="#0f172a" fontFamily="var(--font-sans)" fontWeight="bold" fontSize="10" textAnchor="middle" letterSpacing="1">AURA ULTRA</text>
          <text x="200" y="141" fill="#0284c7" fontFamily="var(--font-sans)" fontWeight="semibold" fontSize="7" textAnchor="middle" letterSpacing="0.5">3-PLY ABSORB</text>
          <circle cx="200" cy="148" r="1.5" fill="#14b8a6" />

          <defs>
            <linearGradient id="kitchenPaperGradient" x1="140" y1="40" x2="260" y2="275" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="40%" stopColor="#fdfdfd" />
              <stop offset="85%" stopColor="#f5f7fa" />
              <stop offset="100%" stopColor="#e2e8f0" />
            </linearGradient>
            <linearGradient id="kitchenPaperGrid" x1="90" y1="120" x2="140" y2="278" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="100%" stopColor="#f1f5f9" />
            </linearGradient>
            <linearGradient id="towelTealShine" x1="200" y1="40" x2="200" y2="275" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0" />
              <stop offset="100%" stopColor="#0ea5e9" stopOpacity="1" />
            </linearGradient>
            <linearGradient id="towelTagGradient" x1="155" y1="110" x2="245" y2="160" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#e0f2fe" />
              <stop offset="100%" stopColor="#ccfbf1" />
            </linearGradient>
          </defs>
        </svg>
      )}

      {type === 'napkins' && (
        /* ----- TABLE NAPKINS ----- */
        <svg
          viewBox="0 0 400 320"
          className="w-full h-full transition-transform duration-500 ease-out hover:scale-105"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Shadows */}
          <ellipse cx="200" cy="265" rx="130" ry="25" fill="black" fillOpacity="0.05" filter="blur(8px)" />
          <ellipse cx="180" cy="265" rx="90" ry="15" fill="black" fillOpacity="0.04" />

          {/* Underlay folded paper (Layer 3) */}
          <path
            d="M100 180 L230 110 L320 185 L190 255 Z"
            fill="url(#napkinPaperDark)"
            stroke="#e2e8f0"
            strokeWidth="0.75"
            filter="drop-shadow(0 2px 4px rgba(0,0,0,0.03))"
          />

          {/* Middle overlapping folded paper (Layer 2) */}
          <path
            d="M90 165 L210 100 L310 170 L180 240 Z"
            fill="url(#napkinPaperMid)"
            stroke="#e2e8f0"
            strokeWidth="0.75"
            filter="drop-shadow(0 3px 6px rgba(0,0,0,0.03))"
          />
          {/* Subtle floral/wavy embossed edge on layer 2 */}
          <path d="M92 165 C110 160, 130 155, 210 100" stroke="#cbd5e1" strokeWidth="1" strokeDasharray="2 2" opacity="0.6" />

          {/* Top Primary Napkin (Layer 1) */}
          <path
            d="M80 150 L200 80 L295 155 L165 225 Z"
            fill="url(#napkinPaperTop)"
            stroke="#e2e8f0"
            strokeWidth="1.2"
            filter="drop-shadow(0 5px 12px rgba(0,0,0,0.05))"
          />

          {/* Embossed Border lines inside Top Napkin */}
          <path
            d="M95 151 L195 93 L277 155 L167 215 Z"
            stroke="#cbd5e1"
            strokeWidth="1.5"
            strokeDasharray="4 2"
            opacity="0.6"
          />

          {/* Premium Logo seal embossed on the top napkin corner */}
          <g transform="translate(170, 140) scale(0.7)" opacity="0.35">
            <circle cx="20" cy="20" r="16" stroke="#475569" strokeWidth="1.5" strokeDasharray="3 3" />
            <circle cx="20" cy="20" r="12" stroke="#475569" strokeWidth="1" />
            <text x="20" y="24" fill="#475569" fontFamily="var(--font-sans)" fontWeight="bold" fontSize="11" textAnchor="middle" letterSpacing="1">A</text>
          </g>

          {/* Floating pure napkin sheet or folded leaf decor next to bundle */}
          <path
            d="M240 180 C265 140, 310 125, 335 150 C305 175, 280 185, 240 180 Z"
            fill="url(#napkinPaperTop)"
            stroke="#cbd5e1"
            strokeWidth="0.5"
            opacity="0.85"
            filter="drop-shadow(2px 5px 8px rgba(0,0,0,0.03))"
          />
          <path
            d="M245 175 C265 145, 298 135, 320 152"
            stroke="#e2e8f0"
            strokeWidth="1.2"
            strokeLinecap="round"
            opacity="0.65"
          />

          {/* Ambient lighting accent across the napkins */}
          <path d="M100 148 L165 110 L270 150" stroke="#ffffff" strokeWidth="4" opacity="0.5" strokeLinecap="round" />

          <defs>
            <linearGradient id="napkinPaperDark" x1="100" y1="110" x2="320" y2="255" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#f1f5f9" />
              <stop offset="100%" stopColor="#cbd5e1" />
            </linearGradient>
            <linearGradient id="napkinPaperMid" x1="90" y1="100" x2="310" y2="240" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="70%" stopColor="#f8fafc" />
              <stop offset="100%" stopColor="#e2e8f0" />
            </linearGradient>
            <linearGradient id="napkinPaperTop" x1="80" y1="80" x2="295" y2="225" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="40%" stopColor="#fffdfa" />
              <stop offset="90%" stopColor="#f8fafc" />
              <stop offset="100%" stopColor="#e2e8f0" />
            </linearGradient>
          </defs>
        </svg>
      )}

      {/* Decorative organic floral / soft wave indicator */}
      <span className="absolute bottom-1 right-2 text-[10px] font-mono text-slate-400 select-none opacity-40 hover:opacity-100 pointer-events-auto cursor-help" title="Replace this Vector SVG component with your genuine tissue Care products by modifying src/components/ProductSVG.tsx">
        [Editable SVG]
      </span>
    </div>
  );
};
