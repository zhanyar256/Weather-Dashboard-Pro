function getWeather() {
    const city = document.getElementById('cityInput').value;
    if(!city) return;

    // Simulated professional API response structure
    const mockData = {
        Erbil: { temp: 28, condition: 'Sunny', humidity: 30, wind: 15 },
        London: { temp: 15, condition: 'Rainy', humidity: 80, wind: 25 },
        NewYork: { temp: 20, condition: 'Cloudy', humidity: 60, wind: 10 }
    };

    const data = mockData[city] || { temp: Math.floor(Math.random() * 30), condition: 'Clear', humidity: 50, wind: 10 };

    document.getElementById('cityName').innerText = city;
    document.getElementById('temperature').innerText = data.temp;
    document.getElementById('condition').innerText = data.condition;
    document.getElementById('humidity').innerText = data.humidity + '%';
    document.getElementById('windSpeed').innerText = data.wind + ' km/h';

    document.getElementById('weatherDisplay').classList.remove('hidden');
}
