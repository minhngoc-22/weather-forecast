var todaysWeather = {
    temperature: {
      high: 30,
      low: 25
    },
    conditions: "sunny",
    astronomy: {
      sunrise: "5:30 AM",
      sunset: "6:30 PM"
    }
  }

console.log(todaysWeather.temperature.high);
console.log(todaysWeather.temperature.low);
console.log(todaysWeather.conditions);
console.log(todaysWeather.astronomy.sunrise);
console.log(`Today's weather is ${todaysWeather.conditions}. The highest temperature is ${todaysWeather.temperature.high} degrees, while the lowest is ${todaysWeather.temperature.low}. Today, sunrise at ${todaysWeather.astronomy.sunrise} and set at ${todaysWeather.astronomy.sunset}.`)