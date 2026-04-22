let img = document.getElementById("img");
let name = document.getElementById("name");
let email = document.getElementById("email");
let country = document.getElementById("country");
let btn = document.getElementById("btn");
let txt = document.getElementById("statusText");

async function updateUser() {
     try {
          txt.innerHTML = "Loading...";
          console.log(txt);
          
          btn.disabled = true;
          const response = await fetch("https://randomuser.me/api/");
          if (!response.ok) {
               throw new Error(`Error: Failed to fetch data`);
          }
          let data = await response.json();
          let user = data.results[0];
          img.src = user.picture.large;
          name.innerHTML = `${user.name.first}, ${user.name.last}`;
          email.innerHTML = user.email;
          country.innerHTML = user.location.country
          txt.innerHTML = "User updated successfully!";
          btn.disabled = false;
     }
     catch (error) {
          console.log(error);
     }
}

btn.addEventListener("click", updateUser)
updateUser()
