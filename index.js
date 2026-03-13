let searchButton = document.querySelector("#searchButton");

searchButton.addEventListener("click", function () {
  let cityInput = document.querySelector("#cityName");
  let city = cityInput.value.trim();

  let apiKey = "937co746atd0df1ffb300a3fafb66a42";
  let apiUrl = `https://api.shecodes.io/weather/v1/current?query=${city}&key=${apiKey}&units=imperial`;

  fetch(apiUrl)
    .then(function (response) {
      return response.json();
    })
    .then(function (data) {
      document.querySelector(".location h2").innerHTML = data.city;

      document.querySelector(".temperature").innerHTML =
        Math.round(data.temperature.current) + "°F";

      document.querySelector("#humidity").innerHTML =
        data.temperature.humidity + "%";

      document.querySelector("#speeds").innerHTML =
        Math.round(data.wind.speed) + " mph";

      document.querySelector(".description").innerHTML =
        data.condition.description;

      document.querySelector("#icon").src = data.condition.icon_url;

      let now = new Date();

      let day = now.toLocaleDateString("en-US", {
        weekday: "long",
      });

      let time = now.toLocaleTimeString("en-US", {
        hour: "numeric",
        minute: "2-digit",
      });

      document.querySelector("#day").innerHTML = day;
      document.querySelector("#time").innerHTML = time;
    });
});
