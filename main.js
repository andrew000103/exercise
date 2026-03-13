// --- Constants & Data Structures ---
const EXERCISES_BY_PART = {
  chest: ["벤치 프레스", "인클라인 덤벨 프레스", "체스트 프레스 머신", "덤벨 플라이", "푸쉬업"],
  back: ["데드리프트", "렛 풀 다운", "시티드 로우", "풀업", "바벨 로우"],
  legs: ["스쿼트", "레그 프레스", "런지", "레그 익스텐션", "레그 컬"],
  shoulders: ["오버헤드 프레스", "사이드 레터럴 레이즈", "프론트 레이즈", "페이스 풀"],
  arms: ["바벨 컬", "덤벨 컬", "트라이셉스 익스텐션", "해머 컬", "딥스"],
  core: ["플랭크", "크런치", "레그 레이즈", "러시안 트위스트"]
};

const KOREAN_PART_NAMES = {
  chest: "가슴",
  back: "등",
  legs: "하체",
  shoulders: "어깨",
  arms: "팔",
  core: "코어"
};

// --- DOM Elements ---
const bodyPartSelect = document.getElementById('body-part');
const exerciseContainer = document.getElementById('exercise-list-container');
const exerciseSelect = document.getElementById('exercise-select');
const addWorkoutBtn = document.getElementById('add-workout-btn');
const workoutLog = document.getElementById('workout-log');

const dietForm = document.getElementById('diet-form');
const dietLog = document.getElementById('diet-log');
const totalCaloriesEl = document.getElementById('total-calories');
const totalCarbsEl = document.getElementById('total-carbs');
const totalProteinEl = document.getElementById('total-protein');
const totalFatEl = document.getElementById('total-fat');

const clearDataBtn = document.getElementById('clear-data-btn');

// --- State Management ---
let state = {
  workouts: [],
  diets: []
};

// --- Initialization ---
function init() {
  loadData();
  renderAll();
  setupEventListeners();
}

// --- Event Listeners ---
function setupEventListeners() {
  // Workout Logic
  bodyPartSelect.addEventListener('change', (e) => {
    const part = e.target.value;
    if (part) {
      updateExerciseOptions(part);
      exerciseContainer.classList.remove('hidden');
    } else {
      exerciseContainer.classList.add('hidden');
    }
  });

  addWorkoutBtn.addEventListener('click', () => {
    const part = bodyPartSelect.value;
    const exercise = exerciseSelect.value;
    if (part && exercise) {
      state.workouts.push({ id: Date.now(), part, exercise });
      saveData();
      renderWorkouts();
    }
  });

  // Diet Logic
  dietForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const foodName = document.getElementById('food-name').value;
    const calories = Number(document.getElementById('calories').value);
    const carbs = Number(document.getElementById('carbs').value);
    const protein = Number(document.getElementById('protein').value);
    const fat = Number(document.getElementById('fat').value);

    state.diets.push({
      id: Date.now(),
      name: foodName,
      calories,
      carbs,
      protein,
      fat
    });

    saveData();
    renderDiets();
    dietForm.reset();
  });

  // Clear Data
  clearDataBtn.addEventListener('click', () => {
    if (confirm('모든 기록을 삭제하시겠습니까?')) {
      state = { workouts: [], diets: [] };
      saveData();
      renderAll();
    }
  });
}

// --- Logic & Rendering ---
function updateExerciseOptions(part) {
  exerciseSelect.innerHTML = '';
  EXERCISES_BY_PART[part].forEach(ex => {
    const option = document.createElement('option');
    option.value = ex;
    option.textContent = ex;
    exerciseSelect.appendChild(option);
  });
}

function renderWorkouts() {
  workoutLog.innerHTML = '';
  state.workouts.forEach(item => {
    const li = document.createElement('li');
    li.innerHTML = `
      <span><strong>[${KOREAN_PART_NAMES[item.part]}]</strong> ${item.exercise}</span>
      <button onclick="removeItem('workouts', ${item.id})" class="secondary-btn" style="padding: 4px 8px; font-size: 0.8rem;">삭제</button>
    `;
    workoutLog.appendChild(li);
  });
}

function renderDiets() {
  dietLog.innerHTML = '';
  let totals = { cal: 0, carb: 0, prot: 0, fat: 0 };

  state.diets.forEach(item => {
    const li = document.createElement('li');
    li.innerHTML = `
      <div>
        <strong>${item.name}</strong>
        <p style="font-size: 0.8rem; color: #666;">${item.calories}kcal (탄:${item.carbs} 단:${item.protein} 지:${item.fat})</p>
      </div>
      <button onclick="removeItem('diets', ${item.id})" class="secondary-btn" style="padding: 4px 8px; font-size: 0.8rem;">삭제</button>
    `;
    dietLog.appendChild(li);

    totals.cal += item.calories;
    totals.carb += item.carbs;
    totals.prot += item.protein;
    totals.fat += item.fat;
  });

  totalCaloriesEl.textContent = totals.cal;
  totalCarbsEl.textContent = totals.carb;
  totalProteinEl.textContent = totals.prot;
  totalFatEl.textContent = totals.fat;
}

function renderAll() {
  renderWorkouts();
  renderDiets();
}

// Global removal function
window.removeItem = (type, id) => {
  state[type] = state[type].filter(item => item.id !== id);
  saveData();
  if (type === 'workouts') renderWorkouts();
  else renderDiets();
};

// --- Storage ---
function saveData() {
  localStorage.setItem('healthcare_mate_data', JSON.stringify(state));
}

function loadData() {
  const saved = localStorage.getItem('healthcare_mate_data');
  if (saved) {
    state = JSON.parse(saved);
  }
}

// Run app
init();
