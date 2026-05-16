// Глобальные переменные
let currentUserData = {};
let workoutPlan = {};
let nutritionPlan = {};
let completedWorkouts = [];
let currentDay = "";
let currentExerciseTimers = {};

// Словарь соответствия упражнений и GIF-файлов
const exerciseAnimations = {
    "Прыжки джампинг джек": "jumping_jacks.gif",
    "Бег на месте": "running_in_place.gif",
    "Прыжки отбрасывая ноги вперед": "jump_rope.gif",
    "Берпи": "burpees.gif",
    "Высокоинтенсивные прыжки": "high_intensity_jumps.gif",
    "Приседания": "squats.gif",
    "Выпады с весом": "functional_lunges.gif",
    "Ягодичный мостик": "glute_bridge.gif",
    "Отжимания": "pushups.gif",
    "Планка": "plank.gif",
    "Скручивания": "crunches.gif",
    "Подъем ног лежа": "leg_raises.gif",
    "Альпинист": "mountain_climbers.gif",
    "Приседания с выпрыгиванием": "jump_squats.gif",
    "Берпи с отжиманием": "burpees_with_pushup.gif",
    "Боковая планка": "side_plank.gif",
    "Выпады с прыжком": "jumping_lunges.gif",
    "Русские скручивания": "russian_twists.gif",
    "Отжимания форма треугольника": "pushups_variations.gif",
    "Приседания с собственным весом/отягощением": "weighted_squats.gif",
    "Подтягивания": "pullups.gif",
    "Выпады с гантелями/бутылками": "weighted_lunges.gif",
    "Ягодичный мостик с поднятой ногой": "weighted_glute_bridge.gif",
    "Отжимания на брусьях/стульях": "dips.gif",
    "Подъемы на бицепс с весом": "bicep_curls.gif",
    "Тяга в наклоне": "bent_over_rows.gif",
    "Махи руками с резинкой": "band_pull_aparts.gif",
    "Балгарские выпады": "pistol_squats.gif",
    "Разгибания рук с весом": "tricep_extensions.gif",
    "Прыжки с выпадами": "calf_raises.gif",
    "Боковые подъемы ногой и туловищем": "lateral_raises.gif",
    "Сведения рук перед собой": "front_raises.gif",
    "Гиперэкстензия на полу": "hyperextensions.gif",
    "Отжимания с переменной рук": "paused_pushups.gif",
    "Приседания с прыжком": "jump_squats.gif",
    "Подъемы ног и рук с весом": "leg_raises.gif",
    "Планка с вытягивание рук и ног": "plank_shoulder_taps.gif",
    "Приседания с собственным весом": "functional_squats.gif",
    "Выпады": "functional_lunges.gif",
    "Отжимания на коленях": "functional_pushups.gif",
    "Планка + скручивание": "functional_plank.gif",
    "Подъемы корпуса": "functional_crunches.gif",
    "Скандинавская ходьба": "running_in_place.gif",
    "Скакалка": "jump_rope.gif",
    "Махи ногами лежа боком": "dance_aerobics.gif",
    "Интервальные прыжки": "interval_jumps.gif",
    "Сурья Намаскар": "sun_salutation.gif",
    "Поза воина": "warrior_pose.gif",
    "Наклоны вперед стоя": "forward_bend.gif",
    "Растяжка ног сидя": "seated_stretch.gif",
    "Поза кошки": "back_stretch.gif",
    "Поза дерева": "tree_pose.gif",
    "Поза стула": "chair_pose.gif",
    "Наклон вперед сидя": "side_plank.gif",
    "Подъемы на носки с балансом": "calf_raises_balance.gif"
};

// Функция для получения пути к анимации
function getAnimationPath(exerciseName) {
    const cleanName = exerciseName.replace(/\n/g, ' ').trim();
    const gifFile = exerciseAnimations[cleanName];
    
    if (gifFile) {
        return `/static/animations/${gifFile}`;
    }
    return null;
}

// Функция для создания плейсхолдера с эмодзи
function getPlaceholderEmoji(exerciseName) {
    const emojis = {
        "Прыжки джампинг джек": "💃",
        "Бег на месте": "🏃",
        "Скакалка": "🔄",
        "Берпи": "🔥",
        "Высокоинтенсивные прыжки": "⚡",
        "Приседания": "🦵",
        "Выпады": "🚶",
        "Ягодичный мостик": "🍑",
        "Отжимания": "💪",
        "Планка": "🧘",
        "Скручивания": "🌀",
        "Подъем ног лежа": "🦵",
        "Альпинист": "⛰️",
        "Приседания с выпрыгиванием": "🚀",
        "Берпи с отжиманием": "💥",
        "Боковая планка": "⚖️",
        "Выпады с прыжком": "🎯",
        "Русские скручивания": "🔄",
        "Отжимания форма треугольника": "💪",
        "Подтягивания": "⬆️",
        "Выпады с гантелями/бутылками": "🏋️",
        "Ягодичный мостик с поднятой ногой": "🍑",
        "Отжимания на брусьях/стульях": "📊",
        "Подъемы на бицепс с весом": "💪",
        "Тяга в наклоне": "🎯",
        "Махи руками с резинкой": "🔄",
        "Балгарские выпады": "🔫",
        "Разгибания рук с весом": "💥",
        "Прыжки с выпадами": "👣",
        "Боковые подъемы ногой и туловищем": "↔️",
        "Сведения рук перед собой": "🤝",
        "Гиперэкстензия на полу": "📈",
        "Отжимания с переменной рук": "⏸️",
        "Приседания с прыжком": "🚀",
        "Подъемы ног и рук с весом": "🦵",
        "Планка с вытягивание рук и ног": "👐",
        "Приседания с собственным весом": "🦵",
        "Отжимания на коленях": "💪",
        "Планка + скручивание": "🧘",
        "Подъемы корпуса": "🌀",
        "Скандинавская ходьба": "🏃",
        "Махи ногами лежа боком": "🦵",
        "Интервальные прыжки": "⚡",
        "Сурья Намаскар": "🙏",
        "Поза воина": "⚔️",
        "Наклоны вперед стоя": "👇",
        "Растяжка ног сидя": "🧘‍♀️",
        "Поза кошки": "🔙",
        "Поза дерева": "🌳",
        "Поза стула": "🪑",
        "Наклон вперед сидя": "💺",
        "Подъемы на носки с балансом": "👣"
    };
    
    return emojis[exerciseName] || "🏋️";
}

// Обработчик ошибки загрузки GIF
function handleGifError(imgElement, exerciseName) {
    const placeholderEmoji = getPlaceholderEmoji(exerciseName);
    const parent = imgElement.parentElement;
    parent.innerHTML = `<div style="font-size: 48px; display: flex; align-items: center; justify-content: center; height: 100%;">${placeholderEmoji}</div>`;
}

// Инициализация приложения
document.addEventListener('DOMContentLoaded', () => {
    loadUserData();
    loadCompletedWorkouts();
    showPage('dashboard');
});

// Загрузка данных пользователя
async function loadUserData() {
    try {
        const response = await fetch('/api/user_data');
        const data = await response.json();
        
        if (data && typeof data === 'object') {
            currentUserData = data.user_data || {};
            
            if (data.selected_goal) {
                currentUserData.selected_goal = data.selected_goal;
            }
            if (data.target_calories) {
                currentUserData.target_calories = data.target_calories;
            }
            if (data.workout_plan) {
                workoutPlan = data.workout_plan;
            } else {
                workoutPlan = {};
            }
            if (data.nutrition_plan) {
                nutritionPlan = data.nutrition_plan;
            } else {
                nutritionPlan = {};
            }
        } else {
            currentUserData = {};
            workoutPlan = {};
            nutritionPlan = {};
        }
    } catch (error) {
        console.error('Ошибка загрузки данных:', error);
        showToast('Ошибка загрузки данных');
        currentUserData = {};
        workoutPlan = {};
        nutritionPlan = {};
    }
}

// Загрузка завершенных тренировок
async function loadCompletedWorkouts() {
    try {
        const response = await fetch('/api/completed_workouts');
        completedWorkouts = await response.json();
        if (!Array.isArray(completedWorkouts)) {
            completedWorkouts = [];
        }
    } catch (error) {
        console.error('Ошибка загрузки тренировок:', error);
        completedWorkouts = [];
    }
}

// Сохранение данных пользователя
async function saveUserData() {
    try {
        const data = {
            user_data: currentUserData,
            selected_goal: currentUserData.selected_goal || "",
            target_calories: currentUserData.target_calories || 0,
            workout_plan: workoutPlan,
            nutrition_plan: nutritionPlan
        };
        await fetch('/api/save_user_data', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        });
    } catch (error) {
        console.error('Ошибка сохранения:', error);
        showToast('Ошибка сохранения данных');
    }
}

// Сохранение завершенной тренировки
async function saveCompletedWorkout(day) {
    const workout = {
        day: day,
        date: new Date().toISOString().slice(0, 19).replace('T', ' '),
        goal: currentUserData.selected_goal
    };
    
    try {
        const response = await fetch('/api/save_completed_workout', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(workout)
        });
        const result = await response.json();
        
        if (result.status === 'success') {
            await loadCompletedWorkouts();
            showToast('Тренировка сохранена!');
            return true;
        } else if (result.status === 'already_completed') {
            showToast('Тренировка уже была завершена сегодня');
            return false;
        }
        return false;
    } catch (error) {
        console.error('Ошибка сохранения тренировки:', error);
        showToast('Ошибка сохранения тренировки');
        return false;
    }
}

// Генерация плана
async function generatePlan(goal) {
    if (!currentUserData.parameters_set) {
        showToast('Сначала заполните параметры в профиле');
        showPage('profile');
        return false;
    }
    
    showToast('Генерация плана...');
    
    try {
        const response = await fetch('/api/generate_plan', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                goal: goal,
                user_data: currentUserData
            })
        });
        
        const data = await response.json();
        
        if (data.error) {
            showToast(data.error);
            return false;
        }
        
        currentUserData.target_calories = data.target_calories;
        workoutPlan = data.workout_plan;
        nutritionPlan = data.nutrition_plan;
        currentUserData.selected_goal = goal;
        
        await saveUserData();
        showToast('План сгенерирован!');
        return true;
    } catch (error) {
        console.error('Ошибка генерации плана:', error);
        showToast('Ошибка генерации плана');
        return false;
    }
}

// Получение следующей тренировки
function getNextWorkoutDay() {
    const daysOrder = ["Понедельник", "Вторник", "Среда", "Четверг", "Пятница", "Суббота", "Воскресенье"];
    
    if (completedWorkouts.length > 0) {
        const lastWorkout = completedWorkouts[completedWorkouts.length - 1];
        const lastIndex = daysOrder.indexOf(lastWorkout.day);
        const nextIndex = (lastIndex + 1) % daysOrder.length;
        return daysOrder[nextIndex];
    }
    
    return daysOrder[0];
}

// Проверка, выполнена ли тренировка сегодня
function isWorkoutCompletedToday(day) {
    const today = new Date().toISOString().slice(0, 10);
    return completedWorkouts.some(w => w.day === day && w.date.startsWith(today));
}

// Показать уведомление
function showToast(message, duration = 3000) {
    const existingToast = document.querySelector('.toast');
    if (existingToast) {
        existingToast.remove();
    }
    
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    document.body.appendChild(toast);
    
    setTimeout(() => {
        toast.remove();
    }, duration);
}

// Отображение страниц
async function showPage(page, event) {
    const content = document.getElementById('app-content');
    document.querySelectorAll('.nav-item').forEach(item => item.classList.remove('active'));
    if (event && event.target) {
        const target = event.target.closest('.nav-item');
        if (target) target.classList.add('active');
    }
    
    switch(page) {
        case 'dashboard':
            content.innerHTML = await renderDashboard();
            break;
        case 'goals':
            content.innerHTML = renderGoals();
            break;
        case 'profile':
            content.innerHTML = renderProfile();
            break;
        default:
            content.innerHTML = await renderDashboard();
    }
}

// Рендер главной страницы
async function renderDashboard() {
    if (!currentUserData.parameters_set) {
        return `
            <div class="dashboard-container">
                <div class="dashboard-card">
                    <div class="card" onclick="showPage('profile')">
                        <h2>Добро пожаловать!</h2>
                        <p>Заполните параметры профиля, чтобы начать</p>
                    </div>
                </div>
                <div class="dashboard-card">
                    <div class="card" onclick="showPage('goals')">
                        <h2>Выбрать цель</h2>
                        <p>Похудение / Набор веса / Поддержание формы</p>
                    </div>
                </div>
            </div>
        `;
    }
    
    if (!currentUserData.selected_goal || !workoutPlan || Object.keys(workoutPlan).length === 0) {
        return `
            <div class="dashboard-container">
                <div class="dashboard-card">
                    <div class="card">
                        <h2>Добро пожаловать!</h2>
                        <p>Ваши параметры сохранены!</p>
                    </div>
                </div>
                <div class="dashboard-card">
                    <div class="card" onclick="showPage('goals')">
                        <h2>Выбрать цель</h2>
                        <p>Похудение / Набор веса / Поддержание формы</p>
                        <p style="font-size: 11px; margin-top: 8px;">👇 Нажмите, чтобы выбрать</p>
                    </div>
                </div>
                <div class="dashboard-card">
                    <div class="card" onclick="showPage('profile')">
                        <h2>Статистика</h2>
                        <p>Завершено тренировок: ${completedWorkouts.length}</p>
                        <div class="progress-bar" style="margin-top: 12px;">
                            <div class="progress-fill" style="width: ${Math.min(100, completedWorkouts.length * 10)}%"></div>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }
    
    const nextDay = getNextWorkoutDay();
    const workoutKey = Object.keys(workoutPlan).find(key => key.startsWith(nextDay)) || Object.keys(workoutPlan)[0];
    const hasWorkout = workoutKey && !workoutKey.includes('Отдых');
    
    return `
        <div class="dashboard-container">
            <div class="dashboard-card">
                <div class="card" onclick="startWorkout('${nextDay}')">
                    <h2>${nextDay}</h2>
                    <p>${hasWorkout ? 'Тренировка на сегодня' : 'День отдыха'}</p>
                    <p style="font-size: 11px; margin-top: 8px;">👇 Нажмите, чтобы начать</p>
                </div>
            </div>
            <div class="dashboard-card">
                <div class="card" onclick="showPage('goals')">
                    <h2>Изменить цель</h2>
                    <p>Текущая цель: ${currentUserData.selected_goal}</p>
                    <p style="font-size: 11px; margin-top: 8px;">👇 Нажмите, чтобы изменить</p>
                </div>
            </div>
            <div class="dashboard-card">
                <div class="card" onclick="showPage('profile')">
                    <h2>Статистика</h2>
                    <p>Завершено тренировок: ${completedWorkouts.length}</p>
                    <div class="progress-bar" style="margin-top: 12px;">
                        <div class="progress-fill" style="width: ${Math.min(100, completedWorkouts.length * 10)}%"></div>
                    </div>
                </div>
            </div>
        </div>
    `;
}

// Рендер страницы целей
function renderGoals() {
    return `
        <div class="goals-container">
            <div class="goals-title">
                <h2>Выберите цель</h2>
            </div>
            <div class="goals-card">
                <div class="card" onclick="selectGoal('Похудение')">
                    <h2>Похудение</h2>
                    <p>Сбросить вес, улучшить выносливость</p>
                    <p style="font-size: 11px; margin-top: 8px; color: #00BFFF;">Сжигание жира, кардио тренировки</p>
                </div>
            </div>
            <div class="goals-card">
                <div class="card" onclick="selectGoal('Набор веса')">
                    <h2>Набор веса</h2>
                    <p>Набрать мышечную массу, увеличить силу</p>
                    <p style="font-size: 11px; margin-top: 8px; color: #00BFFF;">Силовые тренировки, протеин</p>
                </div>
            </div>
            <div class="goals-card">
                <div class="card" onclick="selectGoal('Поддержание формы')">
                    <h2>Поддержание формы</h2>
                    <p>Сохранить вес, улучшить общее состояние</p>
                    <p style="font-size: 11px; margin-top: 8px; color: #00BFFF;">Сбалансированные тренировки</p>
                </div>
            </div>
        </div>
    `;
}

// Выбор цели
async function selectGoal(goal) {
    const success = await generatePlan(goal);
    if (success) {
        showPage('dashboard');
    }
}

// Рендер страницы профиля
function renderProfile() {
    const hasParams = currentUserData.parameters_set;
    
    return `
        <div class="profile-container">
            <h2 style="margin-bottom: 20px; text-align: center;">Профиль</h2>
            
            <div class="card" style="margin-bottom: 20px;">
                <h3>Основные параметры</h3>
                ${hasParams ? `
                    <div style="margin-top: 15px;">
                        <p><strong>Возраст:</strong> ${currentUserData.age || 'не указан'} лет</p>
                        <p><strong>Рост:</strong> ${currentUserData.height || 'не указан'} см</p>
                        <p><strong>Вес:</strong> ${currentUserData.weight || 'не указан'} кг</p>
                        <p><strong>Целевой вес:</strong> ${currentUserData.target_weight || 'не указан'} кг</p>
                        <p><strong>Активность:</strong> ${currentUserData.activity_level || 'не указана'}</p>
                        <p><strong>Цель:</strong> ${currentUserData.selected_goal || 'не выбрана'}</p>
                        <p><strong>Дневная норма:</strong> ${currentUserData.target_calories || 'не рассчитана'} ккал</p>
                    </div>
                ` : `
                    <p style="margin-top: 15px;">Параметры не заданы</p>
                `}
                <button class="btn btn-secondary" style="margin-top: 15px;" onclick="editParameters()">Изменить параметры</button>
            </div>
            
            <div class="card">
                <h3>Завершенные тренировки</h3>
                ${completedWorkouts.length > 0 ? `
                    <div style="margin-top: 15px;">
                        ${completedWorkouts.slice(-5).reverse().map(w => `
                            <div style="margin-bottom: 10px; padding: 10px; background: #0A0A0A; border-radius: 8px;">
                                <strong>${w.day}</strong><br>
                                <small>${w.date.slice(0, 16)}</small>
                            </div>
                        `).join('')}
                        ${completedWorkouts.length > 5 ? `<p style="text-align: center; margin-top: 10px;">и еще ${completedWorkouts.length - 5}...</p>` : ''}
                        <div class="progress-bar" style="margin-top: 15px;">
                            <div class="progress-fill" style="width: ${Math.min(100, completedWorkouts.length * 5)}%"></div>
                        </div>
                        <p style="text-align: center; margin-top: 8px;">Всего: ${completedWorkouts.length} тренировок</p>
                    </div>
                ` : `
                    <p style="margin-top: 15px;">Пока нет завершенных тренировок</p>
                    <p style="font-size: 12px; margin-top: 8px;">Начните первую тренировку на главной странице!</p>
                `}
            </div>
            
            <button class="btn btn-danger" style="margin-top: 20px;" onclick="clearAllData()">Очистить все данные</button>
        </div>
    `;
}

// Редактирование параметров
function editParameters() {
    const modal = document.createElement('div');
    modal.className = 'modal active';
    modal.innerHTML = `
        <div class="modal-content">
            <div class="modal-header">
                <h3>Параметры</h3>
                <button class="modal-close" onclick="this.closest('.modal').remove()">✕</button>
            </div>
            <div class="modal-body">
                <div class="form-group">
                    <label>Возраст (лет)</label>
                    <input type="number" id="age" value="${currentUserData.age || ''}" placeholder="Например: 25">
                </div>
                <div class="form-group">
                    <label>Рост (см)</label>
                    <input type="number" id="height" value="${currentUserData.height || ''}" placeholder="Например: 170">
                </div>
                <div class="form-group">
                    <label>Вес (кг)</label>
                    <input type="number" id="weight" value="${currentUserData.weight || ''}" placeholder="Например: 70">
                </div>
                <div class="form-group">
                    <label>Целевой вес (кг)</label>
                    <input type="number" id="target_weight" value="${currentUserData.target_weight || ''}" placeholder="Например: 65">
                </div>
                <div class="form-group">
                    <label>Уровень активности</label>
                    <select id="activity_level">
                        <option value="">Выберите</option>
                        <option value="Сидячий образ жизни" ${currentUserData.activity_level === 'Сидячий образ жизни' ? 'selected' : ''}>Сидячий образ жизни</option>
                        <option value="Легкая активность (1-2 тренировки в неделю)" ${currentUserData.activity_level === 'Легкая активность (1-2 тренировки в неделю)' ? 'selected' : ''}>Легкая активность (1-2 тренировки в неделю)</option>
                        <option value="Средняя активность (3-4 тренировки в неделю)" ${currentUserData.activity_level === 'Средняя активность (3-4 тренировки в неделю)' ? 'selected' : ''}>Средняя активность (3-4 тренировки в неделю)</option>
                        <option value="Высокая активность (5-6 тренировок в неделю)" ${currentUserData.activity_level === 'Высокая активность (5-6 тренировок в неделю)' ? 'selected' : ''}>Высокая активность (5-6 тренировок в неделю)</option>
                        <option value="Профессиональный спорт" ${currentUserData.activity_level === 'Профессиональный спорт' ? 'selected' : ''}>Профессиональный спорт</option>
                    </select>
                </div>
                <button class="btn" onclick="saveParameters()">Сохранить</button>
            </div>
        </div>
    `;
    document.body.appendChild(modal);
}

// Сохранение параметров
async function saveParameters() {
    const age = document.getElementById('age').value;
    const height = document.getElementById('height').value;
    const weight = document.getElementById('weight').value;
    const targetWeight = document.getElementById('target_weight').value;
    const activityLevel = document.getElementById('activity_level').value;
    
    if (!age || !height || !weight || !activityLevel) {
        showToast('Пожалуйста, заполните все поля');
        return;
    }
    
    currentUserData = {
        ...currentUserData,
        parameters_set: true,
        age: age,
        height: height,
        weight: weight,
        target_weight: targetWeight,
        activity_level: activityLevel
    };
    
    await saveUserData();
    
    if (currentUserData.selected_goal) {
        await generatePlan(currentUserData.selected_goal);
    }
    
    document.querySelector('.modal')?.remove();
    showPage('profile');
    showToast('Параметры сохранены!');
}

// Очистка всех данных
async function clearAllData() {
    const confirm = window.confirm('ВНИМАНИЕ! Это действие удалит:\n- Все параметры профиля\n- План тренировок\n- Историю тренировок\n\nВы уверены?');
    if (confirm) {
        try {
            const response = await fetch('/api/clear_all_data', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' }
            });
            
            const result = await response.json();
            
            if (result.status === 'success') {
                currentUserData = {};
                workoutPlan = {};
                nutritionPlan = {};
                completedWorkouts = [];
                
                await loadUserData();
                await loadCompletedWorkouts();
                
                showToast('Все данные очищены!');
                showPage('profile');
                
                setTimeout(() => {
                    const content = document.getElementById('app-content');
                    if (content) {
                        content.innerHTML = renderProfile();
                    }
                }, 100);
            } else {
                showToast('Ошибка при очистке данных');
            }
        } catch (error) {
            console.error('Ошибка очистки:', error);
            showToast('Ошибка при очистке данных');
        }
    }
}

// Начать тренировку
async function startWorkout(day) {
    currentDay = day;
    
    const workoutKey = Object.keys(workoutPlan).find(key => key.startsWith(day));
    
    if (!workoutKey) {
        showToast('План тренировок не найден');
        return;
    }
    
    const exercises = workoutPlan[workoutKey];
    const isWalkDay = exercises.some(ex => ex.toLowerCase().includes('прогулка') || ex.toLowerCase().includes('отдых'));
    
    if (isWalkDay) {
        showWalkTimer(day, exercises);
    } else {
        showWorkoutPage(day, exercises);
    }
}

// Показать таймер прогулки
function showWalkTimer(day, exercises) {
    const content = document.getElementById('app-content');
    
    content.innerHTML = `
        <button class="btn btn-secondary" style="margin-bottom: 15px;" onclick="showPage('dashboard')">← Назад</button>
        <h2>${day}</h2>
        <div class="timer-container">
            <div class="timer-circle" id="timerCircle">
                <div class="timer-text" id="timerText">30:00</div>
                <div class="timer-label">Прогулка</div>
                <div class="timer-status" id="timerStatus">Готово</div>
            </div>
            <div class="timer-buttons">
                <button class="timer-btn timer-btn-start" onclick="controlTimer('start')">▶ Старт</button>
                <button class="timer-btn timer-btn-pause" onclick="controlTimer('pause')">⏸ Пауза</button>
                <button class="timer-btn timer-btn-reset" onclick="controlTimer('reset')">🔄 Сброс</button>
            </div>
        </div>
        <div class="card">
            <h3>Упражнения:</h3>
            ${exercises.map((ex, i) => `<p style="margin-top: 8px;">${i+1}. ${ex}</p>`).join('')}
        </div>
        <button class="btn" onclick="completeWorkout('${day}')">Завершить тренировку</button>
    `;
    
    let timeLeft = 1800;
    let timerRunning = false;
    let timerInterval = null;
    
    window.controlTimer = (action) => {
        if (action === 'start') {
            if (!timerRunning && timeLeft > 0) {
                timerRunning = true;
                timerInterval = setInterval(() => {
                    if (timeLeft > 0) {
                        timeLeft--;
                        const minutes = Math.floor(timeLeft / 60);
                        const seconds = timeLeft % 60;
                        const timerText = document.getElementById('timerText');
                        const timerStatus = document.getElementById('timerStatus');
                        if (timerText) {
                            timerText.textContent = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
                        }
                        if (timerStatus) {
                            timerStatus.textContent = 'Идет...';
                            timerStatus.style.color = '#00FF00';
                        }
                        if (timeLeft === 0) {
                            clearInterval(timerInterval);
                            timerRunning = false;
                            if (timerStatus) {
                                timerStatus.textContent = 'Завершено!';
                                timerStatus.style.color = '#FF4444';
                            }
                            showToast('Прогулка завершена! Отличная работа!');
                        }
                    }
                }, 1000);
            }
        } else if (action === 'pause') {
            clearInterval(timerInterval);
            timerRunning = false;
            const timerStatus = document.getElementById('timerStatus');
            if (timerStatus) {
                timerStatus.textContent = 'На паузе';
                timerStatus.style.color = '#FFA500';
            }
        } else if (action === 'reset') {
            clearInterval(timerInterval);
            timerRunning = false;
            timeLeft = 1800;
            const timerText = document.getElementById('timerText');
            const timerStatus = document.getElementById('timerStatus');
            if (timerText) timerText.textContent = '30:00';
            if (timerStatus) {
                timerStatus.textContent = 'Готово';
                timerStatus.style.color = '#888888';
            }
        }
    };
}

// Показать страницу тренировки с анимациями
// Показать страницу тренировки с анимациями
async function showWorkoutPage(day, exercises) {
    const content = document.getElementById('app-content');
    
    let exercisesHtml = '<div class="exercises-list">';
    for (let i = 0; i < exercises.length; i++) {
        const exercise = exercises[i];
        let exerciseName, exerciseDesc;
        
        if (exercise.includes(' - ')) {
            [exerciseName, exerciseDesc] = exercise.split(' - ');
        } else {
            exerciseName = exercise;
            exerciseDesc = '';
        }
        
        const needsTimer = /(\d+-\d+\s*сек|\d+-\d+\s*мин|\d+\s*сек|\d+\s*мин)/i.test(exerciseDesc);
        const animationPath = getAnimationPath(exerciseName);
        const placeholderEmoji = getPlaceholderEmoji(exerciseName);
        
        exercisesHtml += `
            <div class="exercise-card" onclick="showExerciseDescription('${exerciseName.replace(/'/g, "\\'")}', '${exerciseDesc.replace(/'/g, "\\'")}')">
                <div class="exercise-header">
                    <div class="exercise-animation" id="anim-${i}">
                        ${animationPath ? 
                            `<img src="${animationPath}" alt="${exerciseName}" style="width: 80px; height: 80px; object-fit: contain;" onerror="handleGifError(this, '${exerciseName.replace(/'/g, "\\'")}')">` : 
                            `<div style="font-size: 48px; display: flex; align-items: center; justify-content: center; height: 100%;">${placeholderEmoji}</div>`
                        }
                    </div>
                    <div class="exercise-info">
                        <div class="exercise-name">${i+1}. ${exerciseName}</div>
                        <div class="exercise-desc">${exerciseDesc}</div>
                    </div>
                </div>
                ${needsTimer ? `
                <div class="exercise-timer" id="timer-${i}">
                    <div class="exercise-time" id="time-${i}">${parseTimerTime(exerciseDesc)}</div>
                    <div class="exercise-timer-buttons">
                        <button class="exercise-timer-btn" onclick="event.stopPropagation(); toggleTimer(${i}, '${exerciseDesc}')">▶️</button>
                        <button class="exercise-timer-btn" onclick="event.stopPropagation(); resetTimer(${i}, '${exerciseDesc}')">🔄</button>
                    </div>
                </div>
                ` : ''}
            </div>
        `;
    }
    exercisesHtml += '</div>';
    
    content.innerHTML = `
        <button class="btn btn-secondary" style="margin-bottom: 15px; width: 100%; max-width: 320px;" onclick="showPage('dashboard')">← Назад</button>
        <h2 style="text-align: center; margin-bottom: 20px;">${day}</h2>
        ${exercisesHtml}
        <button class="btn" onclick="completeWorkout('${day}')" style="margin-top: 20px; width: 100%; max-width: 320px;">Завершить тренировку</button>
    `;
    
    // Инициализируем таймеры
    for (let i = 0; i < exercises.length; i++) {
        const exercise = exercises[i];
        let exerciseDesc = exercise.includes(' - ') ? exercise.split(' - ')[1] : '';
        if (/(\d+-\d+\s*сек|\d+-\d+\s*мин|\d+\s*сек|\d+\s*мин)/i.test(exerciseDesc)) {
            const defaultTime = parseTimerSeconds(exerciseDesc);
            if (currentExerciseTimers[i]) {
                clearInterval(currentExerciseTimers[i].interval);
            }
            currentExerciseTimers[i] = {
                remaining: defaultTime,
                default: defaultTime,
                running: false,
                interval: null
            };
        }
    }
    
    window.toggleTimer = (index, desc) => {
        const timer = currentExerciseTimers[index];
        if (!timer) return;
        
        if (!timer.running) {
            timer.running = true;
            timer.interval = setInterval(() => {
                if (timer.remaining > 0) {
                    timer.remaining--;
                    const minutes = Math.floor(timer.remaining / 60);
                    const seconds = timer.remaining % 60;
                    const timeElement = document.getElementById(`time-${index}`);
                    if (timeElement) {
                        timeElement.textContent = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
                    }
                    if (timer.remaining === 0) {
                        clearInterval(timer.interval);
                        timer.running = false;
                        showToast('Упражнение завершено!');
                        const btn = document.querySelector(`#timer-${index} .exercise-timer-btn`);
                        if (btn) btn.textContent = '✅';
                    }
                }
            }, 1000);
            const btn = document.querySelector(`#timer-${index} .exercise-timer-btn`);
            if (btn) btn.textContent = '⏸️';
        } else {
            clearInterval(timer.interval);
            timer.running = false;
            const btn = document.querySelector(`#timer-${index} .exercise-timer-btn`);
            if (btn) btn.textContent = '▶️';
        }
    };
    
    window.resetTimer = (index, desc) => {
        const timer = currentExerciseTimers[index];
        if (timer) {
            clearInterval(timer.interval);
            timer.remaining = timer.default;
            timer.running = false;
            const minutes = Math.floor(timer.remaining / 60);
            const seconds = timer.remaining % 60;
            const timeElement = document.getElementById(`time-${index}`);
            if (timeElement) {
                timeElement.textContent = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
            }
            const btn = document.querySelector(`#timer-${index} .exercise-timer-btn`);
            if (btn) btn.textContent = '▶️';
            showToast('Таймер сброшен');
        }
    };
}

// Парсинг времени из описания
function parseTimerSeconds(desc) {
    const match = desc.match(/(\d+)\s*сек/);
    if (match) return parseInt(match[1]);
    
    const matchMin = desc.match(/(\d+)\s*мин/);
    if (matchMin) return parseInt(matchMin[1]) * 60;
    
    const matchRange = desc.match(/(\d+)-(\d+)\s*сек/);
    if (matchRange) return parseInt(matchRange[2]);
    
    const matchRangeMin = desc.match(/(\d+)-(\d+)\s*мин/);
    if (matchRangeMin) return parseInt(matchRangeMin[2]) * 60;
    
    return 30;
}

function parseTimerTime(desc) {
    const seconds = parseTimerSeconds(desc);
    const minutes = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
}

// Показать описание упражнения
async function showExerciseDescription(exerciseName, exerciseDesc) {
    try {
        const response = await fetch('/api/get_exercise_description', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ exercise_name: exerciseName })
        });
        const data = await response.json();
        
        const modal = document.createElement('div');
        modal.className = 'modal active';
        modal.innerHTML = `
            <div class="modal-content">
                <div class="modal-header">
                    <h3>${exerciseName}</h3>
                    <button class="modal-close" onclick="this.closest('.modal').remove()">✕</button>
                </div>
                <div class="modal-body">
                    <pre style="white-space: pre-wrap; font-family: inherit;">${data.description}</pre>
                </div>
            </div>
        `;
        document.body.appendChild(modal);
    } catch (error) {
        console.error('Ошибка загрузки описания:', error);
        showToast('Не удалось загрузить описание упражнения');
    }
}

// Завершить тренировку
async function completeWorkout(day) {
    const success = await saveCompletedWorkout(day);
    if (success) {
        showCompletionPage(day);
    } else {
        const confirm = window.confirm(`Тренировка на ${day} уже была завершена сегодня. Завершить снова?`);
        if (confirm) {
            await saveCompletedWorkout(day);
            showCompletionPage(day);
        }
    }
}

// Показать страницу завершения
function showCompletionPage(day) {
    const nextDay = getNextWorkoutDay();
    const content = document.getElementById('app-content');
    
    content.innerHTML = `
        <div style="text-align: center; padding: 40px 20px;">
            <div style="font-size: 80px; margin-bottom: 20px; animation: pulse 0.5s ease;">🏆</div>
            <h2 style="color: #00BFFF; margin-bottom: 10px;">Отличная работа!</h2>
            <p style="color: #87CEFA; margin-bottom: 20px;">Тренировка на ${day} завершена!</p>
            <p style="color: #87CEFA; margin-bottom: 30px;">Вы становитесь сильнее с каждым днем!</p>
            <div class="card" style="margin-bottom: 30px;">
                <p style="font-size: 14px;">Сожжено калорий: ~${Math.floor(currentUserData.target_calories * 0.3)}</p>
                <p style="font-size: 14px;">Прогресс: ${completedWorkouts.length + 1} тренировок</p>
            </div>
            <p style="color: #00BFFF; margin-bottom: 30px;">Следующая тренировка: ${nextDay}</p>
            <button class="btn" onclick="startWorkout('${nextDay}')">Следующая тренировка</button>
            <button class="btn btn-secondary" onclick="showPage('dashboard')" style="margin-top: 10px;">На главную</button>
        </div>
    `;
}