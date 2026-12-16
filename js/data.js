export const POSITIONS = ["Центральный нападающий","Левый нападающий","Правый нападающий","Защитник","Вратарь"];
export const COUNTRIES = ["Россия","Канада","США","Швеция","Финляндия","Чехия","Словакия","Швейцария","Германия","Беларусь","Казахстан","Латвия","Дания","Норвегия","Франция"];
export const PATHWAYS = [
 {id:"ru",country:"Россия",city:"Рязань",club:"Академия хоккея",league:"Региональное первенство U7",tier:1,level:12,currency:"₽",salary:0},
 {id:"ca",country:"Канада",city:"Торонто",club:"Toronto Jr. Academy",league:"Ontario U7 Development",tier:1,level:13,currency:"C$",salary:0},
 {id:"se",country:"Швеция",city:"Стокгольм",club:"Stockholm Hockey Academy",league:"U7 Regional Series",tier:1,level:13,currency:"kr",salary:0},
 {id:"fi",country:"Финляндия",city:"Хельсинки",club:"Helsinki Junior Hockey",league:"U7 Aluesarja",tier:1,level:12,currency:"€",salary:0}
];
export const LEAGUES = [
 {id:"u7",name:"Региональные турниры U7",stage:"Детский хоккей",age:7,level:10,region:"Мир"},
 {id:"u9",name:"Региональные первенства U9",stage:"Детский хоккей",age:9,level:13,region:"Мир"},
 {id:"u11",name:"Региональные первенства U11",stage:"Детский хоккей",age:11,level:17,region:"Мир"},
 {id:"u13",name:"Региональные первенства U13",stage:"Детский хоккей",age:13,level:22,region:"Мир"},
 {id:"u15",name:"Первенства U15",stage:"Юношеский хоккей",age:15,level:30,region:"Мир"},
 {id:"u16",name:"Первенства U16",stage:"Юношеский хоккей",age:16,level:36,region:"Мир"},
 {id:"u17",name:"Первенства U17",stage:"Юношеский хоккей",age:17,level:42,region:"Мир"},
 {id:"u18",name:"Лиги U18",stage:"Юниорский хоккей",age:18,level:49,region:"Мир"},
 {id:"u20",name:"Молодёжные лиги U20",stage:"Молодёжный хоккей",age:20,level:57,region:"Мир"},
 {id:"pro",name:"Профессиональные лиги",stage:"Профессиональный хоккей",age:21,level:65,region:"Мир"},
 {id:"national",name:"Национальные сборные",stage:"Международный хоккей",age:18,level:78,region:"Мир"},
 {id:"nhl",name:"NHL",stage:"Элитный хоккей",age:20,level:92,region:"Северная Америка"}
];
export const CLUBS = [
 {name:"Академия хоккея (Рязань)",country:"Россия",city:"Рязань",league:"Региональная лига U7",level:12,tier:"Детская школа",salary:0,currency:"₽"},
 {name:"Динамо Москва",country:"Россия",city:"Москва",league:"МХЛ",level:68,tier:"Молодёжный",salary:90000,currency:"₽"},
 {name:"Красная Машина Юниор",country:"Россия",city:"Москва",league:"Юниорские соревнования",level:62,tier:"Академия",salary:45000,currency:"₽"},
 {name:"СКА-1946",country:"Россия",city:"Санкт-Петербург",league:"МХЛ",level:75,tier:"Молодёжный",salary:140000,currency:"₽"},
 {name:"Локо",country:"Россия",city:"Ярославль",league:"МХЛ",level:78,tier:"Молодёжный",salary:160000,currency:"₽"},
 {name:"Локомотив",country:"Россия",city:"Ярославль",league:"КХЛ",level:91,tier:"Профессиональный",salary:1800000,currency:"₽"},
 {name:"Трактор",country:"Россия",city:"Челябинск",league:"КХЛ",level:88,tier:"Профессиональный",salary:1500000,currency:"₽"},
 {name:"ХК Рязань-ВДВ",country:"Россия",city:"Рязань",league:"ВХЛ",level:73,tier:"Профессиональный",salary:450000,currency:"₽"},
 {name:"Toronto Marlboros",country:"Канада",city:"Торонто",league:"GTHL",level:35,tier:"Юношеский",salary:0,currency:"C$"},
 {name:"London Knights",country:"Канада",city:"Лондон",league:"OHL",level:76,tier:"Молодёжный",salary:0,currency:"C$"},
 {name:"Oshawa Generals",country:"Канада",city:"Ошава",league:"OHL",level:73,tier:"Молодёжный",salary:0,currency:"C$"},
 {name:"Toronto Marlies",country:"Канада",city:"Торонто",league:"AHL",level:83,tier:"Профессиональный",salary:85000,currency:"C$"},
 {name:"Toronto Maple Leafs",country:"Канада",city:"Торонто",league:"NHL",level:94,tier:"Элитный",salary:950000,currency:"$"},
 {name:"Montreal Canadiens",country:"Канада",city:"Монреаль",league:"NHL",level:89,tier:"Элитный",salary:900000,currency:"$"},
 {name:"Boston Bruins",country:"США",city:"Бостон",league:"NHL",level:92,tier:"Элитный",salary:1000000,currency:"$"},
 {name:"Chicago Blackhawks",country:"США",city:"Чикаго",league:"NHL",level:86,tier:"Элитный",salary:850000,currency:"$"},
 {name:"Frölunda HC",country:"Швеция",city:"Гётеборг",league:"SHL",level:84,tier:"Профессиональный",salary:42000,currency:"€"},
 {name:"Djurgårdens IF",country:"Швеция",city:"Стокгольм",league:"HockeyAllsvenskan",level:73,tier:"Профессиональный",salary:26000,currency:"€"},
 {name:"Tappara",country:"Финляндия",city:"Тампере",league:"Liiga",level:85,tier:"Профессиональный",salary:48000,currency:"€"},
 {name:"HC Sparta Praha",country:"Чехия",city:"Прага",league:"Extraliga",level:82,tier:"Профессиональный",salary:39000,currency:"€"},
 {name:"Eisbären Berlin",country:"Германия",city:"Берлин",league:"DEL",level:83,tier:"Профессиональный",salary:41000,currency:"€"},
 {name:"ZSC Lions",country:"Швейцария",city:"Цюрих",league:"National League",level:87,tier:"Профессиональный",salary:65000,currency:"€"},
 {name:"Dinamo Minsk",country:"Беларусь",city:"Минск",league:"КХЛ",level:82,tier:"Профессиональный",salary:600000,currency:"₽"},
 {name:"Barys Astana",country:"Казахстан",city:"Астана",league:"КХЛ",level:76,tier:"Профессиональный",salary:430000,currency:"₽"}
];
export const DEVELOPMENT = {speed:0.72,shooting:0.7,passing:0.68,defense:0.67,physical:0.65,stamina:0.8,goalie:0.7};
export const FIRST_NAMES = ["Александр","Даниил","Максим","Артём","Илья","Матвей","Егор","Кирилл","Михаил","Никита","Тимур","Андрей","Лев","Роман","Ярослав"];
export const LAST_NAMES = ["Иванов","Смирнов","Кузнецов","Попов","Соколов","Лебедев","Козлов","Новиков","Морозов","Петров","Волков","Зайцев","Павлов","Семёнов","Голубев"];
