import {suites,calculate} from './calculations';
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
['Контроль размера','Номинал 40 мм, верхнее отклонение +0,03 мм, нижнее −0,02 мм. Найдите наименьший предельный размер, мм.',39.98,'40 − 0,02 = 39,98 мм.'],
['КИМ','Масса детали 0,8 кг, масса заготовки 1,25 кг. Найдите коэффициент использования материала (без процентов).',.64,'0,8 / 1,25 = 0,64.'],
['Разность масс','Масса заготовки 2,5 кг, масса детали 1,8 кг. Найдите разность масс, кг.',.7,'2,5 − 1,8 = 0,7 кг.'],
['Внутренний припуск','Отверстие Ø18 мм растачивают до Ø22 мм. Найдите радиальный припуск, мм.',2,'(22 − 18) / 2 = 2 мм.'],
['Конусность','Диаметры конуса 40 и 30 мм, осевая длина 100 мм. Найдите безразмерную конусность.',.1,'(40 − 30) / 100 = 0,1.'],
['Время партии','Рабочее время 5 мин, вспомогательное 2 мин на деталь, подготовительное время партии 30 мин. В партии 20 деталей. Найдите суммарное время, мин.',170,'(5 + 2) × 20 + 30 = 170 мин.'],
['Среднее время','Расчётное время партии 170 мин, количество деталей 20. Найдите среднее время на деталь, мин.',8.5,'170 / 20 = 8,5 мин.'],
['Объём заготовки','Прямоугольная заготовка 100 × 50 × 20 мм. Найдите объём, см³.',100,'100 × 50 × 20 / 1000 = 100 см³.'],
['Натяг','Диаметр отверстия 20,00 мм, диаметр вала 20,03 мм. Найдите положительную величину натяга, мм.',.03,'20,03 − 20,00 = 0,03 мм.']
] as const;
export function Practice(){const [i,I]=useState(0),[value,V]=useState(''),[checked,C]=useState(false),[done,D]=useState<number[]>([]);const t=tasks[i];const n=Number(value.replace(',','.'));const valid=/^[+-]?(?:\d+(?:[.,]\d*)?|[.,]\d+)$/.test(value.trim())&&Number.isFinite(n);const correct=valid&&Math.abs(n-t[2])<1e-8;function select(k:number){I(k);V('');C(false)}return <div className="lab"><section className="panel"><h2>Учебные задачи</h2><p>Решено за сеанс: {done.length} / {tasks.length}</p><progress value={done.length} max={tasks.length}/><div className="lessonlist">{tasks.map((x,k)=><button key={x[0]} aria-pressed={i===k} className={i===k?'selected':''} onClick={()=>select(k)}>{done.includes(k)?'✓':'○'} · {x[0]}</button>)}</div></section><article className="panel"><span className="eyebrow">ЗАДАЧА {i+1}</span><h2>{t[0]}</h2><p>{t[1]}</p><form onSubmit={e=>{e.preventDefault();C(true);if(correct)D(old=>old.includes(i)?old:[...old,i])}}><label>Числовой ответ<input className="search" inputMode="decimal" maxLength={32} value={value} onChange={e=>{V(e.target.value);C(false)}}/></label><button className="primary" disabled={!valid}>Проверить</button></form>{checked&&<p role="status">{correct?'Верно. ':'Пока неверно. '}{t[3]}</p>}<button disabled={i===tasks.length-1} onClick={()=>select(i+1)}>Следующая задача →</button></article></div>}
function Suite({index}:{index:number}) {
  const item=suites[index];
  const [values,V]=useState(item.fields.map(f=>f.value));
  const [copyStatus,C]=useState('');
  const results=calculate(index,values);
  const fmt=(n:number)=>n.toLocaleString('ru-RU',{maximumSignificantDigits:10});
  const inputs=item.fields.map((f,i)=>f.label+': '+values[i]+(f.unit?' '+f.unit:''));
  const invalid=item.fields.map((f,i)=>{const s=values[i].trim(),n=Number(s.replace(',','.'));return !/^[+-]?(?:\d+(?:[.,]\d*)?|[.,]\d+)$/.test(s)||!Number.isFinite(n)||n<f.min||n>f.max||(f.integer&&!Number.isInteger(n))});
  const report=[item.title,'Исходные данные',...inputs,'Результаты',...results.map(r=>r.label+': '+r.formula+' = '+fmt(r.value)+' '+r.unit),'Учебный расчёт; применимость к реальной обработке требует проверки.'].join('\n');
  async function copy(){try{await navigator.clipboard.writeText(report);C('Расчёт скопирован.')}catch{C('Копирование недоступно. Выделите текст отчёта вручную.')}}
  return <article className="panel"><h2>{item.title}</h2><h3>1. Исходные данные</h3>{item.fields.map((f,i)=><label key={f.label}>{f.label}{f.unit?' · '+f.unit:''}<input className="search" inputMode={f.integer?'numeric':'decimal'} maxLength={32} aria-invalid={invalid[i]} aria-describedby={'field-hint-'+i} value={values[i]} onChange={e=>{V(old=>old.map((v,k)=>k===i?e.target.value:v));C('')}}/><small id={'field-hint-'+i}>{invalid[i]?'Недопустимое значение. ':''}Диапазон: {fmt(f.min)} … {fmt(f.max)}{f.integer?' · целое число':''}</small></label>)}<button onClick={()=>{V(item.fields.map(f=>f.value));C('')}}>Загрузить учебный пример</button><h3>2. Формулы и результаты</h3><div aria-live="polite">{results.length?results.map(r=><section key={r.label}><small>{r.label}</small><h3>{fmt(r.value)} {r.unit}</h3><code>{r.formula}</code></section>):<p>Проверьте диапазоны полей и физические соотношения исходных данных.</p>}</div>{results.length>0&&<><h3>3. Отчёт расчёта</h3><details><summary>Исходные данные и формулы</summary><pre style={{whiteSpace:'pre-wrap',overflowWrap:'anywhere'}}>{report}</pre></details><button onClick={copy}>Копировать расчёт</button><p role="status">{copyStatus}</p></>}</article>
}
export function EngineeringTools(){const [index,I]=useState(0);return <><p>Единый центр инженерных расчётов. Выберите задачу и введите исходные данные. Результаты обновляются автоматически.</p><div className="lab"><section className="panel"><h2>Расчётные модули</h2><div className="lessonlist">{suites.map((s,i)=><button key={s.title} aria-pressed={i===index} className={i===index?'selected':''} onClick={()=>I(i)}>{s.title}</button>)}</div><p><small>Теоретические расчёты. Не учитываются разгон, ограничения станка, неопределённость измерений и реальные условия резания. Отрицательная разность при посадке означает натяг.</small></p></section><Suite key={index} index={index}/></div></>}
