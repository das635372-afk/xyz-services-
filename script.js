
/* =================================
   XYZ SERVICES - JAVASCRIPT
================================= */

// SEARCH SYSTEM

const searchInput = document.getElementById("searchInput");
const servicesGrid = document.getElementById("servicesGrid");

const serviceCards = document.querySelectorAll(".service-card");

// Create no-result message
const noResult = document.createElement("p");

noResult.textContent = "No services found!";
noResult.style.color = "#ff5555";
noResult.style.fontSize = "18px";
noResult.style.textAlign = "center";
noResult.style.display = "none";
noResult.style.gridColumn = "1 / -1";

servicesGrid.appendChild(noResult);


// SEARCH FUNCTION

searchInput.addEventListener("input", function () {

    const searchText = searchInput.value
        .toLowerCase()
        .trim();

    let found = 0;

    serviceCards.forEach(function (card) {

        const serviceName = card.textContent.toLowerCase();

        if (serviceName.includes(searchText)) {

            card.style.display = "flex";
            found++;

        } else {

            card.style.display = "none";

        }

    });

    if (found === 0) {

        noResult.style.display = "block";

    } else {

        noResult.style.display = "none";

    }

});


// NAVIGATION SYSTEM

const navLinks = document.querySelectorAll(".navbar nav a");

navLinks.forEach(function (link) {

    link.addEventListener("click", function () {

        navLinks.forEach(function (item) {
            item.style.background = "transparent";
        });

        link.style.background = "#087cff";

    });

});


// SERVICE BUTTON SYSTEM

serviceCards.forEach(function (card) {

    card.addEventListener("click", function () {

        const destination = card.getAttribute("href");

        if (destination) {
            window.open(destination, "_blank", "noopener,noreferrer");
        }

    });

    // Prevent duplicate navigation:
    // Let the browser handle the anchor normally.
    // No extra click action is needed.

});


// INITIALIZATION

console.log("XYZ SERVICES JavaScript Loaded Successfully!");

















// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDankAgj4mQ-hIyBOybp3ChiznWWU2wddU",
  authDomain: "xyz-services-3ba55.firebaseapp.com",
  projectId: "xyz-services-3ba55",
  storageBucket: "xyz-services-3ba55.firebasestorage.app",
  messagingSenderId: "200459991038",
  appId: "1:200459991038:web:0d1fd27bff9c03634d72af",
  measurementId: "G-ZTL1BW2PXQ"
};





























// XYZ SERVICES - Visitor Counting

if (window.firebase && firebase.firestore) {
  const db = firebase.firestore();

  // हर ब्राउज़र के लिए एक स्थायी Visitor ID
  let visitorId = localStorage.getItem("xyz_visitor_id");

  if (!visitorId) {
    visitorId = "visitor_" + crypto.randomUUID();
    localStorage.setItem("xyz_visitor_id", visitorId);

    db.collection("visitors").doc(visitorId).set({
      visitorId: visitorId,
      page: window.location.pathname,
      createdAt: firebase.firestore.FieldValue.serverTimestamp()
    })
    .then(() => console.log("New visitor recorded!"))
    .catch(error => console.error("Visitor error:", error));
  }
}
