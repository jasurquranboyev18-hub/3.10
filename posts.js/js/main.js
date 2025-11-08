const userList = document.querySelector(".post")

fetch("https://jsonplaceholder.typicode.com/posts")
  .then((response) => response.json())
  .then((posts) => {
    posts.forEach(post => {
      const li = document.createElement("li")
      li.innerHTML = `
      <strong>User id : </strong> ${post.userId} <br>
      <strong>Post id :</strong> ${post.id} <br>
      <strong>Title :</strong>  ${post.title} <br>
      <strong>Body :</strong> ${post.body}<br> <br>
      `;
      userList.appendChild(li)
    });
  })

  .catch((error) => {
    console.log("Xato:", error)
  });
