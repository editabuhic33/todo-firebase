import { initializeApp } from "https://www.gstatic.com/firebasejs/10.14.0/firebase-app.js";
import {
  getAuth, GoogleAuthProvider, FacebookAuthProvider,
  signInWithPopup, signOut, onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/10.14.0/firebase-auth.js";
import {
  getFirestore, collection, addDoc, deleteDoc, updateDoc, doc,
  query, orderBy, onSnapshot, serverTimestamp, getDocs, writeBatch
} from "https://www.gstatic.com/firebasejs/10.14.0/firebase-firestore.js";

// 1) ZAMIJENI svojim podacima iz Firebase konzole (Project settings → Your apps → Web app)
const firebaseConfig = {
  apiKey: "AIzaSyDCOeTisEOIsvRgTi3mOLMGUEqHL6OlOGE",
  authDomain: "projekt-fe9e4.firebaseapp.com",
  projectId: "projekt-fe9e4",
  storageBucket: "projekt-fe9e4.firebasestorage.app",
  messagingSenderId: "484554949300",
  appId: "1:484554949300:web:5d092fcaf03bb23f6e4de1",
  measurementId: "G-5HD3T45SX3"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

// --- Elementi ---
const $ = (id) => document.getElementById(id);
const loginView = $("login-view"), appView = $("app-view");
const userBox = $("user-box"), authError = $("auth-error");
const list = $("task-list"), empty = $("empty"), counter = $("counter");
const clearDoneBtn = $("clear-done");

let tasks = [];
let filter = "all";
let unsubscribe = null;
let tasksRef = null;

// --- Prijava / odjava ---
async function login(provider) {
  authError.textContent = "";
  try {
    await signInWithPopup(auth, provider);
  } catch (err) {
    if (err.code === "auth/popup-closed-by-user") return;
    authError.textContent = "Prijava nije uspjela: " + err.message;
  }
}
$("google-btn").addEventListener("click", () => login(new GoogleAuthProvider()));
$("facebook-btn").addEventListener("click", () => login(new FacebookAuthProvider()));
$("logout-btn").addEventListener("click", () => signOut(auth));

// --- Stanje prijave ---
onAuthStateChanged(auth, (user) => {
  if (user) {
    $("user-name").textContent = user.displayName || "Korisnik";
    $("user-email").textContent = user.email || "";
    $("user-photo").src = user.photoURL || "";
    userBox.hidden = false;
    loginView.hidden = true;
    appView.hidden = false;

    // Zadaci svakog korisnika su u: users/{uid}/tasks
    tasksRef = collection(db, "users", user.uid, "tasks");
    unsubscribe = onSnapshot(
      query(tasksRef, orderBy("createdAt", "desc")),
      (snap) => {
        tasks = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
        render();
      },
      (err) => { authError.textContent = "Greška pri čitanju podataka: " + err.message; }
    );
  } else {
    if (unsubscribe) unsubscribe();
    unsubscribe = null; tasksRef = null; tasks = [];
    userBox.hidden = true;
    appView.hidden = true;
    loginView.hidden = false;
    list.innerHTML = "";
  }
});

// --- CRUD ---
$("task-form").addEventListener("submit", async (e) => {
  e.preventDefault();
  const input = $("task-input");
  const text = input.value.trim();
  if (!text || !tasksRef) return;
  input.value = "";
  await addDoc(tasksRef, { text, done: false, createdAt: serverTimestamp() });
});

clearDoneBtn.addEventListener("click", async () => {
  const batch = writeBatch(db);
  tasks.filter((t) => t.done).forEach((t) => batch.delete(doc(tasksRef, t.id)));
  await batch.commit();
});

document.querySelectorAll(".filter").forEach((btn) =>
  btn.addEventListener("click", () => {
    filter = btn.dataset.filter;
    document.querySelectorAll(".filter").forEach((b) => b.classList.toggle("active", b === btn));
    render();
  })
);

// --- Prikaz ---
function render() {
  const visible = tasks.filter((t) =>
    filter === "all" ? true : filter === "done" ? t.done : !t.done
  );
  list.innerHTML = "";

  visible.forEach((t) => {
    const li = document.createElement("li");
    li.className = "task" + (t.done ? " done" : "");

    const cb = document.createElement("input");
    cb.type = "checkbox";
    cb.checked = t.done;
    cb.setAttribute("aria-label", "Označi kao završeno");
    cb.addEventListener("change", () => updateDoc(doc(tasksRef, t.id), { done: cb.checked }));

    const span = document.createElement("span");
    span.className = "text";
    span.textContent = t.text; // textContent sprječava XSS

    const del = document.createElement("button");
    del.className = "del";
    del.innerHTML = "&times;";
    del.setAttribute("aria-label", "Obriši zadatak");
    del.addEventListener("click", () => deleteDoc(doc(tasksRef, t.id)));

    li.append(cb, span, del);
    list.append(li);
  });

  const open = tasks.filter((t) => !t.done).length;
  const doneCount = tasks.length - open;
  counter.textContent = tasks.length ? `Preostalo: ${open} od ${tasks.length}` : "";
  empty.hidden = visible.length > 0;
  clearDoneBtn.hidden = doneCount === 0;
}
