/**
 * Convite de Casamento – Carol & Juliano
 * script.js
 *
 * Funcionalidades:
 *  1. Abre o Google Maps com o endereço do local ao clicar no botão
 *  2. Efeito de ripple (ondulação) no clique do botão
 *  3. Animação de confetes ao carregar a página (opcional / pode remover)
 */

document.addEventListener('DOMContentLoaded', () => {

  /* ─── 1. Botão de localização ─── */
  const locationBtn = document.getElementById('location-button');

  if (locationBtn) {
    locationBtn.addEventListener('click', (e) => {
      // Ripple effect
      createRipple(e, locationBtn);
    });
  }

  /* ─── 2. Ripple effect helper ─── */
  function createRipple(event, button) {
    const existingRipple = button.querySelector('.ripple');
    if (existingRipple) existingRipple.remove();

    const ripple = document.createElement('span');
    ripple.classList.add('ripple');

    const rect   = button.getBoundingClientRect();
    const size   = Math.max(rect.width, rect.height);
    const x      = event.clientX - rect.left - size / 2;
    const y      = event.clientY - rect.top  - size / 2;

    ripple.style.cssText = `
      position: absolute;
      width:  ${size}px;
      height: ${size}px;
      left:   ${x}px;
      top:    ${y}px;
      background: rgba(255, 255, 255, 0.25);
      border-radius: 50%;
      transform: scale(0);
      animation: rippleAnim 0.6s linear;
      pointer-events: none;
    `;

    button.appendChild(ripple);
    ripple.addEventListener('animationend', () => ripple.remove());
  }

  /* ─── 3. Injeta keyframe do ripple no <head> dinamicamente ─── */
  const style = document.createElement('style');
  style.textContent = `
    @keyframes rippleAnim {
      to { transform: scale(2.5); opacity: 0; }
    }
  `;
  document.head.appendChild(style);

});
