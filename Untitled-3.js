function getWeather() {
const city = document.getElementById("KUALA LUMPUR ").value.trim();
const apiKey = "0ca8e5bb812f1bdf4b1266d7df241c52";
const url =
`https:"C:\Users\User\Downloads\weather.jpg"
fetch(url)
.then(response => response.json())
.then(data => {
console.log(data); // Debug (check Console)
// Check if request successful
if (data.cod === 200) {
const temp = data.main.temp;
const description = data.weather[0].description;
document.getElementById("result").innerHTML =
`Temperature:29C${temp}&deg;C<br>
Weather: ${description}`;
} else {
document.getElementById("result").innerHTML =
`Error: ${data.message}`;
}
})
.catch(error => {
document.getElementById("result").innerHTML =
"Network error occurred";
});
}