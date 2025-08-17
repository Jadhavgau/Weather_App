let sunIcon = document.querySelector(".sunIcon");

sunIcon.addEventListener("click", () => {
    document.querySelector("body").classList.add("active");
    document.querySelector(".container").classList.add("active2");
});

let btn = document.querySelector("#btn1");

btn.addEventListener("click", async function () {
    let cityInput = document.querySelector("#cityInput");
    let city = cityInput.value;
    let resultDiv = document.querySelector("#result");
    
    cityInput.addEventListener("input", () => {
        if (cityInput.value.trim() === "") {
            resultDiv.innerText = "";
        }
    });

    if (city === "") {
        resultDiv.innerText = "Please enter a city name";
        return;
    }

    try {
        let apiKey = "3fe7c4e7fc8ab53fb8907f2da7b0d996"; 
        
        let url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;
        let res = await axios.get(url);
        let currentTemp = res.data.main.temp;
        
        let forecastUrl = `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${apiKey}&units=metric`;
        let forecastRes = await axios.get(forecastUrl);

        let forecastList = forecastRes.data.list.slice(0, 5); 

        let output = ` Current Temperature in ${city}: ${currentTemp}°C\n\n Forecast:\n`;
        forecastList.forEach(day => {
            output += `${day.dt_txt} → ${day.main.temp}°C\n`;
        });

        resultDiv.innerText = output;
    } catch (e) {
        resultDiv.innerText = " City not found or API error!";
    }
});