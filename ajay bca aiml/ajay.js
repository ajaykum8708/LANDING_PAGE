let students = [];
let editIndex = null;
let currentPhoto = "";
let currentSignature = "";
let isDrawing = false;

const defaultPhotos = [
  "https://i.pravatar.cc/160?img=11",
  "https://i.pravatar.cc/160?img=12",
  "https://i.pravatar.cc/160?img=13",
  "https://i.pravatar.cc/160?img=14",
  "https://i.pravatar.cc/160?img=15",
  "https://i.pravatar.cc/160?img=16",
  "https://i.pravatar.cc/160?img=17",
  "https://i.pravatar.cc/160?img=18",
  "https://i.pravatar.cc/160?img=19",
  "https://i.pravatar.cc/160?img=20"
];

const defaultNames = [
  "Aman Verma", "Riya Sharma", "Rahul Kumar", "Neha Singh", "Vikas Yadav",
  "Pooja Patel", "Sahil Khan", "Anjali Meena", "Karan Joshi", "Meera Gupta"
];

const defaultSignatures = [
  "https://upload.wikimedia.org/wikipedia/commons/3/3f/Barack_Obama_signature.svg",
  "https://upload.wikimedia.org/wikipedia/commons/9/99/Bill_Gates_signature.svg",
  "https://upload.wikimedia.org/wikipedia/commons/a/a0/Donald_Trump_signature.svg",
  "https://upload.wikimedia.org/wikipedia/commons/2/2c/Steve_Jobs_signature.svg"
];

function randomFrom(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function makeDemoStudents() {
  students = defaultNames.map((name, i) => ({
    id: Date.now() + i,
    name,
    email: `student${i + 1}@mail.com`,
    phone: `99999${10000 + i}`,
    location: ["Delhi", "Noida", "Gurugram", "Faridabad", "Palwal"][i % 5],
    dob: "2004-01-01",
    gender: ["Male", "Female"][i % 2],
    studentClass: ["BCA", "BCA AI/ML", "BSc CS", "MCA"][i % 4],
    photo: defaultPhotos[i % defaultPhotos.length],
    signature: defaultSignatures[i % defaultSignatures.length]
  }));
  saveToStorage();
}

function saveToStorage() {
  localStorage.setItem("students_dashboard", JSON.stringify(students));
}

function loadFromStorage() {
  const saved = localStorage.getItem("students_dashboard");
  if (saved) {
    students = JSON.parse(saved);
  } else {
    makeDemoStudents();
  }
}

function openAddModal() {
  editIndex = null;
  resetForm();
  document.getElementById("modalBackdrop").style.display = "flex";
}

function hideModal() {
  document.getElementById("modalBackdrop").style.display = "none";
}

function closeModal(e) {
  if (e.target.id === "modalBackdrop") {
    hideModal();
  }
}

function resetForm() {
  document.getElementById("name").value = "";
  document.getElementById("email").value = "";
  document.getElementById("location").value = "";
  document.getElementById("phone").value = "";
  document.getElementById("dob").value = "";
  document.getElementById("gender").value = "Male";
  document.getElementById("studentClass").value = "BCA";
  document.getElementById("photoInput").value = "";
  document.getElementById("previewPhoto").src = randomFrom(defaultPhotos);
  currentPhoto = "";
  clearSignature();
}

function renderStudents(list = students) {
  const wrap = document.getElementById("studentList");
  wrap.innerHTML = "";

  list.forEach((s, index) => {
    const row = document.createElement("div");
    row.className = "student-row";
    row.innerHTML = `
      <div class="student-info">
        <img src="${s.photo}" alt="${s.name}">
        <div>
          <p class="student-name">${s.name}</p>
          <p class="student-sub">${s.location}</p>
        </div>
      </div>
      <div>
        <div>${s.email}</div>
        <div class="student-sub">${s.gender} • ${s.dob || "-"}</div>
      </div>
      <div>${s.phone}</div>
      <div>${s.studentClass}</div>
      <div class="actions">
        <button class="btn btn-edit" onclick="editStudent(${students.indexOf(s)})">Edit</button>
        <button class="btn btn-danger" onclick="deleteStudent(${students.indexOf(s)})">Delete</button>
      </div>
    `;
    wrap.appendChild(row);
  });
}

function saveStudent() {
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const location = document.getElementById("location").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const dob = document.getElementById("dob").value;
  const gender = document.getElementById("gender").value;
  const studentClass = document.getElementById("studentClass").value;

  if (!name || !email || !location || !phone || !dob) {
    alert("Please fill all fields");
    return;
  }

  const photo =
    currentPhoto ||
    document.getElementById("previewPhoto").src ||
    randomFrom(defaultPhotos);

  const signature =
    currentSignature ||
    randomFrom(defaultSignatures);

  const student = {
    id: editIndex !== null ? students[editIndex].id : Date.now(),
    name,
    email,
    location,
    phone,
    dob,
    gender,
    studentClass,
    photo,
    signature
  };

  if (editIndex !== null) {
    students[editIndex] = student;
  } else {
    students.unshift(student);
  }

  saveToStorage();
  renderStudents();
  hideModal();
}

function editStudent(index) {
  const s = students[index];
  editIndex = index;

  document.getElementById("name").value = s.name;
  document.getElementById("email").value = s.email;
  document.getElementById("location").value = s.location;
  document.getElementById("phone").value = s.phone;
  document.getElementById("dob").value = s.dob || "";
  document.getElementById("gender").value = s.gender || "Male";
  document.getElementById("studentClass").value = s.studentClass || "BCA";
  document.getElementById("previewPhoto").src = s.photo || randomFrom(defaultPhotos);

  currentPhoto = s.photo || "";
  currentSignature = s.signature || "";
  clearSignature();

  document.getElementById("modalBackdrop").style.display = "flex";
}

function deleteStudent(index) {
  students.splice(index, 1);
  saveToStorage();
  renderStudents();
}

function clearSignature() {
  const canvas = document.getElementById("signaturePad");
  const ctx = canvas.getContext("2d");
  ctx.clearRect(0, 0, canvas.width, canvas.height);
}

function initSignaturePad() {
  const canvas = document.getElementById("signaturePad");
  const ctx = canvas.getContext("2d");
  let drawing = false;

  canvas.addEventListener("mousedown", () => {
    drawing = true;
    currentSignature = "";
    ctx.beginPath();
  });

  canvas.addEventListener("mouseup", () => {
    drawing = false;
    ctx.beginPath();
    currentSignature = canvas.toDataURL("image/png");
  });

  canvas.addEventListener("mouseleave", () => {
    drawing = false;
    ctx.beginPath();
  });

  canvas.addEventListener("mousemove", (e) => {
    if (!drawing) return;
    ctx.lineWidth = 2;
    ctx.lineCap = "round";
    ctx.lineTo(e.offsetX, e.offsetY);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(e.offsetX, e.offsetY);
  });
}

function bindPhotoInput() {
  const photoInput = document.getElementById("photoInput");
  const preview = document.getElementById("previewPhoto");

  photoInput.addEventListener("change", () => {
    const file = photoInput.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      currentPhoto = reader.result;
      preview.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}

function resetDemo() {
  makeDemoStudents();
  renderStudents();
}

function bindSearch() {
  const search = document.getElementById("searchInput");
  search.addEventListener("input", () => {
    const q = search.value.toLowerCase().trim();
    const filtered = students.filter(
      s =>
        s.name.toLowerCase().includes(q) ||
        s.email.toLowerCase().includes(q) ||
        s.phone.toLowerCase().includes(q) ||
        s.studentClass.toLowerCase().includes(q)
    );
    renderStudents(filtered);
  });
}

document.addEventListener("DOMContentLoaded", () => {
  loadFromStorage();
  initSignaturePad();
  bindPhotoInput();
  bindSearch();
  renderStudents();
});

window.openAddModal = openAddModal;
window.hideModal = hideModal;
window.closeModal = closeModal;
window.saveStudent = saveStudent;
window.editStudent = editStudent;
window.deleteStudent = deleteStudent;
window.resetDemo = resetDemo;
window.clearSignature = clearSignature;