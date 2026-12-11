<script setup>
defineProps({weather:{type:Object,required:true},city:{type:String,required:true}})
</script>
<template><section class="current"><div><p class="eyebrow">ТЕКУЩИЕ УСЛОВИЯ</p><h2>{{city}}</h2><p class="temperature">{{weather.temperature}}°C</p><p>{{weather.label}} · Ветер {{weather.wind}} м/с</p></div><span class="weather-icon" aria-hidden="true">{{weather.icon}}</span></section></template>
