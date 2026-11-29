const ORDER_TG_USERNAME = "cakeonce";

document.addEventListener("DOMContentLoaded", () => {
  // 1. Фильтрация вкладок в блоке «Меню»
  const filterButtons = document.querySelectorAll("[data-filter]");
  const menuCards = document.querySelectorAll("[data-category]");

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterButtons.forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");

      const selected = btn.dataset.filter;
      menuCards.forEach((card) => {
        const isVisible = selected === "all" || card.dataset.category === selected;
        card.style.display = isVisible ? "" : "none";
      });
    });
  });

  // 2. Кнопки «Выбрать» на карточках бенто-тортов
  const designField = document.getElementById("cakeDesign");
  const orderSection = document.getElementById("order");

  document.querySelectorAll("[data-select-cake]").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (designField) {
        designField.value = btn.dataset.selectCake;
      }
      if (orderSection) {
        orderSection.scrollIntoView({ behavior: "smooth" });
      }
    });
  });

  // 3. Отправка заявки на тортик в @cakeonce с готовым текстом
  const orderForm = document.getElementById("bentoOrderForm");
  const statusEl = document.getElementById("orderStatus");

  if (orderForm) {
    orderForm.addEventListener("submit", async (e) => {
      e.preventDefault();

      const date = document.getElementById("cakeDate")?.value || "Не указана";
      const weight = document.getElementById("cakeWeight")?.value || "По рекомендации";
      const flavor = document.getElementById("cakeFlavor")?.value.trim() || "На выбор";
      const pickup = document.getElementById("cakePickup")?.value || "Кофейня (Москательный пер., 1)";
      const design = document.getElementById("cakeDesign")?.value.trim() || "Без комментариев";

      const message = [
        "Привет, ONCE! Хочу заказать тортик:",
        `• Дата: ${date}`,
        `• Вкус: ${flavor}`,
        `• Вес: ${weight}`,
        `• Оформление: ${design}`,
        `• Откуда забрать: ${pickup}`
      ].join("\n");

      try {
         navigator.clipboard.writeText(message);
        if (statusEl) {
          statusEl.textContent = "Текст заказа скопирован! Открываем чат @cakeonce — просто нажмите «Отправить».";
          statusEl.style.color = "#2e6b27";
        }
      } catch (_) {}

      const tgUrl = `https://t.me/${ORDER_TG_USERNAME}?text=${encodeURIComponent(message)}`;
      window.open(tgUrl, "_blank", "noopener");
    });
  }

  // 4. Мобильное меню
  const burger = document.getElementById("burger");
  const nav = document.getElementById("nav");
  if (burger && nav) {
    burger.addEventListener("click", () => nav.classList.toggle("is-open"));
    nav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => nav.classList.remove("is-open"));
    });
  }
});
