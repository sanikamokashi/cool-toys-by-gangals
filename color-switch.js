// ===============================================
//  THE COLOUR SWITCH (our A/B/C test!)
//  A = red and gold
//  B = hair black and gold
//  C = the new palette (green, yellow, orange, red)
//
//  Once you've decided which one you like, delete
//  this file and its <script> line in index.html
//  and toy.html, and make your winner the normal
//  colours in style.css.
// ===============================================

// The three choices, in order. Each one has:
//   name  - what the button says
//   theme - the class that changes the colours in style.css
//           ("" = no class, so the normal red and gold)
const choices = [
  { name: "Red & gold",   theme: "" },
  { name: "Black & gold", theme: "black-theme" },
  { name: "Option C",     theme: "palette-c" }
];

// Which choice are we on? (computers start counting at 0!)
let current = 0;

// Make a button and stick it in the corner of the page
const switchButton = document.createElement("button");
switchButton.className = "color-switch";
document.body.appendChild(switchButton);

// Put on the colours for choice number "current"
function showChoice() {
  const page = document.documentElement;

  // Take off every theme first...
  for (const choice of choices) {
    if (choice.theme) {
      page.classList.remove(choice.theme);
    }
  }

  // ...then put on the one we want
  if (choices[current].theme) {
    page.classList.add(choices[current].theme);
  }

  // Tell people what they're looking at, and what's next
  const next = choices[(current + 1) % choices.length];
  switchButton.textContent = "Now: " + choices[current].name + ". Try " + next.name + "?";
}

// When the page opens: which one did we pick last time?
// (localStorage is the browser's little notebook. It remembers
//  things even when you go to another page.)
try {
  const saved = Number(localStorage.getItem("colors"));
  if (saved >= 0 && saved < choices.length) {
    current = saved;
  }
} catch (e) {}
showChoice();

// When someone clicks the button: go to the next choice,
// and back to the first one after the last
switchButton.onclick = function () {
  current = (current + 1) % choices.length;
  try {
    localStorage.setItem("colors", current);
  } catch (e) {}
  showChoice();
};
