<script setup>
defineProps({cities:{type:Array,required:true},modelValue:{type:String,required:true},disabled:Boolean})
const emit=defineEmits(['update:modelValue','select'])
function select(event,cities){const name=event.target.value;emit('update:modelValue',name);emit('select',cities.find(c=>c.name===name)??null)}
</script>
<template><label for="city">Город</label><select id="city" :value="modelValue" :disabled="disabled" @change="select($event,cities)"><option value="">Выберите город</option><option v-for="city in cities" :key="city.name" :value="city.name">{{city.name}}</option></select></template>
