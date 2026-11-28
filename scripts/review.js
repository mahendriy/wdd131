const STORAGE_KEY = "reviewCount";
const COUNTED_KEY = "countedReviewIds";

// Common footer content.
document.querySelector("#currentyear").textContent = new Date().getFullYear();
document.querySelector("#lastModified").textContent =
  `Last Modification: ${document.lastModified}`;

const params = new URLSearchParams(window.location.search);
const productId = params.get("product");
const rating = params.get("rating");
const isSubmission = Boolean(productId && rating);

function readReviewCount() {
  try {
    return Number.parseInt(localStorage.getItem(STORAGE_KEY), 10) || 0;
  } catch (error) {
    return 0;
  }
}

function saveReviewCount(count) {
  try {
    localStorage.setItem(STORAGE_KEY, String(count));
  } catch (error) {
    // The confirmation still works if storage is unavailable.
  }
}

function hasBeenCounted(reviewId) {
  if (!reviewId) return false;

  try {
    const counted = JSON.parse(sessionStorage.getItem(COUNTED_KEY)) || [];
    return counted.includes(reviewId);
  } catch (error) {
    return false;
  }
}

function markAsCounted(reviewId) {
  if (!reviewId) return;

  try {
    const counted = JSON.parse(sessionStorage.getItem(COUNTED_KEY)) || [];
    counted.push(reviewId);
    sessionStorage.setItem(COUNTED_KEY, JSON.stringify(counted));
  } catch (error) {
    // Ignore storage errors; the review count itself remains available.
  }
}

let reviewCount = readReviewCount();

function readPendingReviewId() {
  try {
    return sessionStorage.getItem("pendingReviewId");
  } catch (error) {
    return null;
  }
}

// Only a submitted form increases the count, and each submission is counted once.
if (isSubmission) {
  const reviewId = params.get("reviewId") || readPendingReviewId();
  const countKey = reviewId || `query:${params.toString()}`;

  if (!hasBeenCounted(countKey)) {
    reviewCount += 1;
    saveReviewCount(reviewCount);
    markAsCounted(countKey);
  }
}

document.querySelector("#reviewCount").textContent = reviewCount;
document.querySelector("#reviewCountLabel").textContent =
  reviewCount === 1 ? "review completed" : "reviews completed";

if (isSubmission) {
  const product = products.find((item) => item.id === productId);
  const stars = "★".repeat(Number(rating)) + "☆".repeat(5 - Number(rating));
  const features = params.getAll("features");
  const userName = params.get("userName")?.trim();
  const writtenReview = params.get("review")?.trim();
  const installDate = params.get("installDate");

  document.querySelector("#summaryProduct").textContent =
    product ? product.name : "Product";
  document.querySelector("#summaryRating").textContent = `${stars} (${rating} out of 5)`;
  document.querySelector("#summaryFeatures").textContent =
    features.length > 0 ? features.join(", ") : "No features selected";

  if (installDate) {
    const date = new Date(`${installDate}T12:00:00`);
    document.querySelector("#summaryDate").textContent = date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  }

  if (userName) {
    document.querySelector("#summaryName").textContent = userName;
    document.querySelector("#summaryNameRow").hidden = false;
  }

  if (writtenReview) {
    document.querySelector("#summaryReview").textContent = writtenReview;
    document.querySelector("#summaryReviewRow").hidden = false;
  }

  document.querySelector("#reviewSummary").hidden = false;
} else {
  document.querySelector("#confirmation-title").textContent = "Your Review Count";
  document.querySelector("#confirmationMessage").textContent =
    "Submit the review form to record a new review. Your saved total is shown below.";
  document.querySelector(".confirmation-eyebrow").textContent = "Review history";
}
