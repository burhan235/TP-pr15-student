import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {parseCities,buildUrl,describe,normalize,fetchForecast} from '../src/weatherLogic.js'
const read=n=>readFileSync(new URL('../dataset/'+n,import.meta.url),'utf8')
const fields=JSON.parse(read('api_fields.json')),codes=JSON.parse(read('weather_codes.json')),mock=JSON.parse(read('mock_forecast.json')),cities=parseCities(read('cities.csv'))
test('six cities',()=>assert.equal(cities.length,6))
test('Moscow coordinates',()=>assert.equal(cities[0].latitude,55.7558))
test('invalid city',()=>assert.throws(()=>parseCities('header\nA;999;1;UTC')))
test('URL parameters',()=>{const p=buildUrl(cities[0],fields).searchParams;assert.equal(p.get('longitude'),'37.6176');assert.equal(p.get('current'),fields.current.join(','));assert.equal(p.get('daily'),fields.daily.join(','));assert.equal(p.get('wind_speed_unit'),'ms');assert.equal(p.get('timezone'),'Europe/Moscow')})
test('missing city',()=>assert.throws(()=>buildUrl(null,fields)))
test('mock temperature and wind',()=>{const d=normalize(mock,fields,codes);assert.equal(d.current.temperature,12.4);assert.equal(d.current.wind,4.8);assert.equal(d.current.label,'Пасмурно')})
test('daily forecast',()=>{const d=normalize(mock,fields,codes);assert.equal(d.daily.length,3);assert.equal(d.daily[1].label,'Дождь');assert.equal(d.daily[1].max,16)})
test('unknown weather code',()=>assert.equal(describe(99,codes).label,'Код погоды: 99'))
test('invalid response',()=>assert.throws(()=>normalize({},fields,codes)))
test('null current field',()=>assert.throws(()=>normalize({...mock,current:{...mock.current,temperature_2m:null}},fields,codes)))
test('mismatched arrays',()=>assert.throws(()=>normalize({...mock,daily:{...mock.daily,weather_code:[3]}},fields,codes)))
test('empty forecast',()=>assert.equal(normalize({current:mock.current,daily:{time:[],weather_code:[],temperature_2m_max:[],temperature_2m_min:[]}},fields,codes),null))
test('HTTP failure checked before JSON',async()=>{await assert.rejects(fetchForecast('url',async()=>({ok:false,status:503,json(){throw Error('must not parse')}})),/503/)})
test('successful response',async()=>assert.deepEqual(await fetchForecast('url',async()=>({ok:true,json:async()=>mock})),mock))
test('network rejection',async()=>assert.rejects(fetchForecast('url',async()=>{throw new TypeError('offline')}),/offline/))
