const SELECTED_PET_KEY = "petnest_selected_pet";


const petsData = [
  { id: 1, name: "Milo", species: "Cat", age: "2 years" },
  { id: 2, name: "Luna", species: "Dog", age: "3 years" },
  { id: 3, name: "Oliver", species: "Cat", age: "1 year" },
  { id: 4, name: "Max", species: "Dog", age: "4 years" },
  { id: 5, name: "Bella", species: "Cat", age: "2 years" },
  { id: 6, name: "Charlie", species: "Dog", age: "2 years" }
];


function findPetByLabel(petLabel) {
  return petsData.find((pet) => petLabel.startsWith(`${pet.name} (`)) || null;
}

function initCatalogFilter() {
  const filterButtons = document.querySelectorAll("[data-filter]");
  const petCards = document.querySelectorAll(".pet-card");

  if (!filterButtons.length || !petCards.length) return;

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const selectedSpecies = button.getAttribute("data-filter");

      filterButtons.forEach((btn) => btn.classList.remove("is-active"));
      button.classList.add("is-active");

      petCards.forEach((card) => {
        const cardSpecies = card.getAttribute("data-species");
        const shouldShow = selectedSpecies === "all" || cardSpecies === selectedSpecies;
        card.classList.toggle("is-hidden", !shouldShow);
      });
    });
  });
}


function initAdoptButtons() {
  const adoptButtons = document.querySelectorAll(".adopt-btn");
  if (!adoptButtons.length) return;

  adoptButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const card = button.closest(".pet-card");
      if (!card) return;

      const rawLabel = card.getAttribute("data-pet-label") || "";
      const matchedPet = findPetByLabel(rawLabel);

      const formattedLabel = matchedPet
        ? `${matchedPet.name} (${matchedPet.species}, ${matchedPet.age})`
        : rawLabel;

      if (formattedLabel) {
        localStorage.setItem(SELECTED_PET_KEY, formattedLabel);
      }

      window.location.href = "contact.html";
    });
  });
}


function initFaqAccordion() {
  const triggers = document.querySelectorAll(".faq-trigger");
  if (!triggers.length) return;

  triggers.forEach((trigger) => {
    trigger.addEventListener("click", () => {
      const isExpanded = trigger.getAttribute("aria-expanded") === "true";
      const panel = trigger.nextElementSibling;
      const icon = trigger.querySelector("span[aria-hidden='true']");

      trigger.setAttribute("aria-expanded", String(!isExpanded));
      if (panel) {
        panel.hidden = isExpanded;
      }
      if (icon) {
        icon.textContent = isExpanded ? "+" : "−";
      }
    });
  });
}



const SAVED_NOTES_KEY = "petnest_saved_notes";

function findPetByLabel(petLabel) {
  return petsData.find((pet) => petLabel.startsWith(`${pet.name} (`)) || null;
}

function loadSavedNotes() {
  try {
    const raw = localStorage.getItem(SAVED_NOTES_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveNotesList(notes) {
  localStorage.setItem(SAVED_NOTES_KEY, JSON.stringify(notes));
}

function initCatalogFilter() {
  const filterButtons = document.querySelectorAll("[data-filter]");
  const petCards = document.querySelectorAll(".pet-card");

  if (!filterButtons.length || !petCards.length) return;

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const selectedSpecies = button.getAttribute("data-filter");

      filterButtons.forEach((btn) => btn.classList.remove("is-active"));
      button.classList.add("is-active");

      petCards.forEach((card) => {
        const cardSpecies = card.getAttribute("data-species");
        const shouldShow = selectedSpecies === "all" || cardSpecies === selectedSpecies;
        card.classList.toggle("is-hidden", !shouldShow);
      });
    });
  });
}

function initAdoptButtons() {
  const adoptButtons = document.querySelectorAll(".adopt-btn");
  if (!adoptButtons.length) return;

  adoptButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const card = button.closest(".pet-card");
      if (!card) return;

      const rawLabel = card.getAttribute("data-pet-label") || "";
      const matchedPet = findPetByLabel(rawLabel);

      const formattedLabel = matchedPet
        ? `${matchedPet.name} (${matchedPet.species}, ${matchedPet.age})`
        : rawLabel;

      if (formattedLabel) {
        localStorage.setItem(SELECTED_PET_KEY, formattedLabel);
      }

      window.location.href = "contact.html";
    });
  });
}

function initFaqAccordion() {
  const triggers = document.querySelectorAll(".faq-trigger");
  if (!triggers.length) return;

  triggers.forEach((trigger) => {
    trigger.addEventListener("click", () => {
      const isExpanded = trigger.getAttribute("aria-expanded") === "true";
      const panel = trigger.nextElementSibling;
      const icon = trigger.querySelector("span[aria-hidden='true']");

      trigger.setAttribute("aria-expanded", String(!isExpanded));
      if (panel) {
        panel.hidden = isExpanded;
      }
      if (icon) {
        icon.textContent = isExpanded ? "+" : "−";
      }
    });
  });
}

function initContactForm() {
  const form = document.getElementById("contact-form");
  if (!form) return;

  const nameInput = document.getElementById("full-name");
  const emailInput = document.getElementById("email");
  const phoneInput = document.getElementById("phone");
  const reasonSelect = document.getElementById("reason");
  const preferencesInput = document.getElementById("preferences");
  const successBox = document.getElementById("form-success");
  const notesListEl = document.getElementById("saved-notes-list");
  const clearNotesBtn = document.getElementById("clear-notes-btn");

  const nameError = document.getElementById("name-error");
  const emailError = document.getElementById("email-error");
  const reasonError = document.getElementById("reason-error");

  let savedNotes = loadSavedNotes();

  function renderNotes() {
    if (!notesListEl) return;
    notesListEl.innerHTML = "";

    if (!savedNotes.length) {
      const emptyItem = document.createElement("li");
      emptyItem.className = "note-empty";
      emptyItem.textContent = "No saved requests yet. Submit the form above to store a note.";
      notesListEl.appendChild(emptyItem);
      if (clearNotesBtn) clearNotesBtn.disabled = true;
      return;
    }

    if (clearNotesBtn) clearNotesBtn.disabled = false;

    savedNotes.forEach((note) => {
      const li = document.createElement("li");
      li.className = "note-card";

      const top = document.createElement("div");
      top.className = "note-top";

      const title = document.createElement("strong");
      title.textContent = `${note.name} — ${note.reason}`;

      const dateSpan = document.createElement("span");
      dateSpan.className = "note-date";
      dateSpan.textContent = note.createdAt;

      top.append(title, dateSpan);

      const meta = document.createElement("p");
      meta.className = "note-meta";
      meta.textContent = note.phone ? `${note.email} · ${note.phone}` : note.email;

      const body = document.createElement("p");
      body.className = "note-body";
      body.textContent = note.preferences || "No extra preferences provided.";

      const deleteBtn = document.createElement("button");
      deleteBtn.type = "button";
      deleteBtn.className = "btn btn-outline btn-sm";
      deleteBtn.textContent = "Delete";
      deleteBtn.addEventListener("click", () => {
        savedNotes = savedNotes.filter((item) => item.id !== note.id);
        saveNotesList(savedNotes);
        renderNotes();
      });

      li.append(top, meta, body, deleteBtn);
      notesListEl.appendChild(li);
    });
  }

  const savedPet = localStorage.getItem(SELECTED_PET_KEY);
  if (savedPet) {
    if (preferencesInput && !preferencesInput.value.trim()) {
      preferencesInput.value = `Selected pet: ${savedPet}`;
    }
    if (reasonSelect && !reasonSelect.value) {
      reasonSelect.value = "Adopt a pet";
    }
  }

  function isValidEmail(value) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
  }

  if (clearNotesBtn) {
    clearNotesBtn.addEventListener("click", () => {
      savedNotes = [];
      saveNotesList(savedNotes);
      renderNotes();
    });
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    let isValid = true;

    if (nameError) nameError.textContent = "";
    if (emailError) emailError.textContent = "";
    if (reasonError) reasonError.textContent = "";
    if (successBox) successBox.hidden = true;

    if (!nameInput || !nameInput.value.trim()) {
      if (nameError) nameError.textContent = "Please enter your name.";
      isValid = false;
    }

    if (!emailInput || !emailInput.value.trim()) {
      if (emailError) emailError.textContent = "Please enter your email address.";
      isValid = false;
    } else if (!isValidEmail(emailInput.value)) {
      if (emailError) emailError.textContent = "Please enter a valid email (e.g., name@example.com).";
      isValid = false;
    }

    if (!reasonSelect || !reasonSelect.value) {
      if (reasonError) reasonError.textContent = "Please choose a reason.";
      isValid = false;
    }

    if (!isValid) return;

    const newNote = {
      id: Date.now(),
      name: nameInput.value.trim(),
      email: emailInput.value.trim(),
      phone: phoneInput ? phoneInput.value.trim() : "",
      reason: reasonSelect.value,
      preferences: preferencesInput ? preferencesInput.value.trim() : "",
      createdAt: new Date().toLocaleString()
    };

    savedNotes.unshift(newNote);
    saveNotesList(savedNotes);
    renderNotes();

    localStorage.removeItem(SELECTED_PET_KEY);
    form.reset();
    if (successBox) {
      successBox.hidden = false;
    }
  });

  renderNotes();
}

document.addEventListener("DOMContentLoaded", () => {
  initCatalogFilter();
  initAdoptButtons();
  initFaqAccordion();
  initContactForm();
});