const posts = [
  {
    name: "Vincent van Gogh",
    username: "vincey1853",
    location: "Zundert, Netherlands",
    avatar: "images/avatar-vangogh.jpg",
    post: "images/post-vangogh.jpg",
    comment: "just took a few mushrooms lol",
    likes: 21,
  },
  {
    name: "Gustave Courbet",
    username: "gus1819",
    location: "Ornans, France",
    avatar: "images/avatar-courbet.jpg",
    post: "images/post-courbet.jpg",
    comment: "i'm feelin a bit stressed tbh",
    likes: 4,
  },
  {
    name: "Joseph Ducreux",
    username: "jd1735",
    location: "Paris, France",
    avatar: "images/avatar-ducreux.jpg",
    post: "images/post-ducreux.jpg",
    comment:
      "gm friends! which coin are YOU stacking up today?? post below and WAGMI!",
    likes: 152,
  },
];

let body = document.querySelector("body");


for (let i = 0; i < posts.length; i++) {
  body.innerHTML += ` <div class="container">
      <header>
        <img
          class="logo-img"
          src="images/logo.png"
          alt="Oldagram logo"
        />
        <img
          class="user-avatar"
          src="images/user-avatar.png"
          alt="Per avatar"
        />
      </header>
      <main>
        <section class="post-feed">
          <article class="user-post">
            <div class="user-details">
              <img
                class="user-avatar"
                src=${posts[i].avatar}
                alt="Courbet image"
              />

              <div class="name-address">
                <strong class="name">${posts[i].name}</strong>
                <address>${posts[i].location}</address>
              </div>
            </div>
            <figure>
              <img
                class="user-img-post"
                src=${posts[i].post}
                alt="${posts[i].name}image"
              />
              <div class="interactions">
                <img
                  class="heart icon"
                  src="images/icon-heart.png"
                  alt="heart image - like post"
                />
                <img
                  class="icon"
                  src="images/icon-comment.png"
                  alt="comment on post image"
                />
                <img class="icon" src="images/icon-dm.png" alt="dm image" />
              </div>
              <p class="likes"><span>${posts[i].likes}</span> likes</p>
              <figcaption>
                <b>${posts[i].username}</b> ${posts[i].comment}
              </figcaption>
            </figure>
          </article>
        </section>
      </main>
    </div>`;
}



const userImgAll = document.querySelectorAll(".user-img-post");
const heartEls = document.querySelectorAll(".heart");
const span = document.querySelector("span");

userImgAll.forEach((img, index)=>{
  img.addEventListener("click", function(e){
    const userPost = img.closest('.user-post');
    const likeEl = userPost.querySelector("span");
    likeEl.innerText++;
  })
})


heartEls.forEach((heart, index)=>{
  heart.addEventListener("click", function(e){
    console.log(e.target);
    const userPost = heart.closest('.user-post');
    const likeEl = userPost.querySelector("span");
    likeEl.innerText++;
  })
})

// function increaseLikes(){

// }