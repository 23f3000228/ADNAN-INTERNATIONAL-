/* =========================================================
   Adnan International - Shared JavaScript File
   Covers: variables, strings, numbers, control flow,
   arrays, objects, loops, functions, DOM & event listeners
   ========================================================= */

// Object storing category labels (using string keys and values)
const categoryLabels = {
  all: "Showing all catalog items",
  metal: "Showing Metal Fittings",
  plastic: "Showing Plastic Fittings",
  trims: "Showing Labels, Threads, Zippers & Velcro",
  "tapes-knives": "Showing Splitting Band Knives & Tapes"
};

// Array of authorized brands from the catalog
const authorizedBrands = ["A&E Gütermann", "SBS Zippers", "LAMEBO", "AIPL"];

// Function to filter product cards on products.html
function filterCatalog(selectedCategory) {
  const cards = document.querySelectorAll(".product-card");
  const groups = document.querySelectorAll(".catalog-group");
  const countText = document.getElementById("filter-count");

  // Stop safely if not on products.html
  if (cards.length === 0) {
    return;
  }

  let visibleCount = 0; // Number variable to count matching items

  // Loop through each product card using if/else control flow
  cards.forEach(function (card) {
    const cardCategory = card.getAttribute("data-category");

    if (selectedCategory === "all" || cardCategory === selectedCategory) {
      card.style.display = "flex";
      visibleCount = visibleCount + 1;
    } else {
      card.style.display = "none";
    }
  });

  // Show or hide whole category sections cleanly
  groups.forEach(function (group) {
    const groupCategory = group.getAttribute("data-category");

    if (selectedCategory === "all" || groupCategory === selectedCategory) {
      group.style.display = "block";
    } else {
      group.style.display = "none";
    }
  });

  // Update status text using DOM textContent and string concatenation
  if (countText) {
    const label = categoryLabels[selectedCategory] || "Showing catalog items";
    countText.textContent = label + " (" + visibleCount + " item(s) displayed).";
  }
}

// Set up category filter buttons if present on the page
const filterButtons = document.querySelectorAll("#category-buttons .action-btn");

if (filterButtons.length > 0) {
  filterButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      const chosenCategory = button.getAttribute("data-category");

      // Remove active class from all buttons, then add to clicked button
      filterButtons.forEach(function (btn) {
        btn.classList.remove("active-filter");
      });
      button.classList.add("active-filter");

      filterCatalog(chosenCategory);
    });
  });

  // Run once on load so the item count displays right away
  filterCatalog("all");
}

// Set up interactive inquiry form on contact.html
const inquiryForm = document.getElementById("inquiry-form");
const resetBtn = document.getElementById("reset-form-btn");
const statusBox = document.getElementById("form-status");

if (inquiryForm && statusBox) {
  inquiryForm.addEventListener("submit", function (event) {
    event.preventDefault(); // Prevents page reload

    // Read input values and trim extra spaces
    const nameInput = document.getElementById("sender-name");
    const contactInput = document.getElementById("sender-contact");
    const categoryInput = document.getElementById("product-category");
    const messageInput = document.getElementById("inquiry-message");

    const senderName = nameInput.value.trim();
    const senderContact = contactInput.value.trim();
    const productCategory = categoryInput.value;
    const inquiryMessage = messageInput.value.trim();

    // Control flow validation
    if (senderName === "" || senderContact === "" || inquiryMessage === "") {
      statusBox.textContent = "Please fill in your name, contact info, and requirement details before submitting.";
      statusBox.className = "status-error";
      return;
    }

    // Store inquiry details in an object
    const inquiryRecord = {
      name: senderName,
      contact: senderContact,
      category: productCategory,
      details: inquiryMessage
    };

    // Display confirmation message using DOM manipulation
    statusBox.textContent =
      "Inquiry prepared for " +
      inquiryRecord.name +
      " (" +
      inquiryRecord.category +
      "). You can also email adnaninternational@rediffmail.com or call +91 9936781995.";
    statusBox.className = "status-success";
  });
}

if (resetBtn && inquiryForm && statusBox) {
  resetBtn.addEventListener("click", function () {
    inquiryForm.reset();
    statusBox.textContent = "";
    statusBox.className = "";
  });
}