import { ref, onBeforeUnmount } from 'vue'
import fields from '../../dataset/api_fields.json'
import codes from '../../dataset/weather_codes.json'
import mock from '../../dataset/mock_forecast.json'
import {buildUrl,normalize,fetchForecast} from '../weatherLogic.js'
export function useWeather() {
  const data=ref(null), loading=ref(false), error=ref(''), updated=ref(''), source=ref(''), requestedCity=ref('')
  let controller
  onBeforeUnmount(()=>controller?.abort())
  async function load(city, mode='live') {
    if (loading.value) return
    data.value=null; error.value=''; updated.value=''; source.value=''; requestedCity.value=''
    if (!city) { error.value='Выберите город'; return }
    loading.value=true
    controller=new AbortController()
    const timeout=setTimeout(()=>controller.abort(),15000)
    try {
      let raw
      if(mode==='mock') { await new Promise(resolve=>setTimeout(resolve,300)); raw=mock }
      else if(mode==='invalid') raw={current:{}}
      else if(mode==='empty') raw={current:mock.current,daily:{time:[],weather_code:[],temperature_2m_max:[],temperature_2m_min:[]}}
      else if(mode==='network') throw new TypeError('Network test')
      else raw=await fetchForecast(buildUrl(city,fields),fetch,controller.signal)
      data.value=normalize(raw,fields,codes)
      if(data.value) { updated.value=new Date().toLocaleString('ru-RU'); source.value=mode==='live'?'live':'mock'; requestedCity.value=city.name }
    } catch(e) { error.value=e.name==='AbortError'?'Время ожидания истекло. Повторите запрос.':e instanceof TypeError?'Сеть недоступна или ответ не получен. Проверьте подключение.':e.message || 'Ошибка загрузки' }
    finally {clearTimeout(timeout); loading.value=false}
  }
  return {data,loading,error,updated,source,requestedCity,load}
}
