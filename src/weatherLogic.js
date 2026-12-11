export function parseCities(csv) {
  return csv.trim().split(/\r?\n/).slice(1).map(row => {
    const [name, lat, lon, timezone] = row.split(';')
    const latitude = Number(lat), longitude = Number(lon)
    if (!name || !lat || !lon || !timezone || !Number.isFinite(latitude) || !Number.isFinite(longitude) || Math.abs(latitude)>90 || Math.abs(longitude)>180) throw new Error('Некорректные координаты города')
    return {name, latitude, longitude, timezone}
  })
}
export function buildUrl(city, fields) {
  if (!city) throw new Error('Выберите город')
  const url = new URL('https://api.open-meteo.com/v1/forecast')
  for (const key of ['latitude','longitude','timezone']) url.searchParams.set(key, city[key])
  url.searchParams.set('current', fields.current.join(','))
  url.searchParams.set('daily', fields.daily.join(','))
  url.searchParams.set('wind_speed_unit','ms')
  url.searchParams.set('forecast_days','3')
  return url
}
export function describe(code, codes) {
  const icons = {0:'☀️',1:'🌤️',2:'⛅',3:'☁️',61:'🌧️'}
  return {label: codes[String(code)] ?? `Код погоды: ${code}`, icon: icons[code] ?? '🌡️'}
}
export function normalize(raw, fields, codes) {
  const invalid = () => { throw new Error('Некорректный ответ API: отсутствуют или повреждены данные') }
  if (!raw?.current || !raw?.daily) invalid()
  const c=raw.current, d=raw.daily
  if (!fields.current.every(k=>Number.isFinite(c[k]))) invalid()
  if (!Array.isArray(d.time) || !d.time.every(t=>typeof t==='string' && /^\d{4}-\d{2}-\d{2}$/.test(t))) invalid()
  if (!fields.daily.every(k=>Array.isArray(d[k]) && d[k].length===d.time.length && d[k].every(Number.isFinite))) invalid()
  if (!d.time.length) return null
  return {current:{temperature:c.temperature_2m,wind:c.wind_speed_10m,...describe(c.weather_code,codes)},daily:d.time.map((date,i)=>({date,max:d.temperature_2m_max[i],min:d.temperature_2m_min[i],...describe(d.weather_code[i],codes)}))}
}
export async function fetchForecast(url, fetcher=fetch, signal) {
  const response=await fetcher(url,{signal})
  if (!response.ok) throw new Error(`Ошибка HTTP ${response.status}`)
  return response.json()
}
