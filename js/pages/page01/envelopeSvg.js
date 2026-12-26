import { PAGE01_DATA } from '../../data/config.js';
import { renderIcon } from '../../icons/index.js';

export function buildEnvelopeMarkup() {
  return `
    <div class="envelope-halo"></div>
    <div class="envelope-body">
      <div class="envelope-peek">
        <p class="font-romantic" style="margin:0;font-size:1.15rem;color:#FFD700;">${PAGE01_DATA.peekGreeting}</p>
        <p style="margin:0.3rem 0 0;font-size:0.75rem;color:rgba(244,194,194,0.92);">${PAGE01_DATA.peekSubtitle}</p>
      </div>

      <svg viewBox="0 0 320 208" style="position:absolute;inset:0;width:100%;height:100%;pointer-events:none;" preserveAspectRatio="none">
        <defs>
          <linearGradient id="envFoldLeft" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#1e273d" />
            <stop offset="100%" stop-color="#121826" />
          </linearGradient>
          <linearGradient id="envFoldBottom" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#192136" />
            <stop offset="100%" stop-color="#0f1422" />
          </linearGradient>
        </defs>
        <polygon points="0,0 160,114 0,208" fill="url(#envFoldLeft)" opacity="0.92" />
        <polygon points="320,0 160,114 320,208" fill="url(#envFoldLeft)" opacity="0.88" />
        <polygon points="0,208 160,96 320,208" fill="url(#envFoldBottom)" />
        <line x1="0" y1="208" x2="160" y2="96" stroke="rgba(244,194,194,0.35)" stroke-width="1" />
        <line x1="320" y1="208" x2="160" y2="96" stroke="rgba(244,194,194,0.35)" stroke-width="1" />
      </svg>

      <div class="envelope-flap">
        <svg viewBox="0 0 320 116" style="width:100%;height:100%;" preserveAspectRatio="none">
          <defs>
            <linearGradient id="topFlap" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#26314c" />
              <stop offset="100%" stop-color="#171f33" />
            </linearGradient>
          </defs>
          <polygon points="0,0 320,0 160,112" fill="url(#topFlap)" stroke="rgba(255,215,0,0.38)" stroke-width="1.2" />
        </svg>
      </div>

      <div class="wax-seal">
        ${renderIcon('heart', 'icon icon-lg', '#FFE6EA')}
      </div>

      <span class="envelope-calligraphy">${PAGE01_DATA.envelopeCalligraphy}</span>
    </div>
  `;
}
