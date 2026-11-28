// Populate the product select with options built from the products array.
const productSelect = document.querySelector("#product");

products.forEach((product) => {
  const option = document.createElement("option");
  option.value = product.id;
  option.textContent = product.name;
  productSelect.append(option);
});

// Keep the installation date from being set in the future.
const installDate = document.querySelector("#installDate");
const today = new Date();
const localToday = [
  today.getFullYear(),
  String(today.getMonth() + 1).padStart(2, "0"),
  String(today.getDate()).padStart(2, "0"),
].join("-");

installDate.max = localToday;

// Give each submission a unique ID so a page refresh does not add another review.
const reviewForm = document.querySelector(".review-form");

reviewForm.addEventListener("submit", () => {
  try {
    sessionStorage.setItem(
      "pendingReviewId",
      `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`
    );
  } catch (error) {
    // The form still submits if session storage is unavailable.
  }
});

// Common footer content.
document.querySelector("#currentyear").textContent = new Date().getFullYear();
document.querySelector("#lastModified").textContent =
  `Last Modification: ${document.lastModified}`;
