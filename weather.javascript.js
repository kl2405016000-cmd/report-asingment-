async function getWeather() {
    const city = document.getElementById('city').value;
    const resultDiv = document.getElementById('result');
    
    const apiKey = '0ca8e5bb812f1bdf4b1266d7df241c52'; 
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric&lang=en`;
	
    if (city === "") {
        resultDiv.innerHTML = "<span style='color:red;'>Please enter a city name!</span>";
        return;
    }

    try {
        console.log("Fetching weather for:", city); 
        resultDiv.innerHTML = "Loading...";

        const response = await fetch(url);
        
        if (!response.ok) {
            const errorData = await response.json();
            console.error("API Error:", errorData);
            
            if (response.status === 401) {
                resultDiv.innerHTML = "Error 401: API Key is still activating. Please wait 30-60 minutes.";
            } else if (response.status === 404) {
                resultDiv.innerHTML = "Error 404: City not found.";
            } else {
                resultDiv.innerHTML = "Something went wrong. Check console (F12).";
            }
            return;
        }

        const data = await response.json();
        console.log("Data Received:", data); 
		
        const temp = Math.round(data.main.temp);
        const desc = data.weather[0].description;
        const icon = data.weather[0].icon;

        resultDiv.innerHTML = `
            <div style="margin-top: 20px; border-top: 1px solid #ccc; padding-top: 10px;">
                <h3>${data.name}, ${data.sys.country}</h3>
                <img src="https://openweathermap.org/img/wn/${icon}@2x.png" alt="weather icon">
                <p style="font-size: 24px; font-weight: bold;">${temp}°C</p>
                <p style="text-transform: capitalize;">${desc}</p>
                <p>Humidity: ${data.main.humidity}% | Wind: ${data.wind.speed} m/s</p>
            </div>
        `;

    } catch (error) {
        console.error("Network/System Error:", error);
        resultDiv.innerHTML = "Failed to connect to the server.";
    }
}