import {useState} from 'react';
export const tasks=[
['Припуск','Вал Ø46 мм обрабатывают до Ø40 мм. Найдите припуск на сторону, мм.',3,'(46 − 40) / 2 = 3 мм.'],
['Допуск','Предельные размеры 19,98 и 20,03 мм. Найдите допуск, мм.',.05,'20,03 − 19,98 = 0,05 мм.'],
['Посадка','Отверстие 30,04 мм, вал 30,01 мм. Найдите фактический зазор, мм.',.03,'30,04 − 30,01 = 0,03 мм.'],
['Подача','Фреза имеет 4 зуба, подача на зуб 0,05 мм, частота 1200 об/мин. Найдите минутную подачу, мм/мин.',240,'0,05 × 4 × 1200 = 240 мм/мин.'],
['Координаты','Начальная координата X = 25 мм. В учебном фрезерном профиле G91 X-10. Найдите конечную X, мм.',15,'25 − 10 = 15 мм.'],
['Время движения','Длина рабочего хода 150 мм, подача 300 мм/мин. Найдите идеальное время, с.',30,'150 / 300 × 60 = 30 с, без разгона и торможения.']
,
['Диаметральное программирование','В учебном диаметральном режиме X меняется с 50 до 44 мм. Найдите величину радиального перемещения, мм.',3,'(50 − 44) / 2 = 3 мм.'],
['Токарная подача','Подача 0,15 мм/об, частота 800 об/мин. Найдите минутную подачу, мм/мин.',120,'0,15 × 800 = 120 мм/мин.'],
['Производительность фрезерования','Глубина 2 мм, ширина 8 мм, минутная подача 250 мм/мин. Найдите теоретический объём снятия материала, см³/мин.',4,'2 × 8 × 250 / 1000 = 4 см³/мин.'],
['Контроль размера','Номинал 40 мм, верхнее отклонение +0,03 мм, нижнее −0,02 мм. Найдите наименьший предельный размер, мм.',39.98,'40 − 0,02 = 39,98 мм.']
] as const;
export function Practice(){const [i,I]=useState(0),[value,V]=useState(''),[checked,C]=useState(false),[done,D]=useState<number[]>([]);const t=tasks[i];const n=Number(value.replace(',','.'));const valid=value.trim()!==''&&Number.isFinite(n);const correct=valid&&Math.abs(n-t[2])<1e-8;function select(k:number){I(k);V('');C(false)}return <div className="lab"><section className="panel"><h2>Учебные задачи</h2><p>Решено за сеанс: {done.length} / {tasks.length}</p><progress value={done.length} max={tasks.length}/><div className="lessonlist">{tasks.map((x,k)=><button key={x[0]} aria-pressed={i===k} className={i===k?'selected':''} onClick={()=>select(k)}>{done.includes(k)?'✓':'○'} · {x[0]}</button>)}</div></section><article className="panel"><span className="eyebrow">ЗАДАЧА {i+1}</span><h2>{t[0]}</h2><p>{t[1]}</p><form onSubmit={e=>{e.preventDefault();C(true);if(correct)D(old=>old.includes(i)?old:[...old,i])}}><label>Числовой ответ<input className="search" inputMode="decimal" maxLength={32} value={value} onChange={e=>{V(e.target.value);C(false)}}/></label><button className="primary" disabled={!valid}>Проверить</button></form>{checked&&<p role="status">{correct?'Верно. ':'Пока неверно. '}{t[3]}</p>}<button disabled={i===tasks.length-1} onClick={()=>select(i+1)}>Следующая задача →</button></article></div>}
const calculators=[
{title:'Частота вращения',formula:'n = 1000 × Vc / (π × D)',fields:['Диаметр, мм','Скорость резания, м/мин'],defaults:['20','100'],unit:'об/мин',calc:(a:number[])=>1000*a[1]/(Math.PI*a[0])},
{title:'Минутная подача при фрезеровании',formula:'Vf = fz × z × n',fields:['Подача на зуб, мм','Число зубьев','Частота, об/мин'],defaults:['0.05','4','1200'],unit:'мм/мин',calc:(a:number[])=>Number.isInteger(a[1])?a[0]*a[1]*a[2]:NaN},
{title:'Время рабочего хода',formula:'t = 60 × L / Vf',fields:['Длина, мм','Подача, мм/мин'],defaults:['150','300'],unit:'с',calc:(a:number[])=>60*a[0]/a[1]},
{title:'Радиальный припуск',formula:'a = (Dз − Dд) / 2',fields:['Диаметр заготовки, мм','Диаметр детали, мм'],defaults:['46','40'],unit:'мм',calc:(a:number[])=>a[0]>=a[1]?(a[0]-a[1])/2:NaN}
];
function Calculator({item}:{item:typeof calculators[number]}){const [values,V]=useState(item.defaults);const nums=values.map(v=>Number(v.replace(',','.')));const valid=nums.every((n,i)=>values[i].trim()!==''&&Number.isFinite(n)&&n>0&&n<=1e9);const result=valid?item.calc(nums):NaN;return <article className="panel"><h2>{item.title}</h2><pre>{item.formula}</pre>{item.fields.map((f,i)=><label key={f}>{f}<input className="search" inputMode="decimal" maxLength={32} value={values[i]} onChange={e=>V(old=>old.map((v,k)=>k===i?e.target.value:v))}/></label>)}<h3 aria-live="polite">{Number.isFinite(result)?result.toLocaleString('ru-RU',{maximumFractionDigits:6})+' '+item.unit:'Проверьте исходные данные'}</h3></article>}
export function EngineeringTools(){return <><p>Теоретические расчёты для обучения. Не рекомендации режимов станка.</p><div className="cards">{calculators.map(item=><Calculator key={item.title} item={item}/>)}</div></>}
