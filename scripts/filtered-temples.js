// Footer dynamic content
const currentDate = new Date();
document.getElementById("currentyear").innerText = currentDate.getFullYear();
document.getElementById("lastModified").innerText = `Last Modification: ${document.lastModified}`;

// Toggle the navigation menu when the hamburger button is clicked
const menuButton = document.getElementById("hamburger-menu");
const navLinks = document.querySelector(".nav-links");
const menuIcon = menuButton.querySelector("i");

function closeMenu() {
  navLinks.classList.remove("show");
  menuButton.setAttribute("aria-expanded", "false");
  menuIcon.classList.add("fa-bars");
  menuIcon.classList.remove("fa-xmark");
}

menuButton.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("show");
  menuButton.setAttribute("aria-expanded", String(isOpen));
  menuIcon.classList.toggle("fa-bars", !isOpen);
  menuIcon.classList.toggle("fa-xmark", isOpen);
});

// Temple data
const temples = [
  {
    templeName: "Aba Nigeria",
    location: "Aba, Nigeria",
    dedicated: "2005, August, 7",
    area: 11500,
    imageUrl:
      "https://content.churchofjesuschrist.org/templesldsorg/bc/Temples/photo-galleries/aba-nigeria/400x250/aba-nigeria-temple-lds-273999-wallpaper.jpg",
  },
  {
    templeName: "Manti Utah",
    location: "Manti, Utah, United States",
    dedicated: "1888, May, 21",
    area: 74792,
    imageUrl:
      "https://content.churchofjesuschrist.org/templesldsorg/bc/Temples/photo-galleries/manti-utah/400x250/manti-temple-768192-wallpaper.jpg",
  },
  {
    templeName: "Payson Utah",
    location: "Payson, Utah, United States",
    dedicated: "2015, June, 7",
    area: 96630,
    imageUrl:
      "https://content.churchofjesuschrist.org/templesldsorg/bc/Temples/photo-galleries/payson-utah/400x225/payson-utah-temple-exterior-1416671-wallpaper.jpg",
  },
  {
    templeName: "Yigo Guam",
    location: "Yigo, Guam",
    dedicated: "2020, May, 2",
    area: 6861,
    imageUrl:
      "https://content.churchofjesuschrist.org/templesldsorg/bc/Temples/photo-galleries/yigo-guam/400x250/yigo_guam_temple_2.jpg",
  },
  {
    templeName: "Washington D.C.",
    location: "Kensington, Maryland, United States",
    dedicated: "1974, November, 19",
    area: 156558,
    imageUrl:
      "https://content.churchofjesuschrist.org/templesldsorg/bc/Temples/photo-galleries/washington-dc/400x250/washington_dc_temple-exterior-2.jpeg",
  },
  {
    templeName: "Lima Perú",
    location: "Lima, Perú",
    dedicated: "1986, January, 10",
    area: 9600,
    imageUrl:
      "https://content.churchofjesuschrist.org/templesldsorg/bc/Temples/photo-galleries/lima-peru/400x250/lima-peru-temple-evening-1075606-wallpaper.jpg",
  },
  {
    templeName: "Mexico City Mexico",
    location: "Mexico City, Mexico",
    dedicated: "1983, December, 2",
    area: 116642,
    imageUrl:
      "https://content.churchofjesuschrist.org/templesldsorg/bc/Temples/photo-galleries/mexico-city-mexico/400x250/mexico-city-temple-exterior-1518361-wallpaper.jpg",
  },
  {
    templeName: "Salt Lake City Utah",
    location: "Salt Lake City, Utah, United States",
    dedicated: "1893, April, 6",
    area: 253015,
    imageUrl:
      "https://content.churchofjesuschrist.org/templesldsorg/bc/Temples/photo-galleries/salt-lake-city-utah/400x250/salt-lake-temple-763229.jpg",
  },
  {
    templeName: "Cardston Alberta",
    location: "Cardston, Alberta, Canada",
    dedicated: "1923, August, 26",
    area: 88562,
    imageUrl:
      "https://content.churchofjesuschrist.org/templesldsorg/bc/Temples/photo-galleries/cardston-alberta/400x250/cardston-alberta-temple-lds-220604-wallpaper.jpg",
  },
  {
    templeName: "Laie Hawaii",
    location: "Laie, Hawaii, United States",
    dedicated: "1919, November, 27",
    area: 42100,
    imageUrl:
      "https://content.churchofjesuschrist.org/templesldsorg/bc/Temples/photo-galleries/laie-hawaii/400x250/hawaii-temple-lds-761294-wallpaper.jpg",
  },
  {
    templeName: "Provo Utah",
    location: "Provo, Utah, United States",
    dedicated: "1972, February, 9",
    area: 128325,
    imageUrl:
      "https://content.churchofjesuschrist.org/templesldsorg/bc/Temples/photo-galleries/provo-utah/400x250/provo-temple-767801-wallpaper.jpg",
  },
  {
    templeName: "Accra Ghana",
    location: "Accra, Ghana",
    dedicated: "2004, January, 11",
    area: 17500,
    imageUrl:
      "https://content.churchofjesuschrist.org/templesldsorg/bc/Temples/photo-galleries/accra-ghana/400x250/accra-ghana-temple-759298-wallpaper.jpg",
  },
];

// Pull the four-digit year out of a "YYYY, Month, D" dedication string
const dedicationYear = (temple) => parseInt(temple.dedicated, 10);

const filters = {
  home: {
    title: "Home",
    select: () => temples,
  },
  old: {
    title: "Old Temples (before 1900)",
    select: () => temples.filter((temple) => dedicationYear(temple) < 1900),
  },
  new: {
    title: "New Temples (after 2000)",
    select: () => temples.filter((temple) => dedicationYear(temple) > 2000),
  },
  large: {
    title: "Large Temples (over 90,000 sq ft)",
    select: () => temples.filter((temple) => temple.area > 90000),
  },
  small: {
    title: "Small Temples (under 10,000 sq ft)",
    select: () => temples.filter((temple) => temple.area < 10000),
  },
};

const grid = document.getElementById("temple-grid");
const pageTitle = document.getElementById("page-title");

function createTempleCard(temple) {
  const card = document.createElement("figure");
  card.className = "temple-card";

  const name = document.createElement("h2");
  name.className = "temple-name";
  name.textContent = temple.templeName;

  const details = document.createElement("div");
  details.className = "temple-details";

  const fields = [
    { label: "Location", value: temple.location },
    { label: "Dedicated", value: temple.dedicated },
    { label: "Area", value: `${temple.area.toLocaleString("en-US")} sq ft` },
  ];

  fields.forEach(({ label, value }) => {
    const line = document.createElement("p");
    const labelSpan = document.createElement("span");
    labelSpan.className = "temple-label";
    labelSpan.textContent = `${label}:`;
    line.append(labelSpan, ` ${value}`);
    details.append(line);
  });

  const image = document.createElement("img");
  image.src = temple.imageUrl;
  image.alt = `${temple.templeName} Temple`;
  image.loading = "lazy";
  image.width = 400;
  image.height = 250;

  card.append(name, details, image);
  return card;
}

function renderTemples(key = "home") {
  const filter = filters[key] ?? filters.home;
  const list = filter.select();

  pageTitle.textContent = filter.title;
  grid.replaceChildren(...list.map(createTempleCard));

  navLinks.querySelectorAll("a").forEach((link) => {
    if (link.dataset.filter === key) {
      link.setAttribute("aria-current", "page");
    } else {
      link.removeAttribute("aria-current");
    }
  });

  closeMenu();
}

// Filter when a navigation item is chosen
navLinks.addEventListener("click", (event) => {
  const link = event.target.closest("a[data-filter]");
  if (!link) return;

  event.preventDefault();
  renderTemples(link.dataset.filter);
});

renderTemples("home");
