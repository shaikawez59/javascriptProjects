const input = document.getElementById("input");
const btn = document.getElementById("btn");
const dataField = document.querySelector(".data");

btn.addEventListener("click", () => {
  const inputVal = input.value.trim().toLowerCase();
  if (inputVal) {
    fetch(`https://api.github.com/users/${inputVal}`)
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
  dataField.innerHTML = `
    <h1>${data.name}</h1>
    <h3>${data.login}</h3>
    <img src="${data.avatar_url}" alt="profile picture"/>
    <h4>${data.bio}</h4>
    <p>followers: ${data.followers}</p>
    <a href="${data.html_url}">View Full Profile</a>
    `;
}
