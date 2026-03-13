// --- Constants & Data Structures ---
const EXERCISES_BY_PART = {
  chest: [
    "벤치 프레스 (Barbell Bench Press)", 
    "인클라인 덤벨 프레스 (Incline Dumbbell Press)", 
    "체스트 프레스 머신 (Chest Press Machine)", 
    "덤벨 플라이 (Dumbbell Fly)", 
    "푸쉬업 (Push Up)",
    "딥스 (Dips - Chest focus)",
    "케이블 크로스오버 (Cable Crossover)",
    "디클라인 벤치 프레스 (Decline Bench Press)",
    "펙 덱 플라이 (Pec Deck Fly)"
  ],
  back: [
    "데드리프트 (Deadlift)", 
    "렛 풀 다운 (Lat Pull Down)", 
    "시티드 로우 (Seated Row)", 
    "풀업 (Pull Up)", 
    "바벨 로우 (Barbell Row)",
    "원 암 덤벨 로우 (One Arm Dumbbell Row)",
    "티바 로우 (T-Bar Row)",
    "백 익스텐션 (Back Extension)",
    "풀오버 (Straight Arm Pull-over)"
  ],
  legs: [
    "스쿼트 (Squat)", 
    "레그 프레스 (Leg Press)", 
    "런지 (Lunge)", 
    "레그 익스텐션 (Leg Extension)", 
    "레그 컬 (Leg Curl)",
    "핵 스쿼트 (Hack Squat)",
    "카프 레이즈 (Calf Raise)",
    "스티프 레그 데드리프트 (Stiff Leg Deadlift)",
    "힙 어브덕션 (Hip Abduction)"
  ],
  shoulders: [
    "오버헤드 프레스 (Overhead Press)", 
    "사이드 레터럴 레이즈 (Side Lateral Raise)", 
    "프론트 레이즈 (Front Raise)", 
    "페이스 풀 (Face Pull)",
    "아놀드 프레스 (Arnold Press)",
    "업라이트 로우 (Upright Row)",
    "리어 델트 플라이 (Rear Delt Fly)",
    "슈러그 (Shrug)"
  ],
  arms: [
    "바벨 컬 (Barbell Curl)", 
    "덤벨 컬 (Dumbbell Curl)", 
    "트라이셉스 익스텐션 (Triceps Extension)", 
    "해머 컬 (Hammer Curl)", 
    "딥스 (Dips - Triceps focus)",
    "프리처 컬 (Preacher Curl)",
    "케이블 푸쉬다운 (Cable Pushdown)",
    "컨센트레이션 컬 (Concentration Curl)"
  ],
  core: [
    "플랭크 (Plank)", 
    "크런치 (Crunch)", 
    "레그 레이즈 (Leg Raise)", 
    "러시안 트위스트 (Russian Twist)",
    "마운틴 클라이머 (Mountain Climber)",
    "행잉 레그 레이즈 (Hanging Leg Raise)",
    "사이드 플랭크 (Side Plank)"
  ]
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

const workoutWeightInput = document.getElementById('workout-weight');
const workoutSetsInput = document.getElementById('workout-sets');
const workoutRepsInput = document.getElementById('workout-reps');

const dietForm = document.getElementById('diet-form');
const dietLog = document.getElementById('diet-log');
const totalCaloriesEl = document.getElementById('total-calories');
const totalCarbsEl = document.getElementById('total-carbs');
const totalProteinEl = document.getElementById('total-protein');
const totalFatEl = document.getElementById('total-fat');

const clearDataBtn = document.getElementById('clear-data-btn');

// Calendar Elements
const calendarTitle = document.getElementById('calendar-title');
const calendarDaysContainer = document.getElementById('calendar-days');
const prevMonthBtn = document.getElementById('prev-month');
const nextMonthBtn = document.getElementById('next-month');
const selectedDateText = document.getElementById('selected-date-text');

// --- State Management ---
let state = {
  workouts: [], // { id, date, part, exercise, weight, sets, reps }
  diets: []     // { id, date, name, calories, carbs, protein, fat }
};

let currentViewDate = new Date(); // Date being viewed in calendar
let selectedDate = formatDate(new Date()); // String YYYY-MM-DD

// --- Initialization ---
function init() {
  loadData();
  renderCalendar();
  updateSelectedDateUI();
  setupEventListeners();
}

// --- Helper Functions ---
function formatDate(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

// --- Event Listeners ---
function setupEventListeners() {
  // Calendar Navigation
  prevMonthBtn.addEventListener('click', () => {
    currentViewDate.setMonth(currentViewDate.getMonth() - 1);
    renderCalendar();
  });

  nextMonthBtn.addEventListener('click', () => {
    currentViewDate.setMonth(currentViewDate.getMonth() + 1);
    renderCalendar();
  });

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
    const weight = workoutWeightInput.value || 0;
    const sets = workoutSetsInput.value || 0;
    const reps = workoutRepsInput.value || 0;

    if (part && exercise) {
      state.workouts.push({ 
        id: Date.now(), 
        date: selectedDate,
        part, 
        exercise,
        weight,
        sets,
        reps
      });
      saveData();
      renderWorkouts();
      renderCalendar(); // To update dots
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
      date: selectedDate,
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
      renderCalendar();
    }
  });
}

// --- Calendar Logic ---
function renderCalendar() {
  calendarDaysContainer.innerHTML = '';
  const year = currentViewDate.getFullYear();
  const month = currentViewDate.getMonth();
  
  calendarTitle.textContent = `${year}년 ${month + 1}월`;

  const firstDay = new Date(year, month, 1).getDay();
  const lastDate = new Date(year, month + 1, 0).getDate();
  
  // Empty spaces for previous month
  for (let i = 0; i < firstDay; i++) {
    const div = document.createElement('div');
    div.classList.add('calendar-day', 'other-month');
    calendarDaysContainer.appendChild(div);
  }

  // Days of the month
  for (let d = 1; d <= lastDate; d++) {
    const dateStr = formatDate(new Date(year, month, d));
    const dayDiv = document.createElement('div');
    dayDiv.classList.add('calendar-day');
    dayDiv.textContent = d;

    if (dateStr === selectedDate) dayDiv.classList.add('selected');
    if (dateStr === formatDate(new Date())) dayDiv.classList.add('today');

    // Dot if there's a workout on this day
    const hasWorkout = state.workouts.some(w => w.date === dateStr);
    if (hasWorkout) {
      const dot = document.createElement('div');
      dot.classList.add('dot');
      dayDiv.appendChild(dot);
    }

    dayDiv.addEventListener('click', () => {
      selectedDate = dateStr;
      updateSelectedDateUI();
      renderCalendar();
      renderAll();
    });

    calendarDaysContainer.appendChild(dayDiv);
  }
}

function updateSelectedDateUI() {
  selectedDateText.textContent = selectedDate;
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
  const filtered = state.workouts.filter(w => w.date === selectedDate);
  
  if (filtered.length === 0) {
    workoutLog.innerHTML = '<li style="color: #999; justify-content: center;">기록된 운동이 없습니다.</li>';
    return;
  }

  filtered.forEach(item => {
    const li = document.createElement('li');
    li.innerHTML = `
      <div style="flex: 1;">
        <strong>[${KOREAN_PART_NAMES[item.part]}]</strong> ${item.exercise}
        <p style="font-size: 0.85rem; color: #636e72; margin-top: 4px;">
          ${item.weight}kg x ${item.sets}세트 (${item.reps}회)
        </p>
      </div>
      <button onclick="removeItem('workouts', ${item.id})" class="secondary-btn">삭제</button>
    `;
    workoutLog.appendChild(li);
  });
}

function renderDiets() {
  dietLog.innerHTML = '';
  const filtered = state.diets.filter(d => d.date === selectedDate);
  let totals = { cal: 0, carb: 0, prot: 0, fat: 0 };

  if (filtered.length === 0) {
    dietLog.innerHTML = '<li style="color: #999; justify-content: center;">기록된 식단이 없습니다.</li>';
  } else {
    filtered.forEach(item => {
      const li = document.createElement('li');
      li.innerHTML = `
        <div>
          <strong>${item.name}</strong>
          <p style="font-size: 0.8rem; color: #666;">${item.calories}kcal (탄:${item.carbs} 단:${item.protein} 지:${item.fat})</p>
        </div>
        <button onclick="removeItem('diets', ${item.id})" class="secondary-btn">삭제</button>
      `;
      dietLog.appendChild(li);

      totals.cal += item.calories;
      totals.carb += item.carbs;
      totals.prot += item.protein;
      totals.fat += item.fat;
    });
  }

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
  renderAll();
  if (type === 'workouts') renderCalendar(); // Refresh dots
};

// --- Storage ---
function saveData() {
  localStorage.setItem('healthcare_mate_advanced_data', JSON.stringify(state));
}

function loadData() {
  const saved = localStorage.getItem('healthcare_mate_advanced_data');
  if (saved) {
    state = JSON.parse(saved);
  }
}

// Run app
init();
