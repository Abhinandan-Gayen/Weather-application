document.getElementById("btn").addEventListener("click", async() =>{
    const cityName = document.getElementById("SearchCity").value.trim();
    if (!cityName) {
        alert("enter the city name");
        return;
    }

    const geo_url = `https://geocoding-api.open-meteo.com/v1/search?name=${cityName}`
    let response1 = await fetch(geo_url);
    let data1 = await response1.json()
    let name = data1.results[0].name;
    let country = data1.results[0].country;
    let latitude = data1.results[0].latitude;
    let longitude = data1.results[0].longitude;
    document.querySelector(".city").innerHTML = `${name}, ${country}`
    console.log(data1);
    
    
    const tempURL = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=wind_speed_10m,relative_humidity_2m&hourly=temperature_2m&daily=temperature_2m_min,temperature_2m_max`;
    let response2 = await fetch(tempURL);
    let data2 = await response2.json()
    //console.log("data2",data2);
    document.querySelector("#Wind").textContent = `${data2.current.wind_speed_10m} km/h`;
    document.querySelector("#Humidity").textContent = `${data2.current.relative_humidity_2m}%`;
    const timeArray = data2.hourly.time
    const temparray = data2.hourly.temperature_2m
    const targetTime = currentDateTime()
    const maxtemp = data2.daily.temperature_2m_max
    const mintemp = data2.daily.temperature_2m_min
    for(let i = 0; i < timeArray.length; i++){
        if(targetTime == timeArray[i]){
            const temp = temparray[i]
            document.querySelector("#time1").textContent = timeArray[i+1].substring(11)
            document.querySelector("#time2").textContent = timeArray[i+2].substring(11)
            document.querySelector("#time3").textContent = timeArray[i+3].substring(11)
            document.querySelector(".temp").innerHTML = `${temp}°C`;
            document.querySelector("#now").innerHTML = `${temp}°`;
            document.querySelector("#next1").innerHTML = `${temparray[i+1]}°`;
            document.querySelector("#next2").innerHTML = `${temparray[i+2]}°`;
            document.querySelector("#next3").innerHTML = `${temparray[i+3]}°`;
            document.querySelector("#day1").innerHTML = dayfounder(timeArray[i].substring(0, 10));
            const day2 = nextdate(timeArray[i].substring(0, 10))
            const day3 = nextdate(day2)
            const day4 = nextdate(day3)
            document.querySelector("#day2").innerHTML = dayfounder(nextdate(timeArray[i].substring(0, 10)));
            document.querySelector("#day3").innerHTML = dayfounder(day3);
            document.querySelector("#day4").innerHTML = dayfounder(day4);
            document.querySelector("#maxmin1").textContent = `${maxtemp[0]}° / ${mintemp[0]}°`
            document.querySelector("#maxmin2").textContent = `${maxtemp[1]}° / ${mintemp[1]}°`
            document.querySelector("#maxmin3").textContent = `${maxtemp[2]}° / ${mintemp[2]}°`
            document.querySelector("#maxmin4").textContent = `${maxtemp[3]}° / ${mintemp[3]}°`
            break;
        }
    }  
});
function dayfounder(date) {
    const Dateobj = new Date(date)
    return Dateobj.toLocaleDateString('en-US',{weekday:'long'})
}
//console.log(nextdate("2025-07-10"));
function nextdate(currentday) {
    const date = new Date(currentday)
    date.setDate(date.getDate()+1)
    return date.toISOString().split("T")[0]
}
function currentDateTime() {
    const a = 0;
    const now = new Date()
    const year = now.getFullYear();
    const months = String(now.getMonth() + 1).padStart(2,"0");
    const day = String(now.getDate()).padStart(2,"0");
    const hours = String(now.getHours()).padStart(2,"0");
    const minutes = String(a).padStart(2,"0");
    return `${year}-${months}-${day}T${hours}:${minutes}`
}

