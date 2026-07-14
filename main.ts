// interface City {
//     name: string;
//     lat: number;
//     lon: number;
// }

// interface WeatherResult {
//     name: string;
//     temp: number;
//     windspeed: number;
// }

// const cities: City[] = [
//     { name: "Kyiv", lat: 50.45, lon: 30.52 },
//     { name: "Tokyo", lat: 35.68, lon: 139.69 },
//     { name: "London", lat: 51.51, lon: -0.13 },
//     { name: "New York", lat: 40.71, lon: -74.01 },
//     { name: "Sydney", lat: -33.87, lon: 151.21 },
//     { name: "Dubai", lat: 25.20, lon: 55.27 },
//     { name: "Berlin", lat: 52.52, lon: 13.40 },
// ];

// 1. getCitiesWeather(...cities: City[]): Promise<void>
// Promise.all + map
// Вывод: "Kyiv: 18°C | Tokyo: 24°C | ..."

// 2. getWindiestCity(...cities: City[]): Promise<void>
// Promise.all + reduce
// Найти город с наибольшей скоростью ветра
// Вывод: "Windiest city: Dubai (32 km/h)"

// 3. getCitiesWeatherSorted(...cities: City[]): Promise<void>
// Promise.all + sort по температуре от высокой к низкой
// Вывод: "Dubai: 38°C | Tokyo: 24°C | Kyiv: 18°C | ..."

// 4. getWeatherStats(...cities: City[]): Promise<void>
// Promise.all для получения данных
// reduce для подсчёта:
//   - средняя температура всех городов
//   - самый тёплый город
//   - самый холодный город
// Вывод:
// "Average: 21.4°C"
// "Hottest: Dubai (38°C)"
// "Coldest: London (8°C)"

// 5. getCitiesAbove(minTemp: number, ...cities: City[]): Promise<void>
// Promise.all → filter по температуре → map для вывода имён
// Вывод: "Cities above 20°C: Tokyo, Dubai, Sydney"

// 6. getWeatherReport(...cities: City[]): Promise<void>
// Promise.all для всех городов
// Возвращает объект WeatherReport:

// interface WeatherReport {
//     total: number;
//     hottest: WeatherResult;
//     coldest: WeatherResult;
//     windiest: WeatherResult;
//     aboveAverage: string[]; // города выше средней температуры
// }

// Вывод:
// "Total cities: 7"
// "Hottest: Dubai (38°C)"
// "Coldest: London (8°C)"
// "Windiest: Dubai (32 km/h)"
// "Above average temp: Tokyo, Dubai, Sydney, Berlin"

// Если застрял на задании 8 (три reduce):
// Напиши в Cursor Ask Mode: "У меня есть массив объектов с name и temp. Не пиши код — как найти среднее, максимум и минимум через reduce?"
// Если застрял на задании 10:
// Напиши в Cursor Ask Mode: "Я хочу собрать WeatherReport объект. Не пиши код — задай мне вопросы которые помогут разбить задачу на шаги."


//*Interfaces, arrays and objects

interface City {
    name: string;
    lat: number;
    lon: number;
}

interface OpenMeteoResponse {
    current_weather: {
        temperature: number;
        windspeed: number;
    };
}


const cities: City[] = [
    { name: "Kyiv", lat: 50.45, lon: 30.52 },
    { name: "Tokyo", lat: 35.68, lon: 139.69 },
    { name: "London", lat: 51.51, lon: -0.13 },
    { name: "New York", lat: 40.71, lon: -74.01 },
    { name: "Sydney", lat: -33.87, lon: 151.21 },
    { name: "Dubai", lat: 25.20, lon: 55.27 },
    { name: "Berlin", lat: 52.52, lon: 13.40 },
];



const getCitiesWeather = async (...cities: City[]): Promise<void> =>{
    let log = "";
    const report = await Promise.all(cities.map(async ({name, lat, lon})=>{
        const response = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true`);
        const responseJSON:OpenMeteoResponse = await response.json();
        log += `${name}: ${responseJSON.current_weather.temperature} | `
    }))
    console.log(log)
}

getCitiesWeather(...cities);




const getWindiestCity = async (...cities:City[]): Promise<void> =>{
    const reports = await Promise.all(cities.map(async ({name, lat, lon})=>{
        const response = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true`);
        const responseJSON:OpenMeteoResponse = await response.json();
        return {"name":name, "windspeed": responseJSON.current_weather.windspeed}
    }))
    const windiest = reports.reduce((current, max)=> current.windspeed > max.windspeed ? current:max);
    console.log(windiest)
}

getWindiestCity(...cities)