// Find the menu button
const menuButton = document.getElementById("menuToggle");

// Find the navigation menu
const navigation = document.querySelector("header nav");

// Listen for button clicks
menuButton.addEventListener("click", function () {

    // Open or close the menu
    navigation.classList.toggle("active");

    // Update accessibility information
    const isOpen = navigation.classList.contains("active");

    menuButton.setAttribute("aria-expanded", isOpen);

});


const agencyName = "Nova Digital";

let projectCount = 5;

const email = "hello@novadigital.com";

console.log(agencyName);
console.log(projectCount);
console.log(email);




// calculator element

const calculateButton = document.getElementById("calculateButton");

calculateButton.addEventListener("click", function () {

    // 1. Get the selected website type
    const websiteType = document.getElementById("websiteType").value;

    // 2. Set the starting prices
    const basePrices = {
        landing: 5000,
        business: 10000,
        ecommerce: 18000,
        custom: 15000
    };

    const websiteNames = {
        landing: "Landing Page",
        business: "Business Website",
        ecommerce: "E-commerce Website",
        custom: "Custom Website"
    };

    let total = basePrices[websiteType];

    // 3. Calculate additional pages
    const pageCount = Number(document.getElementById("pageCount").value);

    if (!Number.isInteger(pageCount) || pageCount < 1 || pageCount > 30) {
        alert("Please enter between 1 and 30 pages.");
        return;
    }

    const extraPages = Math.max(0, pageCount - 1);
    const pagePrice = websiteType === "ecommerce" ? 1500 : 1200;
    const pagesCost = extraPages * pagePrice;

    total += pagesCost;

    // 4. Add design cost
    const designCost = Number(document.getElementById("designLevel").value);
    total += designCost;

    // 5. Add selected features
    let featuresCost = 0;
    const selectedFeatures = document.querySelectorAll(".feature:checked");

    selectedFeatures.forEach(function (feature) {
        featuresCost += Number(feature.value);
    });

    total += featuresCost;

    // 6. Add content writing cost
    const contentCost = Number(
        document.getElementById("contentWriting").value
    );

    total += contentCost;

    // 7. Display the final estimate
    const formatPrice = new Intl.NumberFormat("en-IN");

    document.getElementById("priceResult").textContent =
        "₹" + formatPrice.format(total);

    document.getElementById("priceBreakdown").textContent =
        websiteNames[websiteType] +
        " | " + pageCount + " pages" +
        " | Base: ₹" + formatPrice.format(basePrices[websiteType]) +
        " | Extra pages: ₹" + formatPrice.format(pagesCost) +
        " | Design: ₹" + formatPrice.format(designCost) +
        " | Features: ₹" + formatPrice.format(featuresCost) +
        " | Content: ₹" + formatPrice.format(contentCost);

});


// Contact form validation

const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    const formMessage = document.getElementById("formMessage");

    if (name === "" || email === "" || message === "") {

        formMessage.textContent = "Please fill in all required fields.";
        return;

    }

    formMessage.textContent =
        "Thank you, " + name + "! Your form is ready.";

    contactForm.reset();

});
