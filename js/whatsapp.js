/* ============================================================
   TERRA NUTRI — WHATSAPP.JS
   ============================================================ */

'use strict';

const WHATSAPP_NUMBER = '5519997828625';
const WHATSAPP_MESSAGE_DEFAULT = 'Olá! Gostaria de saber mais sobre os substratos agrícolas da Terra Nutri.';
const WHATSAPP_MESSAGE_SPECIALIST = 'Olá! Gostaria de falar com um especialista da Terra Nutri sobre substratos para minha cultura.';
const WHATSAPP_MESSAGE_CUSTOM = 'Olá! Gostaria de solicitar uma solução de substrato personalizada para minha produção.';

function buildWhatsAppURL(message) {
  const encoded = encodeURIComponent(message || WHATSAPP_MESSAGE_DEFAULT);
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encoded}`;
}

function initWhatsApp() {
  // Set URLs for all WhatsApp buttons
  document.querySelectorAll('[data-whatsapp]').forEach(el => {
    const type = el.dataset.whatsapp;
    let message = WHATSAPP_MESSAGE_DEFAULT;

    if (type === 'specialist') message = WHATSAPP_MESSAGE_SPECIALIST;
    if (type === 'custom') message = WHATSAPP_MESSAGE_CUSTOM;

    el.href = buildWhatsAppURL(message);
    el.setAttribute('target', '_blank');
    el.setAttribute('rel', 'noopener noreferrer');
  });

  // Floating button
  const floatBtn = document.getElementById('whatsapp-float-btn');
  if (floatBtn) {
    floatBtn.href = buildWhatsAppURL(WHATSAPP_MESSAGE_DEFAULT);
    floatBtn.setAttribute('target', '_blank');
    floatBtn.setAttribute('rel', 'noopener noreferrer');
  }

  // Track clicks (analytics placeholder)
  document.querySelectorAll('[data-whatsapp], #whatsapp-float-btn').forEach(el => {
    el.addEventListener('click', () => {
      // Analytics event placeholder
      if (typeof gtag !== 'undefined') {
        gtag('event', 'whatsapp_click', {
          event_category: 'CTA',
          event_label: el.dataset.whatsapp || 'float'
        });
      }
    });
  });
}

document.addEventListener('DOMContentLoaded', initWhatsApp);
