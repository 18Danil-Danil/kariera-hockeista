import {CLUBS,COUNTRIES} from "./data.js";

export const AGE_STAGES = [
 {id:"u7",label:"U7",min:6,max:7,kind:"Детская школа",competition:"Фестивали и региональные турниры",next:"u9"},
 {id:"u9",label:"U9",min:8,max:9,kind:"Детская школа",competition:"Региональные первенства",next:"u11"},
 {id:"u11",label:"U11",min:10,max:11,kind:"Детско-юношеский хоккей",competition:"Региональные и межрегиональные турниры",next:"u13"},
 {id:"u13",label:"U13",min:12,max:13,kind:"Детско-юношеский хоккей",competition:"Первенства регионов и страны",next:"u15"},
 {id:"u15",label:"U15",min:14,max:15,kind:"Юношеский хоккей",competition:"Национальные первенства",next:"u16"},
 {id:"u16",label:"U16",min:15,max:16,kind:"Юношеский хоккей",competition:"Элитные и региональные дивизионы",next:"u18"},
 {id:"u18",label:"U18",min:16,max:18,kind:"Юниорский хоккей",competition:"Юниорские лиги и чемпионаты мира",next:"u20"},
 {id:"u20",label:"U20",min:18,max:20,kind:"Молодёжный хоккей",competition:"Молодёжные лиги и международные турниры",next:"pro"},
 {id:"pro",label:"Профессионалы",min:18,max:99,kind:"Профессиональный хоккей",competition:"Национальные лиги и международные кубки",next:null}
];

export const WORLD_COUNTRIES = [
 {name:"Россия",code:"RU",currency:"₽",regions:["Москва","Санкт-Петербург","Ярославская область","Рязанская область","Челябинская область","Татарстан"]},
 {name:"Канада",code:"CA",currency:"C$",regions:["Онтарио","Квебек","Альберта","Британская Колумбия","Манитоба"]},
 {name:"США",code:"US",currency:"$",regions:["Массачусетс","Мичиган","Миннесота","Нью-Йорк","Иллинойс"]},
 {name:"Швеция",code:"SE",currency:"kr",regions:["Стокгольм","Вестра-Гёталанд","Сконе","Вестерботтен"]},
 {name:"Финляндия",code:"FI",currency:"€",regions:["Уусимаа","Пирканмаа","Сатакунта","Северная Остроботния"]},
 {name:"Чехия",code:"CZ",currency:"Kč",regions:["Прага","Моравскосилезский край","Южноморавский край"]},
 {name:"Словакия",code:"SK",currency:"€",regions:["Братиславский край","Кошицкий край","Жилинский край"]},
 {name:"Швейцария",code:"CH",currency:"CHF",regions:["Цюрих","Берн","Цуг","Женева"]},
 {name:"Германия",code:"DE",currency:"€",regions:["Берлин","Бавария","Северный Рейн-Вестфалия","Баден-Вюртемберг"]},
 {name:"Беларусь",code:"BY",currency:"Br",regions:["Минск","Минская область","Гомельская область","Гродненская область"]},
 {name:"Казахстан",code:"KZ",currency:"₸",regions:["Астана","Алматы","Караганда","Усть-Каменогорск"]},
 {name:"Латвия",code:"LV",currency:"€",regions:["Рига","Видземе","Курземе"]},
 {name:"Дания",code:"DK",currency:"kr",regions:["Столичная область","Южная Дания","Центральная Ютландия"]},
 {name:"Норвегия",code:"NO",currency:"kr",regions:["Осло","Викен","Трёнделаг"]},
 {name:"Франция",code:"FR",currency:"€",regions:["Иль-де-Франс","Овернь — Рона — Альпы","Гранд-Эст"]}
];

const tierEconomy = {
 "Детская школа":{budget:1800000,staff:24,facilities:2,youth:35,rep:12,payroll:0},
 "Академия":{budget:12000000,staff:42,facilities:4,youth:82,rep:44,payroll:180000},
 "Юношеский":{budget:26000000,staff:48,facilities:4,youth:70,rep:48,payroll:250000},
 "Молодёжный":{budget:85000000,staff:62,facilities:5,youth:76,rep:68,payroll:1800000},
 "Профессиональный":{budget:650000000,staff:95,facilities:7,youth:58,rep:78,payroll:16000000},
 "Элитный":{budget:4200000000,staff:130,facilities:9,youth:62,rep:94,payroll:120000000}
};

export const WORLD_CLUBS = CLUBS.map((club,index)=>{
 const base=tierEconomy[club.tier]||tierEconomy["Профессиональный"];
 const region=(WORLD_COUNTRIES.find(c=>c.name===club.country)?.regions||[club.city])[index%((WORLD_COUNTRIES.find(c=>c.name===club.country)?.regions||[club.city]).length)];
 const factor=club.level/70;
 return {...club,id:"club-"+index,region,academyLevel:Math.min(10,Math.max(1,Math.round(base.youth/10))),facilities:base.facilities,staff:base.staff, reputation:Math.min(99,Math.round(base.rep*factor)),budget:Math.round(base.budget*factor),payrollBudget:Math.round(base.payroll*factor),developmentFocus:club.level<40?"Обучение базовым навыкам":club.level<65?"Подготовка к элитному юниорскому хоккею":"Результат и развитие профессионалов",dataStatus:"Демонстрационная игровая модель"};
});

export const WORLD_COMPETITIONS = [
 {country:"Россия",name:"Региональные первенства",age:"U7–U13",level:"Региональный",path:"Детские школы → межрегиональные турниры"},
 {country:"Россия",name:"Первенства России",age:"U14–U18",level:"Национальный",path:"Юношеские команды → юниорская сборная"},
 {country:"Россия",name:"МХЛ",age:"U18–U21",level:"Молодёжный",path:"Молодёжные клубы → профессиональные команды"},
 {country:"Россия",name:"ВХЛ / КХЛ",age:"Профессионалы",level:"Профессиональный / элитный",path:"Профессиональная карьера"},
 {country:"Канада",name:"GTHL и региональные ассоциации",age:"U7–U18",level:"Региональный / элитный",path:"Minor hockey → junior hockey"},
 {country:"Канада",name:"OHL / WHL / QMJHL",age:"U16–U20",level:"Главные юниорские лиги",path:"Junior hockey → NHL Draft"},
 {country:"США",name:"USHL / NCAA",age:"U17–U23",level:"Юниорский / студенческий",path:"Junior hockey → college / pro"},
 {country:"Швеция",name:"J18 / J20 Nationell",age:"U18 / U20",level:"Национальный",path:"Академии → SHL"},
 {country:"Финляндия",name:"U18 / U20 SM-sarja",age:"U18 / U20",level:"Национальный",path:"Академии → Liiga"},
 {country:"Международный хоккей",name:"Чемпионаты мира U18 / U20",age:"U18 / U20",level:"Сборные",path:"Отбор в национальную сборную"},
 {country:"Северная Америка",name:"NHL / AHL",age:"Профессионалы",level:"Элитный",path:"Draft / контракт → NHL"}
];

export function stageForAge(age){
 return AGE_STAGES.find(s=>age>=s.min&&age<=s.max)||AGE_STAGES[AGE_STAGES.length-1];
}
