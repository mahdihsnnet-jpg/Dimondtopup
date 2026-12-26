const form = document.getElementById("orderForm");
const packageGrid = document.getElementById("packageGrid");
const summaryPackage = document.getElementById("summaryPackage");
const summaryPrice = document.getElementById("summaryPrice");
const modal = document.getElementById("successModal");

function selectedPackage() {
  return document.querySelector('input[name="package"]:checked');
}
function updatePackage() {
  const selected = selectedPackage();
  if (!selected) return;
  document.querySelectorAll(".package-card").forEach(card => card.classList.remove("selected"));
  selected.closest(".package-card").classList.add("selected");
  summaryPackage.textContent = `${selected.value} Diamonds`;
  summaryPrice.textContent = `৳ ${selected.dataset.price}`;
}
packageGrid.addEventListener("change", updatePackage);

form.addEventListener("submit", event => {
  event.preventDefault();
  const uid = document.getElementById("playerUid").value.trim();
  const playerName = document.getElementById("playerName").value.trim();
  if (!/^[0-9]{5,20}$/.test(uid)) {
    alert("সঠিক Player UID লিখুন (৫–২০টি সংখ্যা)।");
    return;
  }
  const pack = selectedPackage();
  const order = {
    id: "DT-" + Date.now().toString().slice(-8),
    uid,
    playerName,
    diamonds: pack.value,
    price: Number(pack.dataset.price),
    status: "Demo — ডেলিভারি হয়নি",
    createdAt: new Date().toLocaleString("bn-BD")
  };
  const orders = JSON.parse(localStorage.getItem("diamondTopupDemoOrders") || "[]");
  orders.unshift(order);
  localStorage.setItem("diamondTopupDemoOrders", JSON.stringify(orders));
  document.getElementById("orderNumber").textContent = order.id;
  modal.classList.remove("hidden");
  form.reset();
  updatePackage();
});
document.getElementById("closeModal").addEventListener("click", () => modal.classList.add("hidden"));
modal.addEventListener("click", e => { if (e.target === modal) modal.classList.add("hidden"); });
document.getElementById("year").textContent = new Date().getFullYear();
updatePackage();
