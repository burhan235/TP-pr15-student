<script setup>
defineProps({days:{type:Array,required:true}})
</script>
<template><section><h2>Прогноз на 3 дня</h2><div class="forecast"><article v-for="day in days" :key="day.date"><p class="muted">{{day.date.split('-').reverse().join('.')}}</p><span class="day-icon" aria-hidden="true">{{day.icon}}</span><h3>{{day.max}}° / {{day.min}}°C</h3><p>{{day.label}}</p></article></div></section></template>
