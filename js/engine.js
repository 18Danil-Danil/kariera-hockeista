import {CLUBS,LEAGUES,DEVELOPMENT,FIRST_NAMES,LAST_NAMES} from "./data.js";
const clamp=(n,min,max)=>Math.max(min,Math.min(max,n));
const pick=a=>a[Math.floor(Math.random()*a.length)];
export function newCareer(input){
 const age=Number(input.age||7),position=input.position||"Центральный нападающий";
 const goalie=position==="Вратарь";
 const base=age<10?18:age<14?25:age<18?34:43;
 const attrs={speed:base+Math.floor(Math.random()*9),shooting:base+Math.floor(Math.random()*9),passing:base+Math.floor(Math.random()*9),defense:base+Math.floor(Math.random()*9),physical:Math.max(8,base-5+Math.floor(Math.random()*9)),stamina:base+Math.floor(Math.random()*9),goalie:goalie?base+Math.floor(Math.random()*12):8};
 const club=age<=13?{...CLUBS[0],league:age<=8?"Региональное первенство U7":age<=10?"Региональное первенство U9":age<=12?"Региональное первенство U11":"Региональное первенство U13"}:age<=17?CLUBS[2]:CLUBS[1];
 return {version:1,player:{firstName:input.firstName||pick(FIRST_NAMES),lastName:input.lastName||pick(LAST_NAMES),age,position,country:input.country||"Россия",height:age*3+105,weight:age*2+15,hand:input.hand||"Левый",number:input.number||17,attributes:attrs,potential:clamp(72+Math.floor(Math.random()*25),65,98),morale:75,energy:100,fitness:100,experience:0,level:1,injury:null},club:{...club},career:{season:2026,month:9,day:1,dayCount:0,appearances:0,goals:0,assists:0,points:0,plusMinus:0,minutes:0,earned:0,contractSalary:0,contractEnd:2027,leaguePosition:1,played:0,wins:0,losses:0},wallet:{amount:0,currency:"₽"},schedule:[],inbox:[{id:1,title:"Добро пожаловать в хоккей",body:"Твоя карьера начинается. Тренируйся, развивай навыки и доказывай, что достоин следующего уровня.",date:"1 сентября 2026",unread:true}],history:[],settings:{difficulty:"normal"}};
}
export function overall(p){const a=p.attributes;const vals=p.position==="Вратарь"?[a.goalie,a.speed,a.stamina,a.passing,a.physical]:[a.speed,a.shooting,a.passing,a.defense,a.physical,a.stamina];return Math.round(vals.reduce((x,y)=>x+y,0)/vals.length)}
export function dateLabel(c){const months=["января","февраля","марта","апреля","мая","июня","июля","августа","сентября","октября","ноября","декабря"];return `${c.day} ${months[c.month-1]} ${c.season}`}
export function money(n,currency="₽"){return new Intl.NumberFormat("ru-RU",{maximumFractionDigits:0}).format(n)+" "+currency}
export function train(state,skill){
 const p=state.player;if(p.energy<18)return {ok:false,message:"Недостаточно энергии. Отдохни перед тренировкой."};
 const gain=skill==="random"?pick(Object.keys(p.attributes).filter(k=>k!=="goalie"||p.position==="Вратарь")):skill;
 const before=p.attributes[gain];p.attributes[gain]=clamp(before+(Math.random()<.25?2:1),5,99);p.energy=clamp(p.energy-18,0,100);p.fitness=clamp(p.fitness-4,0,100);p.experience+=8;
 return {ok:true,message:"Тренировка завершена: навык улучшен.",skill:gain};
}
export function rest(state){state.player.energy=clamp(state.player.energy+35,0,100);state.player.fitness=clamp(state.player.fitness+18,0,100);state.player.morale=clamp(state.player.morale+3,0,100);advanceDate(state,1);return "Восстановление завершено. Прошёл один день."}
export function advanceDate(s,days){for(let i=0;i<days;i++){s.career.dayCount++;s.career.day++;const dim=new Date(s.career.season,s.career.month,0).getDate();if(s.career.day>dim){s.career.day=1;s.career.month++;if(s.career.month>12){s.career.month=1;s.career.season++}}if(s.career.month===9&&s.career.day===1&&s.career.dayCount>1){s.player.age++;if(s.club.tier==="Детская школа"||s.club.tier==="Академия"){const a=s.player.age;s.club.league=a<=8?"Региональное первенство U7":a<=10?"Региональное первенство U9":a<=12?"Региональное первенство U11":a<=13?"Региональное первенство U13":a<=15?"Первенство U15":a<=16?"Первенство U16":a<=18?"Юниорская лига U18":"Молодёжная лига U20";if(a>=14)s.club.tier="Академия";s.club.level=clamp(s.club.level+1,1,55)}const keys=s.player.position==="Вратарь"?["goalie","speed","stamina"]:["speed","shooting","passing","physical","stamina"];const key=pick(keys);if(s.player.attributes[key]<s.player.potential)s.player.attributes[key]=clamp(s.player.attributes[key]+1,0,s.player.potential);s.inbox.unshift({id:Date.now()+i,title:"Новый хоккейный сезон",body:"Тебе исполнилось "+s.player.age+". Начался новый этап развития и соревнований.",date:dateLabel(s.career),unread:true})}if(s.career.dayCount%30===0&&s.career.contractSalary>0){const payment=s.career.contractSalary;s.wallet.amount+=payment;s.career.earned+=payment;s.inbox.unshift({id:Date.now()+i,title:"Зарплата получена",body:"На твой счёт поступила зарплата: "+money(payment,s.wallet.currency)+".",date:dateLabel(s.career),unread:true})}}}
export function nextOpponent(state){const candidates=CLUBS.filter(c=>c.level>=Math.max(8,state.club.level-12)&&c.level<=state.club.level+12&&c.name!==state.club.name);return pick(candidates.length?candidates:CLUBS.slice(0,5))}
export function playMatch(state){
 const p=state.player,c=state.career;if(p.energy<20)return {ok:false,message:"Слишком мало энергии. Восстановись перед матчем."};
 const opponent=nextOpponent(state);const rating=overall(p);const form=(p.energy+p.fitness+p.morale)/300;const teamFactor=(state.club.level-opponent.level)*.035;
 const expected=clamp(.35+(rating-35)*.008+teamFactor+(form-.7)*.25,.12,.88);
 const win=Math.random()<expected;const goals=win?2+Math.floor(Math.random()*4):Math.floor(Math.random()*4);const oppGoals=win?Math.floor(Math.random()*3):2+Math.floor(Math.random()*3);
 const isGoalie=p.position==="Вратарь";const scored=isGoalie?0:(Math.random()<(p.attributes.shooting/100)*.36?1:0);const assists=!isGoalie&&Math.random()<(p.attributes.passing/100)*.42?1:0;
 const played= p.energy<45?Math.floor(8+Math.random()*9):Math.floor(12+Math.random()*12);
 const result={date:dateLabel(c),opponent:opponent.name,score:`${goals} : ${oppGoals}`,win:goals>oppGoals,goals:scored,assists,minutes:played};
 c.appearances++;c.played++;c.goals+=scored;c.assists+=assists;c.points+=scored+assists;c.minutes+=played;c.plusMinus+=goals>oppGoals?1:-1;if(goals>oppGoals)c.wins++;else c.losses++;p.experience+=15+played;p.energy=clamp(p.energy-32,0,100);p.fitness=clamp(p.fitness-12,0,100);p.morale=clamp(p.morale+(goals>oppGoals?4:-3),0,100);
 if(p.experience>=p.level*100){p.level++;p.potential=clamp(p.potential,overall(p),99);p.attributes[isGoalie?"goalie":"shooting"]=clamp(p.attributes[isGoalie?"goalie":"shooting"]+1,0,99)}
 state.history.unshift(result);state.inbox.unshift({id:Date.now(),title:goals>oppGoals?"Победа команды":"Итоги матча",body:`Матч против ${opponent.name} завершён со счётом ${result.score}. Твой вклад: ${scored} гол., ${assists} ассист., ${played} мин.`,date:dateLabel(c),unread:true});
 advanceDate(state,3);return {ok:true,result};
}
export function promote(state){
 const p=state.player, current=state.club;
 const tierAllowed=c=>{
  if(p.age<13)return ["Детская школа","Академия","Юношеский"].includes(c.tier)&&c.level<=45;
  if(p.age<16)return ["Академия","Юношеский","Молодёжный"].includes(c.tier)&&c.level<=68;
  if(p.age<18)return ["Юношеский","Молодёжный","Профессиональный"].includes(c.tier)&&c.level<=82;
  return ["Молодёжный","Профессиональный","Элитный"].includes(c.tier);
 };
 const candidates=CLUBS.filter(c=>c.name!==current.name&&c.level>=current.level+5&&c.level<=current.level+32&&tierAllowed(c));
 if(!candidates.length)return {ok:false,message:"На этом возрастном этапе подходящих предложений в каталоге пока нет. Продолжай играть и развиваться: список клубов расширяется по мере развития базы."};
 const club=candidates.sort((a,b)=>Math.abs(a.level-(overall(p)+8))-Math.abs(b.level-(overall(p)+8)))[0];
 if(overall(p)<club.level-27)return {ok:false,message:"Пока рано переходить на этот уровень. Нужны более высокий рейтинг и игровая практика."};
 state.club={...club};state.wallet.currency=club.currency;state.career.contractSalary=club.salary;state.career.contractEnd=state.career.season+1;
 state.inbox.unshift({id:Date.now(),title:"Новый этап карьеры",body:`Ты перешёл в ${club.name} (${club.league}). Уровень клуба: ${club.level}. Условия контракта будут зависеть от статуса игрока и уровня команды.`,date:dateLabel(state.career),unread:true});
 return {ok:true,message:`Переход оформлен: ${club.name}`};
}
export function signIncome(state){const salary=state.career.contractSalary;if(!salary)return 0;const daily=Math.round(salary/30);state.wallet.amount+=daily;state.career.earned+=daily;return daily}
export {DEVELOPMENT};
