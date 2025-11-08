const user = document.querySelector(".users");

async function user(params) {
  try {
    const resp = await fetch("https://jsonplaceholder.typicode.com/users");
    const users = await resp.json();

    users.forEach((el) => {
      const li = document.createElement("li");
      li.innerHTML = ` 
            <strong>Post id : </strong>${text.postId}<br>
        <strong>id :</strong>${text.id}<br>
        <strong>Name :</strong>${text.name}<br>
        <strong>Email :</strong>${text.email}<br>
            `;
    });
  } catch (error) {
    console.log(error.message);
  }
}
