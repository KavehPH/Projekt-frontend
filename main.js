// =========================================================
// Kafé Hörnet – JavaScript
// =========================================================

const navToggle = document.querySelector(".nav-toggle");
const mainNav = document.querySelector("#main-nav");

// 2. Lyssna efter klick på knappen.
navToggle.addEventListener("click", function () {
  mainNav.classList.toggle("is-open");

  // 4. Berätta för skärmläsare om menyn är öppen (true) eller stängd (false).
  const isOpen = mainNav.classList.contains("is-open");
  navToggle.setAttribute("aria-expanded", isOpen);
});

// Formuläret finns bara på booking.html. På de andra sidorna blir
// bookingForm "null" – därför kollar vi först att det finns.
const bookingForm = document.querySelector("#booking-form");

if (bookingForm) {
  bookingForm.addEventListener("submit", function (event) {
    // 1. Stoppar webbläsaren från att skicka formuläret och ladda om sidan.
    event.preventDefault();

    // 2. Hämtar alla fält.
    const name = document.querySelector("#name");
    const email = document.querySelector("#email");
    const date = document.querySelector("#date");
    const time = document.querySelector("#time");
    const guests = document.querySelector("#guests");

    // 3. Utgå från att allt är rätt. Hittar vi ett fel blir den false.
    let allOk = true;

    // 4. Kontrollera ett fält i taget.

    // Namn: får inte vara tomt. trim() tar bort mellanslag, så " " räknas som tomt.
    if (name.value.trim() === "") {
      showError(name, "Fyll i ditt namn");
      allOk = false;
    } else {
      clearError(name);
    }

    // E-post: får inte vara tom och måste innehålla @.
    if (email.value.trim() === "" || !email.value.includes("@")) {
      showError(email, "Fyll i en giltig e-postadress");
      allOk = false;
    } else {
      clearError(email);
    }

    // Datum: får inte vara tomt.
    if (date.value === "") {
      showError(date, "Välj ett datum");
      allOk = false;
    } else {
      clearError(date);
    }

    // Antal: måste vara ett tal mellan 1 och 8.
    const number = Number(guests.value);
    if (guests.value === "" || number < 1 || number > 8) {
      showError(guests, "Ange 1–8 personer");
      allOk = false;
    } else {
      clearError(guests);
    }

    // 5. Om allt är ifyllt: dölj formuläret och visa den gröna rutan.
    if (allOk) {
      const confirmation = document.querySelector("#confirmation");

      confirmation.textContent =
        `Tack ${name.value.trim()}! Vi har tagit emot din bokning för ${number} personer ` +
        `den ${date.value} kl ${time.value}. Du får en bekräftelse på ${email.value.trim()}.`;

      document.querySelector("#booking-content").hidden = true;
      confirmation.hidden = false;
    }
  });
}

// Visar ett fel: röd ram på fältet + text i <p> under fältet.
function showError(field, message) {
  field.classList.add("invalid");
  document.querySelector("#" + field.id + "-error").textContent = message;
}

// Tar bort felet igen när fältet är rätt ifyllt.
function clearError(field) {
  field.classList.remove("invalid");
  document.querySelector("#" + field.id + "-error").textContent = "";
}
