/*
 * Необязательная настройка ссылки регистрации.
 * Для автономной страницы можно задать адрес через window.KEP_NEWS_CONFIG.
 * В Mirapolis надёжнее указать адрес прямо в href ссылки: редактор может отключать JS.
 */
(function () {
  "use strict";

  var registerLink = document.querySelector(".kep-news__register");
  if (!registerLink) return;

  var config = window.KEP_NEWS_CONFIG || {};
  var configuredUrl = config.registrationUrl || registerLink.getAttribute("data-registration-url");
  if (typeof configuredUrl === "string" && configuredUrl.trim()) {
    registerLink.setAttribute("href", configuredUrl.trim());
  }
})();
