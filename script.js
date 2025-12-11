let form = document.querySelector("form");
let userName = document.querySelector("#username");
let role = document.querySelector("#role");
let bio = document.querySelector("#bio");
let photoUrl = document.querySelector("#photo");


let cardContainer = document.querySelector(".card-container");

let createUser = {
  users: [],
  initiate: function () {
    form.addEventListener("submit", this.submitForm.bind(this));
  },

  submitForm: function (e) {
    e.preventDefault();
    // console.log(this);
    this.addUser();
  },

  addUser: function () {
    // console.log(this);
    this.users.push({
      userName: userName.value,
      role: role.value,
      bio: bio.value,
      photoUrl: photoUrl.value,
    });

    let card = document.createElement("div");
    card.classList.add("card");
    cardContainer.appendChild(card);

    let imageContainer = document.createElement("div");
    imageContainer.classList.add("image-container");
    card.appendChild(imageContainer);

    let h4 = document.createElement("h4");
    card.appendChild(h4);

    let h5 = document.createElement("h5");
    card.appendChild(h5);

    let p = document.createElement("p");
    card.appendChild(p);

    this.users.forEach((user) => {
      imageContainer.style.backgroundImage = `url(${user.photoUrl})`;
      h4.textContent = user.userName;
      h5.textContent = user.role;
      p.textContent = user.bio;
    });
  },
};
createUser.initiate();
