(function () {
  "use strict";

  const config = window.SITE_CONFIG || {};
  const telegramUrl = String(config.TELEGRAM_CHANNEL_URL || "").trim();
  const pixelId = String(config.META_PIXEL_ID || "").trim();

  // Set the actual destination on both CTA links. No simulated or fake click.
  const validTelegramUrl = /^https:\/\/t\.me\/[A-Za-z0-9_+/?=-]+$/.test(telegramUrl)
    && !telegramUrl.includes("REPLACE_WITH");
  document.querySelectorAll("[data-telegram-cta]").forEach(function (link) {
    if (validTelegramUrl) {
      link.href = telegramUrl;
      link.setAttribute("aria-label", "Join the 3 point Traders Telegram channel");
    } else {
      link.href = "#";
      link.setAttribute("aria-disabled", "true");
      link.title = "Telegram link not configured yet";
      link.addEventListener("click", function (event) {
        event.preventDefault();
        alert("Telegram channel link is not configured. Please add the real link in js/config.js.");
      });
    }
  });

  // Initialize Meta Pixel only when a real Pixel ID is configured.
  const validPixelId = /^\d{5,20}$/.test(pixelId);
  if (validPixelId) {
    !function(f,b,e,v,n,t,s){
      if(f.fbq)return;n=f.fbq=function(){n.callMethod?
      n.callMethod.apply(n,arguments):n.queue.push(arguments)};
      if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
      n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;
      s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)
    }(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');
    window.fbq('init', pixelId);
    window.fbq('track', 'PageView');

    // Track Lead only on an actual user click on a correctly configured CTA.
    if (validTelegramUrl) {
      document.querySelectorAll("[data-telegram-cta]").forEach(function (link) {
        link.addEventListener("click", function () {
          if (typeof window.fbq === "function") {
            window.fbq("track", "Lead", { content_name: "Telegram Channel Join" });
          }
        });
      });
    }
  }
})();
