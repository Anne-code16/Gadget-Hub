const CART_STORAGE_KEY = "gadgethub_cart";

const paymentForm = document.getElementById("paymentForm");
const paymentCartItems = document.getElementById("paymentCartItems");
const paymentCartMeta = document.getElementById("paymentCartMeta");
const paymentTotal = document.getElementById("paymentTotal");
const paymentFeedback = document.getElementById("paymentFeedback");
const payCardInput = document.getElementById("payCard");
const payExpiryInput = document.getElementById("payExpiry");
const payCvvInput = document.getElementById("payCvv");

const cart = loadCart();

function parsePrice(priceText) {
  return Number(String(priceText).replace(/[$,]/g, ""));
}

function formatCurrency(value) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(value);
}

function loadCart() {
  const saved = localStorage.getItem(CART_STORAGE_KEY);
  if (!saved) return [];

  try {
    const parsed = JSON.parse(saved);
    if (!Array.isArray(parsed)) return [];

    return parsed
      .filter((item) => {
        if (!item || typeof item !== "object") return false;
        if (
          typeof item.name !== "string" ||
          typeof item.price !== "string" ||
          typeof item.color !== "string"
        )
          return false;
        const qty = Number(item.quantity);
        return Number.isFinite(qty) && qty >= 1;
      })
      .map((item) => ({
        ...item,
        quantity: Math.floor(Number(item.quantity)),
      }));
  } catch {
    return [];
  }
}

function cartTotals() {
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = cart.reduce(
    (sum, item) => sum + parsePrice(item.price) * item.quantity,
    0,
  );
  return { totalItems, subtotal };
}

function renderOrderSummary() {
  if (!cart.length) {
    paymentCartMeta.textContent = "0 item(s)";
    paymentCartItems.innerHTML =
      "<li>Your cart is empty. Go back home to add gadgets.</li>";
    paymentTotal.textContent = "$0.00";
    return;
  }

  paymentCartItems.innerHTML = cart
    .map(
      (item) => `
    <li>
      <strong>${item.name}</strong><br />
      <span>Color: ${item.color}</span><br />
      <span>Qty: ${item.quantity}</span><br />
      <span>${item.price}</span>
    </li>
  `,
    )
    .join("");

  const { totalItems, subtotal } = cartTotals();
  paymentCartMeta.textContent = `${totalItems} item(s)`;
  paymentTotal.textContent = formatCurrency(subtotal);
}

function formatCardNumber(value) {
  const digits = value.replace(/\D/g, "").slice(0, 16);
  return digits.replace(/(.{4})/g, "$1 ").trim();
}

function formatExpiry(value) {
  const digits = value.replace(/\D/g, "").slice(0, 4);
  if (digits.length < 3) return digits;
  return `${digits.slice(0, 2)}/${digits.slice(2)}`;
}

function setupInputs() {
  payCardInput.addEventListener("input", () => {
    payCardInput.value = formatCardNumber(payCardInput.value);
  });

  payExpiryInput.addEventListener("input", () => {
    payExpiryInput.value = formatExpiry(payExpiryInput.value);
  });

  payCvvInput.addEventListener("input", () => {
    payCvvInput.value = payCvvInput.value.replace(/\D/g, "").slice(0, 4);
  });
}

// function setupSubmit() {
//   paymentForm.addEventListener("submit", (event) => {
//     event.preventDefault();
//     paymentFeedback.className = "payment-feedback";

//     if (!cart.length) {
//       paymentFeedback.textContent = "Your cart is empty. Please return home and add products.";
//       paymentFeedback.classList.add("error");
//       return;
//     }

//     const form = new FormData(paymentForm);
//     const name = String(form.get("name") || "").trim();
//     const email = String(form.get("email") || "").trim();
//     const card = String(form.get("card") || "").replace(/\s/g, "");
//     const expiry = String(form.get("expiry") || "").trim();
//     const cvv = String(form.get("cvv") || "").trim();

//     const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
//     const cardOk = /^\d{16}$/.test(card);
//     const expiryOk = /^(0[1-9]|1[0-2])\/\d{2}$/.test(expiry);
//     const cvvOk = /^\d{3,4}$/.test(cvv);

//     if (!name || !emailOk || !cardOk || !expiryOk || !cvvOk) {
//       paymentFeedback.textContent = "Please enter valid payment details.";
//       paymentFeedback.classList.add("error");
//       return;
//     }

//     paymentFeedback.textContent = "Payment processed successfully.";
//     paymentFeedback.classList.add("success");
//     localStorage.removeItem(CART_STORAGE_KEY);
//     paymentForm.reset();
//     cart.length = 0;
//     renderOrderSummary();
//   });
// }
function setupSubmit() {
  paymentForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    paymentFeedback.className = "payment-feedback";

    if (!cart.length) {
      paymentFeedback.textContent =
        "Your cart is empty. Please return home and add products.";
      paymentFeedback.classList.add("error");
      return;
    }

    const form = new FormData(paymentForm);
    const payload = {
      name: String(form.get("name") || "").trim(),
      email: String(form.get("email") || "").trim(),
      card: String(form.get("card") || "").replace(/\s/g, ""),
      expiry: String(form.get("expiry") || "").trim(),
      cvv: String(form.get("cvv") || "").trim(),
      cart, // send cart items to backend
    };

    // Simple client-side validation
    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(payload.email);
    const cardOk = /^\d{16}$/.test(payload.card);
    const expiryOk = /^(0[1-9]|1[0-2])\/\d{2}$/.test(payload.expiry);
    const cvvOk = /^\d{3,4}$/.test(payload.cvv);

    if (!payload.name || !emailOk || !cardOk || !expiryOk || !cvvOk) {
      paymentFeedback.textContent = "Please enter valid payment details.";
      paymentFeedback.classList.add("error");
      return;
    }

    try {
      const response = await fetch("http://localhost:5000/api/payment", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      if (data.success) {
        paymentFeedback.textContent = `Payment successful! Order ID: ${data.orderId}`;
        paymentFeedback.classList.add("success");
        localStorage.removeItem(CART_STORAGE_KEY);
        cart.length = 0;
        paymentForm.reset();
        renderOrderSummary();
      } else {
        paymentFeedback.textContent = data.message || "Payment failed.";
        paymentFeedback.classList.add("error");
      }
    } catch (err) {
      paymentFeedback.textContent = "Server error. Please try again.";
      paymentFeedback.classList.add("error");
      console.error(err);
    }
  });
}

renderOrderSummary();
setupInputs();
setupSubmit();
