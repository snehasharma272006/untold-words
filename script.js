import { db } from "./firebase.js";
import {
  collection,
  addDoc,
  getDocs,
  query,
  orderBy
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

const form = document.getElementById("noteForm");
const notesContainer = document.getElementById("notesContainer");

const recipientInput = document.getElementById("recipient");
const hintInput = document.getElementById("hint");
const songInput = document.getElementById("song");
const messageInput = document.getElementById("message");
const passInput = document.getElementById("pass");

const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");
const searchStatus = document.getElementById("searchStatus");

const notesRef = collection(db, "notes");

// 🎵 Validate YouTube or Spotify URL
function isValidSongURL(url) {
  try {
    const parsed = new URL(url);

    const hostname = parsed.hostname.toLowerCase();

    return (
      hostname.includes("youtube.com") ||
      hostname.includes("youtu.be") ||
      hostname.includes("spotify.com")
    );
  } catch {
    return false;
  }
}

// Load notes
window.addEventListener("DOMContentLoaded", fetchNotes);

// Submit note
form.addEventListener("submit", async (e) => {
  e.preventDefault();

  if (!isValidSongURL(songInput.value.trim())) {
    alert("Please enter a valid YouTube or Spotify link.");
    return;
  }

  const noteData = {
    recipient: recipientInput.value.trim(),
    hint: hintInput.value.trim(),
    song: songInput.value.trim(),
    message: messageInput.value.trim(),
    pass: passInput.value.trim()
  };

  await addDoc(notesRef, noteData);
  form.reset();

  appendNoteToDOM(noteData);
});

// Append note
import { db } from "./firebase.js";
import {
  collection,
  addDoc,
  getDocs,
  query,
  orderBy
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

const form = document.getElementById("noteForm");
const notesContainer = document.getElementById("notesContainer");

const recipientInput = document.getElementById("recipient");
const hintInput = document.getElementById("hint");
const songInput = document.getElementById("song");
const messageInput = document.getElementById("message");
const passInput = document.getElementById("pass");

const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");
const searchStatus = document.getElementById("searchStatus");

const notesRef = collection(db, "notes");

// 🎵 Validate YouTube or Spotify URL
function isValidSongURL(url) {
  try {
    const parsed = new URL(url);

    const hostname = parsed.hostname.toLowerCase();

    return (
      hostname.includes("youtube.com") ||
      hostname.includes("youtu.be") ||
      hostname.includes("spotify.com")
    );
  } catch {
    return false;
  }
}

// Load notes
window.addEventListener("DOMContentLoaded", fetchNotes);

// Submit note
form.addEventListener("submit", async (e) => {
  e.preventDefault();

  if (!isValidSongURL(songInput.value.trim())) {
    alert("Please enter a valid YouTube or Spotify link.");
    return;
  }

  const noteData = {
    recipient: recipientInput.value.trim(),
    hint: hintInput.value.trim(),
    song: songInput.value.trim(),
    message: messageInput.value.trim(),
    pass: passInput.value.trim()
  };

  await addDoc(notesRef, noteData);
  form.reset();

  appendNoteToDOM(noteData);
});

// Append note
function appendNoteToDOM(note) {
  const card = document.createElement("div");
  card.className = "note-card";

  card.innerHTML = `
    <h3>For: ${note.recipient}</h3>
    <p class="hint-label">${note.hint}</p>
    <p class="status-text"></p>
    <p class="message hidden">${note.message}</p>
    <input type="password" placeholder="Enter passcode" />
    <button class="unlock-btn">Unlock</button>
    <a class="song" href="${note.song}" target="_blank" rel="noopener noreferrer">
      🎵 Play song
    </a>
  `;

  const input = card.querySelector("input");
  const button = card.querySelector(".unlock-btn");
  const message = card.querySelector(".message");
  const statusText = card.querySelector(".status-text");

  button.addEventListener("click", () => {
    const enteredPass = input.value.trim().toLowerCase();
    const storedPass = note.pass.trim().toLowerCase();

    if (enteredPass === storedPass) {
      statusText.textContent = "Message was meant for you!";
      statusText.style.opacity = "0.7";
      message.classList.remove("hidden");
      input.remove();
      button.remove();
    } else {
      statusText.textContent = "If it feels close, try again.";
      statusText.style.opacity = "0.6";
    }
  });

  notesContainer.appendChild(card);
}

// Fetch notes
async function fetchNotes() {
  const q = query(notesRef, orderBy("recipient"));
  const snapshot = await getDocs(q);

  notesContainer.innerHTML = "";

  snapshot.forEach((doc) => {
    appendNoteToDOM(doc.data());
  });
}

// Search
searchBtn.addEventListener("click", () => {
  const queryText = searchInput.value.trim().toLowerCase();
  const notes = document.querySelectorAll(".note-card");

  let found = 0;

  form.style.display = "none";

  notes.forEach((card) => {
    const recipient = card
      .querySelector("h3")
      .textContent.replace("For:", "")
      .trim()
      .toLowerCase();

    if (recipient === queryText) {
      card.style.display = "block";
      found++;
    } else {
      card.style.display = "none";
    }
  });

  if (found === 0) {
    notesContainer.innerHTML = `
      <div class="note-card">
        <p class="hint-label">
          Sorry… no messages have been found for you.
        </p>
      </div>
    `;
  }
  function appendNoteToDOM(note) {
  const card = document.createElement("div");
  card.className = "note-card";

  card.innerHTML = `
    <div class="card-heading">
      <span class="seal" aria-hidden="true"></span>
      <span class="card-heading-text">For ${note.recipient}</span>
    </div>
    <p class="hint-label">${note.hint}</p>
    <p class="status-text"></p>
    <p class="message hidden">${note.message}</p>
    <label class="field-label" for="unlock-${Math.random()}">Passcode</label>
    <input type="password" placeholder="Enter passcode" />
    <button class="unlock-btn">Unlock</button>
    <a class="song" href="${note.song}" target="_blank" rel="noopener noreferrer">
      🎵 Play song
    </a>
  `;

  const input = card.querySelector("input");
  const button = card.querySelector(".unlock-btn");
  const message = card.querySelector(".message");
  const statusText = card.querySelector(".status-text");
  const seal = card.querySelector(".seal");

  button.addEventListener("click", () => {
    const enteredPass = input.value.trim().toLowerCase();
    const storedPass = note.pass.trim().toLowerCase();

    if (enteredPass === storedPass) {
      seal.classList.add("is-breaking");
      statusText.textContent = "Message was meant for you!";
      statusText.style.opacity = "0.7";

      setTimeout(() => {
        message.classList.remove("hidden");
        message.classList.add("revealing");
        input.remove();
        button.remove();
      }, 350);
    } else {
      statusText.textContent = "If it feels close, try again.";
      statusText.style.opacity = "0.6";
      card.classList.add("is-shaking");
      setTimeout(() => card.classList.remove("is-shaking"), 400);
    }
  });

  notesContainer.appendChild(card);
}
});

// Fetch notes
async function fetchNotes() {
  const q = query(notesRef, orderBy("recipient"));
  const snapshot = await getDocs(q);

  notesContainer.innerHTML = "";

  snapshot.forEach((doc) => {
    appendNoteToDOM(doc.data());
  });
}

// Search
searchBtn.addEventListener("click", () => {
  const queryText = searchInput.value.trim().toLowerCase();
  const notes = document.querySelectorAll(".note-card");

  let found = 0;

  form.style.display = "none";

  notes.forEach((card) => {
    const recipient = card
      .querySelector("h3")
      .textContent.replace("For:", "")
      .trim()
      .toLowerCase();

    if (recipient === queryText) {
      card.style.display = "block";
      found++;
    } else {
      card.style.display = "none";
    }
  });

  if (found === 0) {
    notesContainer.innerHTML = `
      <div class="note-card">
        <p class="hint-label">
          Sorry… no messages have been found for you.
        </p>
      </div>
    `;
  }
  
});