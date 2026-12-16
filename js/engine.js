import {CLUBS,LEAGUES,DEVELOPMENT,FIRST_NAMES,LAST_NAMES} from "./data.js";
const clamp=(n,min,max)=>Math.max(min,Math.min(max,n));
const pick=a=>a[Math.floor(Math.random()*a.length)];
export function newCareer(input){
 const age=Number(input.age||7),position=input.position||"Центральный нападающий",goalie=position==="Вратарь";
 const base=age<10?18:age<14?25:age<18?34:43;
 const attrs={speed:base+Math.floor(Math.random()*9),shooting:base+Math.floor(Math.random()*9),passing:base+Math.floor(Math.random()*9),defense:base+Math.floor(Math.random()*9),physical:Math.max(8,base-5+Math.floor(Math.random()*9)),stamina:base+Math.floor(Math.random()*9),goalie:goalie?base+Math.floor(Math.random()*12):8};
 const club=age<=13?{...CLUBS[0],league:age<=7?"Региональное первенство U7":age<=9?"Региональное первенство U9":age<=11?"Региональное первенство U11":"Региональное первенство U13"}:age<=17?CLUBS[2]:CLUBS[1];
 const state={version:2,player:{firstName:input.firstName||pick(FIRST_NAMES),lastName:input.lastName||pick(LAST_NAMES),age,position,country:input.country||"Россия",height:age*3+105,weight:age*2+15,hand:input.hand||"Левый",number:input.number||17,attributes:attrs,potential:clamp(72+Math.floor(Math.random()*25),65,98),morale:75,energy:100,fitness:100,experience:0,level:1,injury:null},club:{...club},career:{season:2026,month:9,day:1,dayCount:0,appearances:0,goals:0,assists:0,points:0,plusMinus:0,minutes:0,earned:0,contractSalary:0,contractEnd:2027,leaguePosition:1,played:0,wins:0,losses:0},wallet:{amount:0,currency:club.currency||"₽"},schedule:[],seasonTable:[],seasonStats:{played:0,wins:0,losses:0,goals:0,assists:0,points:0},nationalCallups:[],inbox:[{id:1,title:"Добро пожаловать в хоккей",body:"Твоя карьера начинается. Тренируйся, развивай навыки и доказывай, что достоин следующего уровня.",date:"1 сентября 2026",unread:true}],history:[],settings:{difficulty:"normal"}};
 createSeason(state);return state;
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
export function advanceDate(s,days){
 for(let i=0;i<days;i++){
  s.career.dayCount++;s.career.day++;
  const dim=new Date(s.career.season,s.career.month,0).getDate();
  if(s.career.day>dim){s.career.day=1;s.career.month++;if(s.career.month>12){s.career.month=1;s.career.season++}}
  if(s.career.month===9&&s.career.day===1&&s.career.dayCount>1){
   s.player.age++;
   if(s.club.tier==="Детская школа"||s.club.tier==="Академия"){
    const age=s.player.age;s.club.league=age<=7?"Региональное первенство U7":age<=9?"Региональное первенство U9":age<=11?"Региональное первенство U11":age<=13?"Региональное первенство U13":age<=15?"Первенство U15":age<=16?"Первенство U16":age<=18?"Юниорская лига U18":"Молодёжная лига U20";
    if(age>=14)s.club.tier="Академия";s.club.level=clamp(s.club.level+1,1,55);
   }
   const keys=s.player.position==="Вратарь"?["goalie","speed","stamina"]:["speed","shooting","passing","physical","stamina"];
   const key=pick(keys);if(s.player.attributes[key]<s.player.potential)s.player.attributes[key]=clamp(s.player.attributes[key]+1,0,s.player.potential);
   s.inbox.unshift({id:Date.now()+i,title:"Новый хоккейный сезон",body:"Тебе исполнилось "+s.player.age+". Начался новый этап развития и соревнований.",date:dateLabel(s.career),unread:true});
   s.seasonStats={played:0,wins:0,losses:0,goals:0,assists:0,points:0};s.nationalCallups=[];
   createSeason(s);
  }
  if(s.career.dayCount%30===0&&s.career.contractSalary>0){const payment=s.career.contractSalary;s.wallet.amount+=payment;s.career.earned+=payment;s.inbox.unshift({id:Date.now()+i,title:"Зарплата получена",body:"На твой счёт поступила зарплата: "+money(payment,s.wallet.currency)+".",date:dateLabel(s.career),unread:true})}
 }
}
function createSeason(s){
 const pool=CLUBS.filter(x=>x.name!==s.club.name&&x.country===s.club.country&&Math.abs(x.level-s.club.level)<=24);
 const fallback=CLUBS.filter(x=>x.name!==s.club.name&&Math.abs(x.level-s.club.level)<=28);
 let opponents=(pool.length>=4?pool:fallback).slice().sort((a,b)=>Math.abs(a.level-s.club.level)-Math.abs(b.level-s.club.level)).slice(0,7);
 if(opponents.length<7){
  const generated=["СШОР «Олимп»","Юность","Ледовая дружина","Северные звёзды","Авангард-Юниор","Метеор","Спартак-Регион"];
  for(const name of generated){if(opponents.length>=7)break;if(name!==s.club.name&&!opponents.some(x=>x.name===name))opponents.push({name,country:s.club.country,city:s.club.city,league:s.club.league,level:clamp(s.club.level+Math.floor(Math.random()*13)-6,5,96),tier:s.club.tier,currency:s.club.currency||"₽"})}
 }
 const teams=[s.club,...opponents];
 s.seasonTable=teams.map(t=>({name:t.name,played:0,wins:0,losses:0,points:0,gf:0,ga:0}));
 const fixtures=[];let rotation=teams.map(t=>t.name);const rounds=[];
 for(let r=0;r<teams.length-1;r++){
  const pairs=[];for(let i=0;i<teams.length/2;i++)pairs.push([rotation[i],rotation[teams.length-1-i]]);
  rounds.push(pairs);rotation=[rotation[0],rotation[rotation.length-1],...rotation.slice(1,-1)];
 }
 for(let half=0;half<2;half++)for(let r=0;r<rounds.length;r++){
  const pairs=rounds[r].map(pair=>half?[pair[1],pair[0]]:pair);
  const own=pairs.find(pair=>pair.includes(s.club.name));if(!own)continue;
  const otherGames=pairs.filter(pair=>!pair.includes(s.club.name));
  const offset=30+half*100+r*10,dt=new Date(Date.UTC(s.career.season,8,1+offset));
  fixtures.push({id:"r"+(fixtures.length+1),phase:"regular",round:half*rounds.length+r+1,day:dt.getUTCDate(),month:dt.getUTCMonth()+1,year:dt.getUTCFullYear(),opponent:own.find(n=>n!==s.club.name),home:!half?(r%2===0):(r%2!==0),otherGames,status:"upcoming"});
 }
 s.schedule=fixtures;s.playoffState="not_started";
}
function tableSort(s){return (s.seasonTable||[]).slice().sort((a,b)=>b.points-a.points||(b.gf-b.ga)-(a.gf-a.ga)||b.gf-a.gf)}
function ensureSeason(s){
 if(!Array.isArray(s.schedule))s.schedule=[];
 if(!Array.isArray(s.seasonTable)||!s.seasonTable.length||!s.seasonStats){s.seasonStats=s.seasonStats||{played:s.career.played||0,wins:s.career.wins||0,losses:s.career.losses||0,goals:s.career.goals||0,assists:s.career.assists||0,points:s.career.points||0};createSeason(s)}
 if(!Array.isArray(s.nationalCallups))s.nationalCallups=[];
}
export function ensureCareerSeason(s){ensureSeason(s)}
function preparePlayoffs(s){
 if(s.playoffState!=="not_started")return;
 s.playoffState="finished";const table=tableSort(s),me=table.findIndex(t=>t.name===s.club.name);
 if(me<0||me>3){s.inbox.unshift({id:Date.now(),title:"Сезон завершён",body:"Команда завершила регулярный чемпионат вне зоны плей-офф. Следующий сезон начнётся в сентябре.",date:dateLabel(s.career),unread:true});return}
 const semiPairs=[[table[0],table[3]],[table[1],table[2]]];
 const ownPair=semiPairs.find(pair=>pair.some(t=>t.name===s.club.name));
 const otherPair=semiPairs.find(pair=>pair!==ownPair);
 const opponent=ownPair.find(t=>t.name!==s.club.name);
 const otherA=CLUBS.find(x=>x.name===otherPair[0].name),otherB=CLUBS.find(x=>x.name===otherPair[1].name);
 const strengthA=otherA?.level||50,strengthB=otherB?.level||50;
 s.playoffOpponentWinner=Math.random()<clamp(.5+(strengthA-strengthB)*.012,.15,.85)?otherPair[0].name:otherPair[1].name;
 s.playoffState="semifinal";
 const dt=new Date(Date.UTC(s.career.season,2,25));
 s.schedule.push({id:"semi-"+s.career.season,phase:"playoff",round:1,day:dt.getUTCDate(),month:dt.getUTCMonth()+1,year:dt.getUTCFullYear(),opponent:opponent.name,home:true,status:"upcoming"});
 s.inbox.unshift({id:Date.now(),title:"Выход в плей-офф!",body:"Команда заняла "+(me+1)+"-е место и сыграет в полуфинале. Впереди борьба за чемпионство.",date:dateLabel(s.career),unread:true});
}

export function nextOpponent(state){const candidates=CLUBS.filter(c=>c.level>=Math.max(8,state.club.level-12)&&c.level<=state.club.level+12&&c.name!==state.club.name);return pick(candidates.length?candidates:CLUBS.slice(0,5))}
export function playMatch(state){
 ensureSeason(state);const p=state.player,c=state.career;
 if(p.energy<20)return {ok:false,message:"Слишком мало энергии. Восстановись перед матчем."};
 let fixture=state.schedule.find(x=>x.status==="upcoming");
 if(!fixture&&state.schedule.filter(x=>x.phase==="regular").every(x=>x.status==="played")){preparePlayoffs(state);fixture=state.schedule.find(x=>x.status==="upcoming")}
 if(!fixture)return {ok:false,message:"В этом сезоне больше нет запланированных матчей."};
 const target=Date.UTC(fixture.year,fixture.month-1,fixture.day),now=Date.UTC(c.season,c.month-1,c.day);
 if(target>now)advanceDate(state,Math.ceil((target-now)/86400000));
 const opponent=CLUBS.find(x=>x.name===fixture.opponent)||{name:fixture.opponent,level:state.club.level};
 const rating=overall(p),form=(p.energy+p.fitness+p.morale)/300,teamFactor=(state.club.level-opponent.level)*.035;
 const expected=clamp(.35+(rating-35)*.008+teamFactor+(form-.7)*.25,.12,.88);
 const win=Math.random()<expected;let goals=win?2+Math.floor(Math.random()*4):Math.floor(Math.random()*4),oppGoals=win?Math.floor(Math.random()*3):2+Math.floor(Math.random()*3);if(goals===oppGoals){if(win)goals++;else oppGoals++}
 const isGoalie=p.position==="Вратарь",scored=isGoalie?0:(Math.random()<(p.attributes.shooting/100)*.36?1:0),assists=!isGoalie&&Math.random()<(p.attributes.passing/100)*.42?1:0;
 const played=p.energy<45?Math.floor(8+Math.random()*9):Math.floor(12+Math.random()*12);
 const result={date:dateLabel(c),opponent:opponent.name,score:`${goals} : ${oppGoals}`,win:goals>oppGoals,goals:scored,assists,minutes:played,phase:fixture.phase,home:fixture.home};
 fixture.status="played";fixture.result=result.score;
 c.appearances++;c.played++;c.goals+=scored;c.assists+=assists;c.points+=scored+assists;c.minutes+=played;c.plusMinus+=goals>oppGoals?1:-1;if(goals>oppGoals)c.wins++;else c.losses++;
 const me=state.seasonTable.find(t=>t.name===state.club.name),opp=state.seasonTable.find(t=>t.name===opponent.name);
 if(me){me.played++;me.gf+=goals;me.ga+=oppGoals;if(goals>oppGoals){me.wins++;me.points+=3}else{me.losses++;if(goals===oppGoals)me.points++}}
 if(opp){opp.played++;opp.gf+=oppGoals;opp.ga+=goals;if(oppGoals>goals){opp.wins++;opp.points+=3}else{opp.losses++;if(oppGoals===goals)opp.points++}}
 for(const pair of fixture.otherGames||[]){
  const home=state.seasonTable.find(t=>t.name===pair[0]),away=state.seasonTable.find(t=>t.name===pair[1]);if(!home||!away)continue;
  const homeClub=CLUBS.find(x=>x.name===pair[0]),awayClub=CLUBS.find(x=>x.name===pair[1]);
  const homeRating=homeClub?.level||state.club.level,awayRating=awayClub?.level||state.club.level;
  const homeWins=Math.random()<clamp(.5+(homeRating-awayRating)*.012,.15,.85);let hg=homeWins?2+Math.floor(Math.random()*4):Math.floor(Math.random()*4),ag=homeWins?Math.floor(Math.random()*3):2+Math.floor(Math.random()*3);if(hg===ag){if(homeWins)hg++;else ag++}
  home.played++;away.played++;home.gf+=hg;home.ga+=ag;away.gf+=ag;away.ga+=hg;
  if(hg>ag){home.wins++;home.points+=3;away.losses++}else{away.wins++;away.points+=3;home.losses++}
 }
 state.seasonStats.played++;state.seasonStats.goals+=scored;state.seasonStats.assists+=assists;state.seasonStats.points+=scored+assists;if(goals>oppGoals){state.seasonStats.wins++}else state.seasonStats.losses++;
 p.experience+=15+played;p.energy=clamp(p.energy-32,0,100);p.fitness=clamp(p.fitness-12,0,100);p.morale=clamp(p.morale+(goals>oppGoals?4:-3),0,100);
 if(p.experience>=p.level*100){p.level++;p.potential=clamp(p.potential,overall(p),99);p.attributes[isGoalie?"goalie":"shooting"]=clamp(p.attributes[isGoalie?"goalie":"shooting"]+1,0,99)}
 state.history.unshift(result);state.inbox.unshift({id:Date.now(),title:goals>oppGoals?"Победа команды":"Итоги матча",body:`Матч против ${opponent.name} завершён со счётом ${result.score}. Твой вклад: ${scored} гол., ${assists} ассист., ${played} мин.`,date:dateLabel(c),unread:true});
 if(fixture.phase==="playoff"){
  if(goals>oppGoals&&state.playoffState==="semifinal"){
   state.playoffState="final";const finalDate=new Date(Date.UTC(c.season,c.month-1,c.day+7));
   const other=state.playoffOpponentWinner;
   state.schedule.push({id:"final-"+c.season,phase:"playoff",round:2,day:finalDate.getUTCDate(),month:finalDate.getUTCMonth()+1,year:finalDate.getUTCFullYear(),opponent:other||"Соперник по финалу",home:true,status:"upcoming"});
   state.inbox.unshift({id:Date.now()+1,title:"Команда вышла в финал!",body:"Полуфинал пройден. Следующий матч определит чемпиона.",date:dateLabel(c),unread:true});
  }else if(state.playoffState==="semifinal"){state.playoffState="eliminated";state.inbox.unshift({id:Date.now()+2,title:"Завершение плей-офф",body:"Команда завершила выступление в полуфинале.",date:dateLabel(c),unread:true})}
  else if(state.playoffState==="final"){state.playoffState=goals>oppGoals?"champion":"runner_up";state.inbox.unshift({id:Date.now()+3,title:goals>oppGoals?"ЧЕМПИОНЫ!":"Серебро чемпионата",body:goals>oppGoals?"Команда выиграла финал и стала чемпионом сезона!":"Команда завершила сезон финалистом чемпионата.",date:dateLabel(c),unread:true})}
 }else if(state.schedule.filter(x=>x.phase==="regular").every(x=>x.status==="played"))preparePlayoffs(state);
 if(p.age>=16&&overall(p)>=48&&!state.nationalCallups.some(x=>x.season===c.season)&&Math.random()<clamp(.04+(overall(p)-48)*.012+(p.age-16)*.015,.04,.45)){
  const callup={season:c.season,country:p.country,date:dateLabel(c),status:"Приглашение получено"};state.nationalCallups.unshift(callup);
  state.inbox.unshift({id:Date.now()+4,title:"Вызов в национальную сборную!",body:`Твои выступления привлекли внимание тренеров сборной ${p.country}. Приглашение на сбор получено.`,date:dateLabel(c),unread:true});
 }
 advanceDate(state,1);return {ok:true,result};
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
