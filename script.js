const container = document.getElementById("medicines");
const searchInput = document.getElementById("search");

let medicinesData = [];

// 🔥 جلب البيانات من JSON
fetch("pharmacy_5000.json")
  .then(res => res.json())
  .then(data => {
    medicinesData = data.medicines;
    displayMedicines(medicinesData);
  });

// 🧠 توليد صورة تلقائي
function getMedicineImage(name) {
  return `https://source.unsplash.com/300x300/?medicine,${encodeURIComponent(name)}`;
}

// 📦 عرض الأدوية
function displayMedicines(data) {
  container.innerHTML = "";

  data.forEach(med => {
    const card = document.createElement("div");
    card.className = "card";

    card.innerHTML = `
      <img src="${getMedicineImage(med.name_en)}" 
           onerror="this.src='https://via.placeholder.com/150'">

      <h3>${med.name_ar}</h3>
      <p>${med.description}</p>
      <p><strong>الاستخدام:</strong> ${med.uses}</p>
      <p class="price">${med.price_egp} جنيه</p>
    `;

    container.appendChild(card);
  });
}

// 🔍 البحث
searchInput.addEventListener("input", () => {
  const value = searchInput.value.toLowerCase();

  const filtered = medicinesData.filter(med =>
    med.name_ar.includes(value) ||
    med.name_en.toLowerCase().includes(value)
  );

  displayMedicines(filtered);
});