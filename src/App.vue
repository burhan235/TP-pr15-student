<script setup>
import {ref,computed} from 'vue'
import citiesCsv from '../dataset/cities.csv?raw'
import {parseCities} from './weatherLogic.js'
import {useWeather} from './composables/useWeather.js'
import CitySelector from './components/CitySelector.vue'
import CurrentWeather from './components/CurrentWeather.vue'
import ForecastList from './components/ForecastList.vue'
const cities=parseCities(citiesCsv)
const selected=ref(''), mode=ref('live'), city=ref(null)
const {data,loading,error,updated,source,requestedCity,load}=useWeather()
const modeLabel=computed(()=>source.value==='mock'?'Учебные данные (не реальная погода)':'Open-Meteo · реальные данные')
function choose(value){city.value=value;load(value,mode.value)}
function refresh(){load(city.value,mode.value)}
</script>
<template><header><div class="wrap header"><strong>Погодный менеджер</strong><span>ПР №15 · Vue 3</span></div></header><main class="wrap"><p class="eyebrow">WEATHER MANAGER</p><h1>Погода в вашем городе</h1><p class="muted">Текущие условия и прогноз на три дня.</p><section class="panel controls"><div><CitySelector v-model="selected" :cities="cities" :disabled="loading" @select="choose" /></div><div><label for="mode">Источник данных</label><select id="mode" v-model="mode" :disabled="loading" @change="refresh"><option value="live">Open-Meteo (онлайн)</option><option value="mock">Offline-demo</option></select></div><button :disabled="loading" @click="refresh">{{loading?'Загрузка…':'Обновить'}}</button></section><section v-if="loading" class="panel state" role="status">Загрузка погодных данных…</section><section v-else-if="error" class="panel state error" role="alert"><h2>Не удалось загрузить данные</h2><p>{{error}}</p><button @click="refresh">Повторить</button></section><template v-else-if="data"><p class="source">{{modeLabel}} · Обновлено: {{updated}}</p><CurrentWeather :weather="data.current" :city="source==='mock'?'Демо · '+requestedCity:requestedCity"/><ForecastList :days="data.daily"/></template><section v-else class="panel state"><h2>Нет данных</h2><p>{{selected?'Прогноз отсутствует.':'Выберите город для начала.'}}</p></section><details class="panel diagnostics"><summary>Учебная проверка состояний</summary><p class="muted">Для сценариев ниже сначала выберите город.</p><div class="actions"><button :disabled="loading" @click="load(city,'invalid')">Некорректный ответ</button><button :disabled="loading" @click="load(city,'network')">Ошибка сети</button><button :disabled="loading" @click="load(city,'empty')">Пустой прогноз</button><button :disabled="loading" @click="load(null)">Нет города</button></div></details><footer>Источник: <a href="https://open-meteo.com/" target="_blank" rel="noopener">Open-Meteo</a> · Учебный проект</footer></main></template>
