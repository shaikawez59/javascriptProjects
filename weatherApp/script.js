const input = document.getElementById("input");
const Btn = document.getElementById("btn");
const div = document.querySelector(".data");

Btn.addEventListener("click", () => {
  const value = input.value.trim();
  if (value) {
    fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${value}&appid=${"29cdc3859f4bda89b3a721724a6688c6"}&units=metric`
    )
      .then((res) => {
        return res.json();
      })
      .then((data) => {
        displayData(data);
      })
      .catch((err) => {
        console.log(err);
      });
  }
});

function displayData(data) {
  div.innerHTML = `
    <h1>${data.name},${data.sys.country}</h1>
 <img src="http://openweathermap.org/img/wn/${data.weather[0].icon}.png"/>
 <p>${data.weather[0].description}</p>

    `;
}
