(function () {
  const isBackNavigation = () => {
    const navigation = performance.getEntriesByType("navigation")[0];
    return navigation?.type === "back_forward";
  };

  window.addEventListener("pageshow", function (event) {
    if (event.persisted || isBackNavigation()) {
      document.body.classList.add("no-animation");
      const splash = document.getElementById("splash");
      if (splash) splash.classList.add("hide");
    }
  });

  document.addEventListener("DOMContentLoaded", function () {
    initSplash();
    initLocation();
    initSearch();
    updateCartCount();
  });

  function initSplash() {
    const splash = document.getElementById("splash");
    if (!splash || document.body.classList.contains("no-animation")) return;

    window.setTimeout(function () {
      splash.classList.add("hide");
    }, 1200);
  }

  function initLocation() {
    const deliveryText = document.getElementById("delivery-text");
    if (!deliveryText) return;

    const city = localStorage.getItem("city");
    const pincode = localStorage.getItem("pincode");

    if (city && pincode) {
      deliveryText.innerText = `Delivery to ${city} ${pincode}`;
    }
  }

  function initSearch() {
    const form = document.getElementById("searchForm");
    const input = document.getElementById("searchInput");
    if (!form || !input) return;

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      const query = input.value.trim().toLowerCase();
      if (!query) {
        input.focus();
        return;
      }

      localStorage.setItem("searchQuery", query);
      window.location.href = "search.html";
    });
  }
})();

function goToCart() {
  window.location.href = "cart.html";
}

function goToLogin() {
  window.location.href = "signin.html";
}

function showPage(page) {
  window.location.href = "info.html?page=" + encodeURIComponent(page);
}

function openPopup() {
  const popup = document.getElementById("location-popup");
  if (popup) popup.classList.add("show");
}

function closePopup() {
  const popup = document.getElementById("location-popup");
  if (popup) popup.classList.remove("show");
}

function updateCartCount() {
  const countElement = document.getElementById("cart-count");
  if (!countElement) return;

  const cart = JSON.parse(localStorage.getItem("cart")) || [];
  if (cart.length > 0) {
    countElement.innerText = cart.length;
    countElement.style.display = "grid";
  } else {
    countElement.innerText = "";
    countElement.style.display = "none";
  }
}
