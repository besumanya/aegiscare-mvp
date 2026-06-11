// AegisCare MVP Interactivity & Logic

// --- MOCK DATABASE ---
const DOCTORS = [
  { id: 1, name: "Dr. Selamawit Alene", specialty: "Pediatrics", hospital: "Hayat Hospital", rating: "★ 4.9", avatar: "SA" },
  { id: 2, name: "Dr. Yoseph Kebede", specialty: "Cardiology", hospital: "Landmark General Hospital", rating: "★ 4.8", avatar: "YK" },
  { id: 3, name: "Dr. Tsion Tadesse", specialty: "Dermatology", hospital: "Hayat Hospital", rating: "★ 4.7", avatar: "TT" },
  { id: 4, name: "Dr. Abraham Bekele", specialty: "Cardiology", hospital: "Bethel Teaching Hospital", rating: "★ 4.6", avatar: "AB" },
  { id: 5, name: "Dr. Martha Hailu", specialty: "Pediatrics", hospital: "Bethel Teaching Hospital", rating: "★ 4.8", avatar: "MH" },
  { id: 6, name: "Dr. Elias Negash", specialty: "Dermatology", hospital: "Landmark General Hospital", rating: "★ 4.5", avatar: "EN" }
];

const PHARMACY_PRODUCTS = {
  essentials: [
    { id: "e1", name: "Paracetamol (Panadol) 500mg", desc: "For relief of mild pain and fever. 20 tablets.", price: 150, category: "essentials" },
    { id: "e2", name: "Amoxicillin 500mg Capsule", desc: "Broad-spectrum antibiotic. Prescription required.", price: 280, category: "essentials" },
    { id: "e3", name: "Ventolin HFA Inhaler", desc: "Albuterol inhaler for asthma relief.", price: 420, category: "essentials" }
  ],
  chronic: [
    { id: "c1", name: "Insulin Glargine 100 U/mL", desc: "Long-acting insulin pen for blood sugar control.", price: 1850, category: "chronic" },
    { id: "c2", name: "Metformin HCl 850mg", desc: "Oral glucose-lowering drug. 30 tablets.", price: 240, category: "chronic" },
    { id: "c3", name: "Atorvastatin 20mg (Lipitor)", desc: "Cholesterol reduction medication. 30 tablets.", price: 680, category: "chronic" }
  ],
  wellness: [
    { id: "w1", name: "Vitamin C 1000mg Rose Hips", desc: "Immunity support supplement. 60 capsules.", price: 450, category: "wellness" },
    { id: "w2", name: "Triple Strength Omega-3 Fish Oil", desc: "Supports cardiovascular and joint health.", price: 950, category: "wellness" },
    { id: "w3", name: "Active Men/Women Multivitamins", desc: "Complete daily vitamin profile. 90 tablets.", price: 1100, category: "wellness" }
  ]
};

// Global search suggestions index
const SEARCH_INDEX = [
  { type: "view", name: "Find Hospital & Book", target: "view-hospital", keywords: ["hospital", "clinic", "book", "appointment", "doctor"] },
  { type: "view", name: "Specialist Consultations", target: "view-specialist", keywords: ["doctor", "specialist", "consultation", "video", "chat"] },
  { type: "view", name: "Order Pharmacy & Delivery", target: "view-pharmacy", keywords: ["pharmacy", "medicine", "pill", "prescription", "drug"] },
  { type: "view", name: "Diagnostics & Home Labs", target: "view-labs", keywords: ["diagnostics", "lab", "test", "blood", "sampling"] },
  { type: "view", name: "Home & Elder Care Packages", target: "view-eldercare", keywords: ["elder", "parent", "home care", "nurse", "physio"] },
  { type: "hospital", name: "Landmark General Hospital", target: "booking", keywords: ["landmark", "hospital"] },
  { type: "hospital", name: "Hayat Hospital", target: "booking", keywords: ["hayat", "hospital"] },
  { type: "doctor", name: "Dr. Selamawit Alene (Pediatrics)", target: "booking", keywords: ["selamawit", "pediatrician", "kids", "child"] },
  { type: "doctor", name: "Dr. Yoseph Kebede (Cardiology)", target: "booking", keywords: ["yoseph", "heart", "cardiologist"] },
  { type: "product", name: "Insulin Glargine Pen", target: "view-pharmacy", keywords: ["insulin", "diabetes", "sugar"] }
];

// --- APP STATE ---
let activeViewId = "view-dashboard";
let pharmacyCart = [];
let selectedSpecialty = "All";
let selectedPharmacyCategory = "essentials";

// --- DOM ELEMENTS ---
const viewDashboard = document.getElementById("view-dashboard");
const viewHospital = document.getElementById("view-hospital");
const viewSpecialist = document.getElementById("view-specialist");
const viewPharmacy = document.getElementById("view-pharmacy");
const viewLabs = document.getElementById("view-labs");
const viewEldercare = document.getElementById("view-eldercare");

const allViews = [viewDashboard, viewHospital, viewSpecialist, viewPharmacy, viewLabs, viewEldercare];

// Nav items
const navItems = document.querySelectorAll(".bottom-nav .nav-item");

// --- INITIALIZATION ---
document.addEventListener("DOMContentLoaded", () => {
  // 1. Start dynamic time updates
  updateClock();
  setInterval(updateClock, 60000);

  // 2. Setup router navigation listeners
  setupRouter();

  // 3. Setup specialist view details
  renderDoctorsList();
  setupSpecialtyFilters();

  // 4. Setup pharmacy view details
  renderPharmacyProducts();
  setupPharmacyCategoryFilters();

  // 5. Setup modals, bookings, cart
  setupBookingSystem();
  setupCartSystem();
  setupPrescriptionUpload();

  // 6. Setup search suggestions
  setupGlobalSearch();

  // 7. Setup AI chat interactions
  setupAICopilot();
});

// --- CLOCK UTILITY ---
function updateClock() {
  const timeElem = document.getElementById("status-time");
  if (!timeElem) return;
  const now = new Date();
  let hours = now.getHours();
  let minutes = now.getMinutes();
  hours = hours < 10 ? '0' + hours : hours;
  minutes = minutes < 10 ? '0' + minutes : minutes;
  timeElem.textContent = `${hours}:${minutes}`;
}

// --- VIEW ROUTER ---
function setupRouter() {
  // Grid card clicks
  document.getElementById("card-hospital").addEventListener("click", () => switchView("view-hospital"));
  document.getElementById("card-specialist").addEventListener("click", () => switchView("view-specialist"));
  document.getElementById("card-pharmacy").addEventListener("click", () => switchView("view-pharmacy"));
  document.getElementById("card-labs").addEventListener("click", () => switchView("view-labs"));
  
  // Banner click
  document.getElementById("card-eldercare").addEventListener("click", () => switchView("view-eldercare"));

  // Bottom Nav items clicks
  navItems.forEach(item => {
    item.addEventListener("click", (e) => {
      const target = e.currentTarget.getAttribute("data-target");
      switchView(target);
    });
  });

  // Back buttons
  document.getElementById("btn-back-hospital").addEventListener("click", () => switchView("view-dashboard"));
  document.getElementById("btn-back-specialist").addEventListener("click", () => switchView("view-dashboard"));
  document.getElementById("btn-back-pharmacy").addEventListener("click", () => switchView("view-dashboard"));
  document.getElementById("btn-back-labs").addEventListener("click", () => switchView("view-dashboard"));
  document.getElementById("btn-back-eldercare").addEventListener("click", () => switchView("view-dashboard"));

  // Quick emergency dispatcher
  document.getElementById("btn-emergency").addEventListener("click", () => {
    openBookingModal("Emergency Ambulance Dispatch - Bole");
  });
}

function switchView(viewId) {
  if (!viewId) return;

  allViews.forEach(view => {
    if (view.id === viewId) {
      view.classList.add("active-view");
    } else {
      view.classList.remove("active-view");
    }
  });

  // Highlight bottom navigation appropriately
  navItems.forEach(item => {
    const target = item.getAttribute("data-target");
    if (target === viewId) {
      item.classList.add("active");
    } else {
      // If we are in detailed views, highlight their parent categories
      if (viewId === "view-eldercare" && target === "view-dashboard") {
        item.classList.add("active");
      } else {
        item.classList.remove("active");
      }
    }
  });

  activeViewId = viewId;
  
  // Close search suggestions
  document.getElementById("search-suggestions").classList.add("hidden");
  document.getElementById("global-search").value = "";
}

// --- SPECIALISTS RENDER & FILTER ---
function renderDoctorsList() {
  const container = document.getElementById("doctors-list-container");
  if (!container) return;

  container.innerHTML = "";

  const filtered = DOCTORS.filter(doc => {
    if (selectedSpecialty === "All") return true;
    return doc.specialty === selectedSpecialty;
  });

  if (filtered.length === 0) {
    container.innerHTML = `<p class="no-items">No doctors available for this category.</p>`;
    return;
  }

  filtered.forEach(doc => {
    const docCard = document.createElement("div");
    docCard.className = "doctor-card";
    docCard.innerHTML = `
      <div class="doctor-avatar-box">${doc.avatar}</div>
      <div class="doctor-info-box">
        <div class="doc-name-row">
          <h4 class="doc-name">${doc.name}</h4>
          <span class="doc-rating">${doc.rating}</span>
        </div>
        <p class="doc-spec">${doc.specialty}</p>
        <p class="doc-hosp">${doc.hospital}</p>
      </div>
      <button class="doc-book-btn" data-docname="${doc.name}">Book Consult</button>
    `;

    // Link booking button
    docCard.querySelector(".doc-book-btn").addEventListener("click", (e) => {
      e.stopPropagation();
      openBookingModal(`Consultation: ${doc.name} (${doc.specialty})`);
    });

    container.appendChild(docCard);
  });
}

function setupSpecialtyFilters() {
  const pills = document.querySelectorAll(".specialty-pill");
  pills.forEach(pill => {
    pill.addEventListener("click", (e) => {
      pills.forEach(p => p.classList.remove("active"));
      e.currentTarget.classList.add("active");
      selectedSpecialty = e.currentTarget.getAttribute("data-specialty");
      renderDoctorsList();
    });
  });
}

// --- PHARMACY RENDER, CATEGORIES, CART ---
function renderPharmacyProducts() {
  const container = document.getElementById("pharmacy-products-container");
  if (!container) return;

  container.innerHTML = "";
  const products = PHARMACY_PRODUCTS[selectedPharmacyCategory] || [];

  products.forEach(prod => {
    const prodCard = document.createElement("div");
    prodCard.className = "product-card";
    prodCard.innerHTML = `
      <div class="product-img-stub">💊</div>
      <div class="product-detail-box">
        <h4 class="prod-name">${prod.name}</h4>
        <p class="prod-desc">${prod.desc}</p>
        <div class="prod-action-row">
          <span class="prod-price">${prod.price} ETB</span>
          <button class="add-cart-btn" data-id="${prod.id}">Add to Cart</button>
        </div>
      </div>
    `;

    // Add to cart listener
    prodCard.querySelector(".add-cart-btn").addEventListener("click", (e) => {
      e.stopPropagation();
      addToCart(prod);
    });

    container.appendChild(prodCard);
  });
}

function setupPharmacyCategoryFilters() {
  const cards = document.querySelectorAll(".pharmacy-category-card");
  cards.forEach(card => {
    card.addEventListener("click", (e) => {
      cards.forEach(c => c.classList.remove("active"));
      e.currentTarget.classList.add("active");
      selectedPharmacyCategory = e.currentTarget.getAttribute("data-category");
      renderPharmacyProducts();
    });
  });
}

// Add Item to Cart
function addToCart(product) {
  const existing = pharmacyCart.find(item => item.id === product.id);
  if (existing) {
    existing.qty += 1;
  } else {
    pharmacyCart.push({ ...product, qty: 1 });
  }
  updateCartBadge();
  showQuickToast(`Added ${product.name} to cart`);
}

function updateCartBadge() {
  const count = pharmacyCart.reduce((sum, item) => sum + item.qty, 0);
  const badge = document.getElementById("cart-badge-count");
  if (badge) {
    badge.textContent = count;
  }
}

// --- CART SYSTEM MODAL & CALCS ---
function setupCartSystem() {
  const cartModal = document.getElementById("cart-modal");
  const openCartBtn = document.getElementById("btn-view-cart");
  const closeCartBtn = document.getElementById("btn-close-cart");
  const checkoutBtn = document.getElementById("btn-checkout-pharmacy");

  openCartBtn.addEventListener("click", () => {
    renderCartItems();
    cartModal.classList.remove("hidden");
  });

  closeCartBtn.addEventListener("click", () => {
    cartModal.classList.add("hidden");
  });

  checkoutBtn.addEventListener("click", () => {
    if (pharmacyCart.length === 0) {
      showQuickToast("Your pharmacy cart is empty!");
      return;
    }

    const address = document.getElementById("cart-address").value.trim();
    if (!address) {
      showQuickToast("Please fill in a delivery address in Bole!");
      return;
    }

    // Trigger purchase success
    cartModal.classList.add("hidden");
    const subtotal = calculateCartTotal();
    const finalTotal = subtotal; // delivery is free in Bole

    openSuccessScreen({
      service: "Pharmacy Delivery Order",
      provider: "Aegis Care Pharmacy",
      details: `${pharmacyCart.length} item(s) to ${address}`,
      price: `${finalTotal} ETB`
    });

    // Reset Cart
    pharmacyCart = [];
    updateCartBadge();
    document.getElementById("cart-address").value = "";
  });
}

function calculateCartTotal() {
  return pharmacyCart.reduce((total, item) => total + (item.price * item.qty), 0);
}

function renderCartItems() {
  const container = document.getElementById("cart-items-container");
  const subtotalElem = document.getElementById("cart-subtotal");
  const totalElem = document.getElementById("cart-total");

  if (!container) return;
  container.innerHTML = "";

  if (pharmacyCart.length === 0) {
    container.innerHTML = `<p class="no-items-cart">Your cart is empty.</p>`;
    subtotalElem.textContent = "0 ETB";
    totalElem.textContent = "0 ETB";
    return;
  }

  pharmacyCart.forEach(item => {
    const row = document.createElement("div");
    row.className = "cart-item-row";
    row.innerHTML = `
      <div class="cart-item-details">
        <span class="cart-item-name">${item.name} (x${item.qty})</span>
        <span class="cart-item-price">${item.price * item.qty} ETB</span>
      </div>
      <button class="cart-item-remove" data-id="${item.id}">Remove</button>
    `;

    row.querySelector(".cart-item-remove").addEventListener("click", () => {
      removeItemFromCart(item.id);
    });

    container.appendChild(row);
  });

  const total = calculateCartTotal();
  subtotalElem.textContent = `${total} ETB`;
  totalElem.textContent = `${total} ETB`;
}

function removeItemFromCart(id) {
  const index = pharmacyCart.findIndex(item => item.id === id);
  if (index > -1) {
    if (pharmacyCart[index].qty > 1) {
      pharmacyCart[index].qty -= 1;
    } else {
      pharmacyCart.splice(index, 1);
    }
  }
  updateCartBadge();
  renderCartItems();
}

// --- PRESCRIPTION UPLOAD SIMULATION ---
function setupPrescriptionUpload() {
  const fileInput = document.getElementById("prescription-file-input");
  const uploadBtn = document.getElementById("btn-upload-prescription");

  uploadBtn.addEventListener("click", () => {
    fileInput.click();
  });

  fileInput.addEventListener("change", (e) => {
    if (e.target.files.length > 0) {
      const file = e.target.files[0];
      showQuickToast(`Uploading prescription: ${file.name}...`);
      
      // Simulate premium instant upload and bot reply
      setTimeout(() => {
        showQuickToast("Prescription loaded! Our pharmacist will review it.");
        
        // Push notification in chat drawer
        const chatMessages = document.getElementById("ai-chat-messages");
        const msg = document.createElement("div");
        msg.className = "chat-message bot";
        msg.innerHTML = `
          <div class="msg-bubble">
            🔔 <b>Prescription Uploaded</b>: I have received your prescription document "${file.name}". 
            Our clinical pharmacist in Bole is analyzing the file. You will receive an SMS checkout link for delivery details in 5 minutes!
          </div>
        `;
        chatMessages.appendChild(msg);
        chatMessages.scrollTop = chatMessages.scrollHeight;

        // Auto open chat drawer to show response
        document.getElementById("ai-chat-drawer").classList.add("open");
      }, 1500);
    }
  });
}

// --- GENERAL BOOKING SYSTEM ---
function setupBookingSystem() {
  const modal = document.getElementById("booking-modal");
  const closeBtn = document.getElementById("btn-close-booking");
  const bookingForm = document.getElementById("booking-details-form");

  // General select buttons in Hospital & Labs
  // Bind all present elements staticly
  bindStaticBookingTriggers();

  closeBtn.addEventListener("click", () => {
    modal.classList.add("hidden");
  });

  bookingForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const target = document.getElementById("booking-target").value;
    const name = document.getElementById("booking-name").value;
    const phone = document.getElementById("booking-phone").value;
    const date = document.getElementById("booking-date").value;
    const time = document.getElementById("booking-time").value;

    // Validate phone structure (Ethiopian format +251 or 09/07)
    const phoneStr = phone.replace(/[-\s]/g, "");
    if (!phoneStr.startsWith("+251") && !phoneStr.startsWith("09") && !phoneStr.startsWith("07") && phoneStr.length < 9) {
      showQuickToast("Please provide a valid Addis Ababa contact phone!");
      return;
    }

    modal.classList.add("hidden");

    // Show booking receipt success
    openSuccessScreen({
      service: target,
      provider: "AegisCare Partner Provider",
      details: `Appt for ${name} on ${date} (${time})`,
      price: "Pay at Facility / Insurance Verified"
    });

    // Reset Form
    bookingForm.reset();
    document.getElementById("booking-phone").value = "+251 ";
  });

  // Done button on success screen
  document.getElementById("btn-success-done").addEventListener("click", () => {
    document.getElementById("booking-success-screen").classList.add("hidden");
    switchView("view-dashboard");
  });
}

function bindStaticBookingTriggers() {
  // Hospital cards book buttons
  document.querySelectorAll(".hospital-card").forEach(card => {
    const name = card.getAttribute("data-hospital");
    const bookBtn = card.querySelector(".book-now-btn");
    bookBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      openBookingModal(`General Consult: ${name}`);
    });
  });

  // Diagnostics card book buttons
  document.querySelectorAll(".lab-package-card").forEach(card => {
    const name = card.getAttribute("data-package");
    const bookBtn = card.querySelector(".book-lab-btn");
    bookBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      openBookingModal(`Diagnostic Lab Visit: ${name}`);
    });
  });

  // Elder Care packages buttons
  document.querySelectorAll(".elder-pack-item").forEach(card => {
    const name = card.getAttribute("data-package");
    const bookBtn = card.querySelector(".elder-select-btn");
    bookBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      openBookingModal(`Elder Care Subscription: ${name}`);
    });
  });
}

function openBookingModal(targetName) {
  const modal = document.getElementById("booking-modal");
  document.getElementById("booking-target").value = targetName;
  
  // Set default date to tomorrow
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const dateStr = tomorrow.toISOString().split("T")[0];
  document.getElementById("booking-date").value = dateStr;

  modal.classList.remove("hidden");
}

// --- SUCCESS SCREEN OVERLAY ---
function openSuccessScreen({ service, provider, details, price }) {
  const successScreen = document.getElementById("booking-success-screen");
  const receiptContainer = document.getElementById("booking-receipt-box");

  const ticketNo = "AEGIS-" + Math.floor(100000 + Math.random() * 900000);

  receiptContainer.innerHTML = `
    <div class="receipt-row">
      <span class="receipt-label">Ticket ID</span>
      <span class="receipt-val highlight">${ticketNo}</span>
    </div>
    <div class="receipt-row">
      <span class="receipt-label">Service</span>
      <span class="receipt-val">${service}</span>
    </div>
    <div class="receipt-row">
      <span class="receipt-label">Schedule / Specs</span>
      <span class="receipt-val">${details}</span>
    </div>
    <div class="receipt-row">
      <span class="receipt-label">Amount</span>
      <span class="receipt-val">${price}</span>
    </div>
  `;

  successScreen.classList.remove("hidden");
}


// --- GLOBAL SEARCH SECTION ---
function setupGlobalSearch() {
  const searchInput = document.getElementById("global-search");
  const suggestionsBox = document.getElementById("search-suggestions");

  searchInput.addEventListener("input", (e) => {
    const val = e.target.value.toLowerCase().trim();
    if (!val) {
      suggestionsBox.classList.add("hidden");
      suggestionsBox.innerHTML = "";
      return;
    }

    const matches = SEARCH_INDEX.filter(item => {
      return item.name.toLowerCase().includes(val) || 
             item.keywords.some(kw => kw.includes(val));
    }).slice(0, 4); // max 4 suggestions

    if (matches.length === 0) {
      suggestionsBox.innerHTML = `
        <div class="suggestion-item">
          <div class="suggestion-details">
            <span class="suggestion-name">No direct matches found</span>
            <span class="suggestion-category">Try searching 'hospital', 'doctor', or 'lipid'</span>
          </div>
        </div>
      `;
      suggestionsBox.classList.remove("hidden");
      return;
    }

    suggestionsBox.innerHTML = "";
    matches.forEach(match => {
      const item = document.createElement("div");
      item.className = "suggestion-item";
      
      let icon = "🏥";
      let typeLabel = "Service Action";
      if (match.type === "hospital") { icon = "🏨"; typeLabel = "Hospital Bookings"; }
      if (match.type === "doctor") { icon = "🩺"; typeLabel = "Specialist Match"; }
      if (match.type === "product") { icon = "💊"; typeLabel = "Pharmacy Item"; }

      item.innerHTML = `
        <div class="suggestion-icon-wrap">${icon}</div>
        <div class="suggestion-details">
          <span class="suggestion-name">${match.name}</span>
          <span class="suggestion-category">${typeLabel}</span>
        </div>
      `;

      item.addEventListener("click", () => {
        if (match.target === "booking") {
          openBookingModal(match.name);
        } else {
          switchView(match.target);
        }
        suggestionsBox.classList.add("hidden");
        searchInput.value = "";
      });

      suggestionsBox.appendChild(item);
    });

    suggestionsBox.classList.remove("hidden");
  });

  // Hide suggestions if clicking elsewhere
  document.addEventListener("click", (e) => {
    if (!searchInput.contains(e.target) && !suggestionsBox.contains(e.target)) {
      suggestionsBox.classList.add("hidden");
    }
  });
}


// --- AI COPILOT ASSISTANT DRAWER SYSTEM ---
function setupAICopilot() {
  const drawer = document.getElementById("ai-chat-drawer");
  const openFabBtn = document.getElementById("btn-open-ai-fab");
  const closeBtn = document.getElementById("btn-close-ai-chat");
  const handleBar = document.getElementById("btn-toggle-ai-chat");
  const sendBtn = document.getElementById("btn-send-ai-message");
  const input = document.getElementById("ai-user-input");
  const messagesBox = document.getElementById("ai-chat-messages");

  // Toggle open
  openFabBtn.addEventListener("click", () => {
    drawer.classList.add("open");
  });

  closeBtn.addEventListener("click", () => {
    drawer.classList.remove("open");
  });

  handleBar.addEventListener("click", () => {
    drawer.classList.remove("open");
  });

  // Quick reply prompt pill clicks
  document.querySelectorAll(".quick-reply-btn").forEach(btn => {
    btn.addEventListener("click", (e) => {
      const text = e.currentTarget.textContent.replace(/[^\w\s-]/g, "").trim();
      input.value = text;
      handleSendMessage();
    });
  });

  // Send message
  sendBtn.addEventListener("click", handleSendMessage);
  input.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      handleSendMessage();
    }
  });

  function handleSendMessage() {
    const val = input.value.trim();
    if (!val) return;

    // Append User message
    appendChatMessage(val, "user");
    input.value = "";

    // Show Bot typing indicator
    const typingId = appendTypingIndicator();

    // Contextual automatic AI response based on keywords
    setTimeout(() => {
      removeTypingIndicator(typingId);
      const reply = generateAIResponse(val);
      appendChatMessage(reply, "bot");
    }, 1200);
  }

  function appendChatMessage(text, sender) {
    const bubble = document.createElement("div");
    bubble.className = `chat-message ${sender}`;
    bubble.innerHTML = `<div class="msg-bubble">${text}</div>`;
    messagesBox.appendChild(bubble);
    messagesBox.scrollTop = messagesBox.scrollHeight;
  }

  function appendTypingIndicator() {
    const bubble = document.createElement("div");
    const id = "typing-" + Date.now();
    bubble.id = id;
    bubble.className = "chat-message bot";
    bubble.innerHTML = `
      <div class="msg-bubble">
        <div class="typing-indicator">
          <span class="typing-dot"></span>
          <span class="typing-dot"></span>
          <span class="typing-dot"></span>
        </div>
      </div>
    `;
    messagesBox.appendChild(bubble);
    messagesBox.scrollTop = messagesBox.scrollHeight;
    return id;
  }

  function removeTypingIndicator(id) {
    const indicator = document.getElementById(id);
    if (indicator) {
      indicator.remove();
    }
  }

  function generateAIResponse(query) {
    const q = query.toLowerCase();

    if (q.includes("hospital") || q.includes("clinic") || q.includes("doctor") || q.includes("pediatrician") || q.includes("cardiology")) {
      return `🩺 I found 3 highly-rated hospitals near your location:
      <br>1. <b>Landmark General Hospital</b> (Bole Road) - Specialized Surgery & diagnostics.
      <br>2. <b>Hayat Hospital</b> (Bole Medhanialem) - Excellent pediatric wing.
      <br><br>Would you like to book an appointment with a pediatrician or general physician at Hayat Hospital?`;
    }

    if (q.includes("prescription") || q.includes("pharmacy") || q.includes("delivery") || q.includes("pill") || q.includes("medication")) {
      return `💊 <b>Aegis Delivery</b> services cover all Bole districts. 
      <br>- Standard meds can be purchased directly in the <b>Meds</b> tab.
      <br>- Custom prescriptions can be uploaded via the upload button at the top of the pharmacy tab.
      <br><br>Is this delivery for yourself or an elder parent?`;
    }

    if (q.includes("elder") || q.includes("parents") || q.includes("nurse") || q.includes("home care")) {
      return `👵 For senior citizens, our <b>Home & Elder Care Packages</b> are highly recommended. 
      <br>- The <b>Essential Plan</b> includes weekly home vital checks and automated refills.
      <br>- The <b>Concierge Plan</b> offers 3x weekly nurse checks, physical therapy, and priority ambulance dispatch.
      <br><br>Would you like me to book a quick consultation with our Home Care Manager?`;
    }

    if (q.includes("lab") || q.includes("lipid") || q.includes("blood") || q.includes("test") || q.includes("diabetic")) {
      return `🩸 <b>Diagnostics & Home Labs</b>: We offer home blood sampling. 
      <br>- <b>Comprehensive Health Profile</b> (45 tests) - 3,200 ETB.
      <br>- <b>Diabetes Screening Panel</b> (HbA1c & sugar) - 1,800 ETB.
      <br>A phlebotomist will arrive at your home in Bole for painless sample extraction. Results delivered in 24 hours.`;
    }

    if (q.includes("hi") || q.includes("hello") || q.includes("hey")) {
      return `Hello! How can I assist you with your healthcare needs in Addis Ababa today? I can help look up medical packages, specialists, or medications in Bole.`;
    }

    return `I understand you're asking about "${query}". As Aegis Copilot, I can arrange home lab testing, locate doctors at Landmark/Hayat, or manage elder care subscriptions. 
    <br><br>Please select one of the dashboard buttons or specify if you need emergency assistance.`;
  }
}

// --- UTILITY TOAST NOTIFICATIONS ---
function showQuickToast(message) {
  // Check if an existing toast container exists, else create
  let toastContainer = document.getElementById("aegis-toast-container");
  if (!toastContainer) {
    toastContainer = document.createElement("div");
    toastContainer.id = "aegis-toast-container";
    toastContainer.style.position = "absolute";
    toastContainer.style.bottom = "84px";
    toastContainer.style.left = "50%";
    toastContainer.style.transform = "translateX(-50%)";
    toastContainer.style.backgroundColor = "rgba(17, 24, 39, 0.95)";
    toastContainer.style.border = "1px solid rgba(255, 255, 255, 0.08)";
    toastContainer.style.borderRadius = "8px";
    toastContainer.style.padding = "8px 16px";
    toastContainer.style.zIndex = "1000";
    toastContainer.style.pointerEvents = "none";
    toastContainer.style.transition = "opacity 0.25s ease";
    toastContainer.style.boxShadow = "0 4px 12px rgba(0,0,0,0.5)";
    
    // Append inside device screen
    document.querySelector(".device-screen").appendChild(toastContainer);
  }

  // Create toast message
  const toastText = document.createElement("div");
  toastText.textContent = message;
  toastText.style.color = "#10B981";
  toastText.style.fontSize = "11.5px";
  toastText.style.fontWeight = "600";
  toastText.style.textAlign = "center";
  
  toastContainer.innerHTML = "";
  toastContainer.appendChild(toastText);
  toastContainer.style.opacity = "1";

  // Hide toast after 2.5 seconds
  setTimeout(() => {
    toastContainer.style.opacity = "0";
  }, 2200);
}
