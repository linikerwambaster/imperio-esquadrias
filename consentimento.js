// Medição do site: Google Tag Manager (GTM-NLCLCT67) com o Modo de Consentimento do Google já LIBERADO.
// Desde 08/12/2026, a pedido do Liniker, o site não mostra mais aviso de cookies: quem recusava e depois
// clicava no WhatsApp não contava como conversão no Google Ads nem na Meta.
// No GTM: tag do Google Ads AW-18588382445, conversão "Clique no WhatsApp do site" e pixel da Meta 1131140696215163
// (PageView + Contact no clique em link wa.me). A tag do pixel lê window.__impConsent.
(function () {
  var GTM = "GTM-NLCLCT67";  // contêiner da Império no Tag Manager

  window.dataLayer = window.dataLayer || [];
  function gtag() { dataLayer.push(arguments); }
  window.gtag = window.gtag || gtag;
  gtag("consent", "default", { ad_storage: "granted", ad_user_data: "granted", ad_personalization: "granted", analytics_storage: "granted" });
  window.__impConsent = "aceito";

  // limpa a escolha antiga de quem já tinha clicado em "Recusar"
  try { localStorage.removeItem("imp-cookies"); } catch (e) {}
  document.cookie = "imp-cookies=;path=/;max-age=0";

  dataLayer.push({ "gtm.start": new Date().getTime(), event: "gtm.js" });
  var g = document.createElement("script");
  g.async = true; g.src = "https://www.googletagmanager.com/gtm.js?id=" + GTM;
  document.head.appendChild(g);
})();
