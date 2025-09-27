const posts = [
  {
    title: "🌟 My First Blog Post",
    content: "This is my very first blog post. Excited to start blogging and share my journey!",
    img: "https://picsum.photos/600/400?random=1"
  },
  {
    title: "💻 Learning Web Development",
    content: "HTML, CSS, and JavaScript are the building blocks of the web. Bootstrap makes design faster!",
    img: "https://picsum.photos/600/400?random=2"
  },
  {
    title: "🚀 Future Goals",
    content: "I want to improve my coding skills and build amazing projects that inspire people.",
    img: "https://picsum.photos/600/400?random=3"
  }
];

const postsContainer = document.getElementById("posts");

posts.forEach(post => {
  const postCol = document.createElement("div");
  postCol.classList.add("col-md-4", "mb-4");

  postCol.innerHTML = `
    <div class="card post-card h-100 shadow-sm">
      <img src="${post.img}" class="card-img-top" alt="Post Image">
      <div class="card-body">
        <h5 class="card-title">${post.title}</h5>
        <p class="card-text">${post.content}</p>
        <a href="#" class="btn btn-success btn-sm">Read More</a>
      </div>
    </div>
  `;

  postsContainer.appendChild(postCol);
});
