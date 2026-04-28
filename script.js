//  NAVIGATION 

const navTitle = document.getElementById("navTitle");

const gpaBtnNav = document.getElementById("gpaBtnNav");
const cgpaBtnNav = document.getElementById("cgpaBtnNav");
const infoBtn = document.getElementById("infoBtn");

const gpaPage = document.getElementById("gpaPage");
const cgpaPage = document.getElementById("cgpaPage");
const infoPage = document.getElementById("infoPage");

function showPage(page) {
  // hide all
  gpaPage.classList.remove("active");
  cgpaPage.classList.remove("active");
  infoPage.classList.remove("active");

  if (page === "gpa") {
    gpaPage.classList.add("active");
    navTitle.textContent = "🎓 GPA Calculator";

    gpaBtnNav.style.display = "none";
    cgpaBtnNav.style.display = "inline-block";
    infoBtn.style.display = "inline-block";
  }

  if (page === "cgpa") {
    cgpaPage.classList.add("active");
    navTitle.textContent = "🎓 CGPA Calculator";

    cgpaBtnNav.style.display = "none";
    gpaBtnNav.style.display = "inline-block";
    infoBtn.style.display = "inline-block";
  }

  if (page === "info") {
    infoPage.classList.add("active");
    navTitle.textContent = "📘 Info";

    gpaBtnNav.style.display = "inline-block";
    cgpaBtnNav.style.display = "inline-block";
    infoBtn.style.display = "none";
  }
}

// button events
if (gpaBtnNav) gpaBtnNav.onclick = () => showPage("gpa");
if (cgpaBtnNav) cgpaBtnNav.onclick = () => showPage("cgpa");
if (infoBtn) infoBtn.onclick = () => showPage("info");

// default page
showPage("gpa");


//  GPA SECTION 

const addBtn = document.getElementById("addRowBtn");
const calculateBtn = document.getElementById("calculateBtn");
const result = document.getElementById("result");
const container = document.getElementById("rowsContainer");

// REMOVE ROW
if (container) {
  container.addEventListener("click", (e) => {
    const btn = e.target.closest(".removeBtn");
    if (!btn) return;

    if (container.querySelectorAll(".row").length === 1) {
      alert("At least one course is required");
      return;
    }

    btn.closest(".row").remove();
  });
}

// GRADE MAP
function getGradePoint(grade) {
  const map = {
    "A": 4.0, "A-": 3.7,
    "B+": 3.3, "B": 3.0, "B-": 2.7,
    "C+": 2.3, "C": 2.0, "C-": 1.7,
    "D+": 1.3, "D": 1.0, "F": 0.0
  };
  return map[grade] ?? null;
}

// ADD ROW
if (addBtn) {
  addBtn.addEventListener("click", () => {
    const row = document.createElement("div");
    row.className = "row";

    row.innerHTML = `
      <input type="text" placeholder="Course">
      <select>
        <option value="" disabled selected hidden> Grade</option>
        <option value="A">A</option>
        <option value="A-">A-</option>
        <option value="B+">B+</option>
        <option value="B">B</option>
        <option value="B-">B-</option>
        <option value="C+">C+</option>
        <option value="C">C</option>
        <option value="C-">C-</option>
        <option value="D+">D+</option>
        <option value="D">D</option>
        <option value="F">F</option>
      </select>
      <input type="number" placeholder="Credits">
      <button class="removeBtn">✕</button>
    `;

    container.appendChild(row);
  });
}

// DEFAULT ROWS (add 3 more)
if (container) {
  for (let i = 0; i < 3; i++) {
    const clone = container.querySelector(".row").cloneNode(true);
    clone.querySelectorAll("input").forEach(i => i.value = "");
    clone.querySelector("select").value = "";
    container.appendChild(clone);
  }
}

// CALCULATE GPA
if (calculateBtn) {
  calculateBtn.addEventListener("click", () => {
    let totalPoints = 0;
    let totalCredits = 0;

    document.querySelectorAll(".row").forEach(row => {
      const grade = row.querySelector("select").value;
      const credits = Number(row.querySelector("input[type='number']").value);

      const gp = getGradePoint(grade);

      if (gp === null || credits <= 0) return;

      totalPoints += gp * credits;
      totalCredits += credits;
    });

    if (totalCredits === 0) {
      result.innerText = "Enter valid data!";
      result.classList.add("error");
      result.classList.remove("valid");
      return;
    }

    const gpa = totalPoints / totalCredits;

    result.innerText = "Semester GPA: " + gpa.toFixed(2);
    result.classList.add("valid");
    result.classList.remove("error");
  });
}

// RESET GPA
const resetGpaBtn = document.getElementById("resetGpaBtn");

if (resetGpaBtn) {
  resetGpaBtn.addEventListener("click", () => {
    const rows = document.querySelectorAll(".row");

    const hasData = [...rows].some(row => {
      return row.querySelector("input").value ||
             row.querySelector("input[type='number']").value ||
             row.querySelector("select").value;
    });

    if (!hasData) return alert("Nothing to reset!");
    if (!confirm("Reset all GPA data?")) return;

    container.innerHTML = "";

    for (let i = 0; i < 4; i++) {
      addBtn.click();
    }

    result.innerText = "Semester GPA: 0.00";
    result.classList.remove("valid", "error");
  });
}


//  CGPA SECTION 

const cgpaBtn = document.getElementById("cgpaBtn");
const cgpaResult = document.getElementById("cgpaResult");

if (cgpaBtn) {
  cgpaBtn.addEventListener("click", () => {
    const prevCgpa = Number(document.getElementById("prevCgpa").value);
    const prevCredits = Number(document.getElementById("prevCredits").value);
    const newGpa = Number(document.getElementById("newGpa").value);
    const newCredits = Number(document.getElementById("newCredits").value);

    if (prevCgpa <= 0 || prevCredits <= 0 || newGpa <= 0 || newCredits <= 0) {
      cgpaResult.innerText = "Enter valid data!";
      cgpaResult.classList.add("error");
      return;
    }

    const totalPoints = (prevCgpa * prevCredits) + (newGpa * newCredits);
    const totalCredits = prevCredits + newCredits;

    const cgpa = totalPoints / totalCredits;

    cgpaResult.innerText = "CGPA: " + cgpa.toFixed(2);
    cgpaResult.classList.add("valid");
    cgpaResult.classList.remove("error");
  });
}

// RESET CGPA
const resetCgpaBtn = document.getElementById("resetCgpaBtn");

if (resetCgpaBtn) {
  resetCgpaBtn.addEventListener("click", () => {
    const inputs = [
      "prevCgpa",
      "prevCredits",
      "newGpa",
      "newCredits"
    ].map(id => document.getElementById(id));

    const hasData = inputs.some(input => input.value);

    if (!hasData) return alert("Nothing to reset!");
    if (!confirm("Reset all CGPA data?")) return;

    inputs.forEach(input => input.value = "");

    cgpaResult.innerText = "CGPA: 0.00";
    cgpaResult.classList.remove("valid", "error");
  });
}