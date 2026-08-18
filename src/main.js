import "./style.css";

const personalityNotes = [
  {
    title: "The velvet dictator",
    text: "Fig believes every room is improved by her presence, every lap is reserved seating, and the word 'no' is mostly decorative.",
    traits: ["soft-hearted", "dramatic", "highly snack-motivated"],
  },
  {
    title: "A small, quiet mystery",
    text: "Fig spends the day collecting sunbeams and secrets. She will tell you neither, but she may blink slowly in your direction.",
    traits: ["observant", "sun-powered", "selectively social"],
  },
  {
    title: "Chief comfort officer",
    text: "Fig has turned being cozy into an art form. Her responsibilities include purring, supervising blankets, and looking excellent doing nothing.",
    traits: ["expert napper", "warm", "quietly in charge"],
  },
];

const shuffleButton = document.querySelector("#shuffle-button");
const personalityTitle = document.querySelector("#personality-title-text");
const personalityCopy = document.querySelector("#personality-copy");
const traitList = document.querySelector("#trait-list");
const noteNumber = document.querySelector("#note-number");
let currentNote = 0;

shuffleButton.addEventListener("click", () => {
  currentNote = (currentNote + 1) % personalityNotes.length;
  const note = personalityNotes[currentNote];
  personalityTitle.textContent = note.title;
  personalityCopy.textContent = note.text;
  traitList.innerHTML = note.traits.map((trait, index) => `<span class="rounded-full ${index === 0 ? "bg-sage" : index === 1 ? "bg-blush" : "bg-[#a2d2ff]"} px-3 py-2 text-[10px] font-bold uppercase tracking-[0.1em]">${trait}</span>`).join("");
  noteNumber.textContent = String(currentNote + 1).padStart(2, "0");
});

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("is-visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll(".reveal").forEach((element) => revealObserver.observe(element));
