// HEADER

fetch("header.html")
.then(response => response.text())
.then(data => {
    document.getElementById("header").innerHTML = data;
});

// MENU

fetch("menu.html")
.then(response => response.text())
.then(data => {
    document.getElementById("menu-section").innerHTML = data;
});

// ABOUT

fetch("about.html")
.then(response => response.text())
.then(data => {
    document.getElementById("about-section").innerHTML = data;
});

// GALLERY

fetch("gallery.html")
.then(response => response.text())
.then(data => {
    document.getElementById("gallery-section").innerHTML = data;
});

// CONTACT

fetch("contact.html")
.then(response => response.text())
.then(data => {
    document.getElementById("contact-section").innerHTML = data;
});

// FOOTER

fetch("footer.html")
.then(response => response.text())
.then(data => {
    document.getElementById("footer").innerHTML = data;
});