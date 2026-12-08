# Архитектура

room-booking/
├── data/data.js — деректер (a — аудиториялар, b — брондаулар)
├── utils/roomUtils.js — іздеу (c), сүзгілеу (d)
├── utils/validation.js — валидация (h)
├── services/bookingService.js — қолжетімділік (e), брондау (f), бас тарту (g), бос аудиториялар (i)
├── main.js — тестілер
└── package.json — "type": "module"

Тәуелділік: main.js → bookingService.js → roomUtils.js, validation.js. main.js → roomUtils.js, data.js. Циклдік импорт жоқ.

Блок-схема (f): кіріс → аудитория бар ма? → валидация (h) → start < end ме? → қабаттасу жоқ па (e)? → { success, bookings, error }

Шешім: бизнес-логикада console.log жоқ, шығару тек main.js-те. f функциясы e және h функцияларын қолданады. Бас тартуда бастапқы массив өзгермейді (жаңа массив қайтарылады).
