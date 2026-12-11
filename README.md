# Практическая работа №15 — Погодный менеджер
Vue 3, Composition API, script setup, Vite, Open-Meteo. Самостоятельный проект. Node.js 18+ (рекомендуется 22), npm.

## Запуск
```sh
npm install
npm run dev
npm test
npm run build
npm run preview
```
Открыть URL из терминала (обычно http://localhost:5173). После npm install сохранить package-lock.json в Git. node_modules и dist не загружать.

## Архитектура
CitySelector передаёт объект города через select, App хранит выбранный город и режим в ref. useWeather хранит data/loading/error, время последнего успешного обновления отображаемых данных и управляет загрузкой. weatherLogic.js содержит чистые функции разбора CSV, формирования URL, нормализации и проверки HTTP. CurrentWeather и ForecastList получают данные через props. computed формирует подпись источника; v-if/v-else-if разделяют четыре состояния; v-for использует устойчивые ключи. Повторный запрос блокируется во время загрузки. Таймаут 15 секунд. Неизвестный weather_code отображается числом, без выдуманной расшифровки.

## Dataset и API
Все четыре исходных файла сохранены в dataset. cities.csv импортируется через Vite ?raw и разбирается по разделителю `;`. api_fields.json определяет current и daily. weather_codes.json определяет подписи, условные значки соответствуют известным кодам. mock_forecast.json используется в режиме Offline-demo, данные одинаковы для всех городов и явно обозначены как учебные, даты исходные.

Пример URL без ключей:
https://api.open-meteo.com/v1/forecast?latitude=55.7558&longitude=37.6176&timezone=Europe%2FMoscow&current=temperature_2m%2Cweather_code%2Cwind_speed_10m&daily=weather_code%2Ctemperature_2m_max%2Ctemperature_2m_min&wind_speed_unit=ms&forecast_days=3

latitude/longitude/timezone из CSV; current/daily из JSON; wind_speed_unit=ms задаёт м/с; forecast_days=3. Ответ: current {temperature_2m,weather_code,wind_speed_10m}; daily {time,weather_code,temperature_2m_max,temperature_2m_min} — параллельные массивы. response.ok проверяется до JSON; обязательные поля, числа и длины массивов проверяются до передачи в компоненты.

## Проверка
1. Открыть страницу без города: пустое состояние. Нажать Обновить: сообщение о выборе города.
2. Выбрать Москву в онлайн-режиме: загрузка, затем текущая погода и три дня; Network → forecast → статус 200 и координаты Москвы. Выбрать Казань: новые координаты. Обновить: время обновления меняется.
3. Выбрать Offline-demo: 12.4 °C, Пасмурно, ветер 4.8 м/с, 3 дня (15/7, 16/8, 14/6). Данные не являются актуальным прогнозом.
4. Раскрыть «Учебная проверка состояний»: Некорректный ответ → ошибка структуры; Ошибка сети → сообщение о сети; Пустой прогноз → нет данных; Нет города → сообщение о выборе города. Обновить возвращает обычный режим. Дополнительно проверить реальную ошибку сети через DevTools Network Offline (после загрузки приложения).
5. Проверить Console и Network без необработанных ошибок, выполнить npm test и npm run build.

## Результаты
15/15 автоматических тестов чистых функций и HTTP-заглушек выполнены в Node 22.16.0. Сеть и npm registry недоступны в среде подготовки; реальный API, компиляция Vue и браузерные проверки требуют запуска на компьютере студента. См. docs/checklist.md. Не заявляется проверка live API до её выполнения.

## Git
Отдельный репозиторий TP-pr15-student. Минимум пять содержательных коммитов: конфигурация, dataset и функции, composable, компоненты и интерфейс, тесты и документация. Сдать ссылку на корень репозитория.
