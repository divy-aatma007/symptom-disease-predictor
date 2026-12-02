const symptomGrid = document.getElementById("symptomGrid");
const searchInput = document.getElementById("searchInput");
const clearBtn = document.getElementById("clearBtn");
const symptomForm = document.getElementById("symptomForm");
const selectedBar = document.getElementById("selectedBar");
const selectedCount = document.getElementById("selectedCount");
const selectedTags = document.getElementById("selectedTags");
const resultsSection = document.getElementById("resultsSection");
const resultsList = document.getElementById("resultsList");

// Extract unique sorted list of all symptoms from data.js
const allSymptoms = Array.from(
  new Set(DISEASES.flatMap((disease) => disease.symptoms))
).sort();

const selectedSymptoms = new Set();

function formatLabel(text) {
  return text.charAt(0).toUpperCase() + text.slice(1);
}

function renderSymptomCheckboxes(filterText = "") {
  const query = filterText.trim().toLowerCase();
  symptomGrid.innerHTML = "";

  const filtered = allSymptoms.filter((symptom) =>
    symptom.toLowerCase().includes(query)
  );

  if (filtered.length === 0) {
    symptomGrid.innerHTML = "<p style='padding: 8px; color: #666;'>No matching symptoms found.</p>";
    return;
  }

  filtered.forEach((symptom) => {
    const label = document.createElement("label");
    label.className = "symptom-item";

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.value = symptom;
    checkbox.checked = selectedSymptoms.has(symptom);

    checkbox.addEventListener("change", () => {
      if (checkbox.checked) {
        selectedSymptoms.add(symptom);
      } else {
        selectedSymptoms.delete(symptom);
      }
      updateSelectedBar();
    });

    const span = document.createElement("span");
    span.textContent = formatLabel(symptom);

    label.appendChild(checkbox);
    label.appendChild(span);
    symptomGrid.appendChild(label);
  });
}

function updateSelectedBar() {
  selectedCount.textContent = selectedSymptoms.size;

  if (selectedSymptoms.size === 0) {
    selectedBar.classList.add("hidden");
    selectedTags.innerHTML = "";
    return;
  }

  selectedBar.classList.remove("hidden");
  selectedTags.innerHTML = "";

  selectedSymptoms.forEach((symptom) => {
    const tag = document.createElement("span");
    tag.className = "tag";
    tag.textContent = formatLabel(symptom);

    const removeBtn = document.createElement("button");
    removeBtn.type = "button";
    removeBtn.textContent = "×";
    removeBtn.title = "Remove symptom";
    removeBtn.addEventListener("click", () => {
      selectedSymptoms.delete(symptom);
      updateSelectedBar();
      renderSymptomCheckboxes(searchInput.value);
    });

    tag.appendChild(removeBtn);
    selectedTags.appendChild(tag);
  });
}

function predictConditions() {
  if (selectedSymptoms.size === 0) {
    alert("Please select at least one symptom first.");
    return;
  }

  const userList = Array.from(selectedSymptoms);
  const scored = [];

  DISEASES.forEach((disease) => {
    const matched = disease.symptoms.filter((s) => selectedSymptoms.has(s));

    if (matched.length > 0) {
      // Score combines coverage of disease symptoms and coverage of user's selected symptoms
      const diseaseCoverage = matched.length / disease.symptoms.length;
      const userCoverage = matched.length / userList.length;
      const score = Math.round(((diseaseCoverage * 0.6) + (userCoverage * 0.4)) * 100);

      scored.push({
        ...disease,
        matched,
        score
      });
    }
  });

  scored.sort((a, b) => b.score - a.score || b.matched.length - a.matched.length);
  renderResults(scored);
}

function renderResults(matches) {
  resultsSection.classList.remove("hidden");
  resultsList.innerHTML = "";

  if (matches.length === 0) {
    resultsList.innerHTML = "<p>No matching conditions found in the database.</p>";
    return;
  }

  matches.slice(0, 5).forEach((item) => {
    const card = document.createElement("div");
    card.className = "result-item";

    const matchedText = item.matched.map(formatLabel).join(", ");

    card.innerHTML = `
      <div class="result-header">
        <span class="result-title">${item.name}</span>
        <span class="match-badge">${item.score}% Match (${item.matched.length}/${item.symptoms.length} symptoms)</span>
      </div>
      <p class="result-desc">${item.description}</p>
      <div class="result-meta">
        <p><strong>Matched Symptoms:</strong> ${matchedText}</p>
        <p><strong>General Guidance:</strong> ${item.advice}</p>
      </div>
    `;

    resultsList.appendChild(card);
  });

  resultsSection.scrollIntoView({ behavior: "smooth" });
}

searchInput.addEventListener("input", (e) => {
  renderSymptomCheckboxes(e.target.value);
});

clearBtn.addEventListener("click", () => {
  selectedSymptoms.clear();
  searchInput.value = "";
  updateSelectedBar();
  renderSymptomCheckboxes();
  resultsSection.classList.add("hidden");
});

symptomForm.addEventListener("submit", (e) => {
  e.preventDefault();
  predictConditions();
});

// Initial render
renderSymptomCheckboxes();
