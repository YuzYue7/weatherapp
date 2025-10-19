export const $ = s => document.querySelector(s);

export function formatTemp(c, unit) {
  if (unit === "F") return `${Math.round(c * 9 / 5 + 32)}°F`;
  if (unit === "K") return `${Math.round(c + 273.15)}K`;
  return `${Math.round(c)}°C`;
}

export function fmtHour(t) {
  const d = new Date(t);
  return d.getHours().toString().padStart(2, "0") + ":00";
}

export function fmtWeekday(dateStr) {
  const d = new Date(dateStr);
  const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const weekday = days[d.getDay()];
  const month = d.getMonth() + 1;
  const day = d.getDate();
  return `${month}/${day} ${weekday}`;
}

export function codeToDesc(code) {
  const map = {
    0: "Clear sky",
    1: "Mainly clear",
    2: "Partly cloudy",
    3: "Overcast",
    45: "Fog",
    48: "Depositing rime fog",
    51: "Light drizzle",
    53: "Moderate drizzle",
    55: "Dense drizzle",
    56: "Freezing drizzle",
    57: "Dense freezing drizzle",
    61: "Slight rain",
    63: "Moderate rain",
    65: "Heavy rain",
    66: "Freezing rain",
    67: "Heavy freezing rain",
    71: "Slight snow",
    73: "Moderate snow",
    75: "Heavy snow",
    77: "Snow grains",
    80: "Slight rain showers",
    81: "Moderate rain showers",
    82: "Violent rain showers",
    85: "Slight snow showers",
    86: "Heavy snow showers",
    95: "Thunderstorm",
    96: "Thunderstorm with slight hail",
    99: "Thunderstorm with heavy hail"
  };
  return map[code] || "Unknown";
}

export function getWeatherIcon(code) {
  const map = {
    0: "sunset.png",                 
    1: "partly_cloudy.png",          
    2: "cloudy.png",                 
    3: "dense_fog.png",              
    45: "light_fog.png",             
    48: "dense_fog.png",             
    51: "light_rain.png",           
    53: "showers.png",              
    55: "heavy_rain.png",           
    56: "freezing_rain.png",         
    57: "freezing_rain.png",         
    61: "light_rain.png",           
    63: "showers.png",              
    65: "heavy_rain.png",           
    66: "freezing_rain.png",         
    67: "freezing_rain.png",         
    71: "snowfall.png",             
    73: "snow_showers.png",          
    75: "snowfall.png",             
    77: "sleet.png",                 
    80: "light_rain.png",            
    81: "showers.png",              
    82: "heavy_rain.png",            
    85: "snow_showers.png",     
    86: "snowfall.png",           
    95: "thunder.png",             
    96: "thunderstorm.png",         
    99: "thunderstorm.png",       
  };

  return map[code] || "windy.png"; 
}


export function themeHueByTemp(c) {
  const t = Math.max(-10, Math.min(35, c));
  const ratio = (t + 10) / 45;
  return Math.round(220 - 160 * ratio);
}
