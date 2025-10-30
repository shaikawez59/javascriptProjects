const btn = document.getElementById("btn");
const jokeText = document.getElementById("joke");

btn.addEventListener("click", () => {
  fetch(`https://official-joke-api.appspot.com/random_joke`)
    .then((res) => {
      return res.json();
    })
    .then((data) => {
      display(data);
    })
    .catch((err) => {
      console.log(err);
    });
});

function display(data) {
  jokeText.textContent = `${data.setup}-${data.punchline}`;
}
