const elcm =document.querySelector(".comments")


fetch("https://jsonplaceholder.typicode.com/comments")
.then(response => response.json())
.then(comments => {
    comments.forEach(text => {
        const li = document.createElement("li")
        li.innerHTML = `
        <strong>Post id : </strong>${text.postId}<br>
        <strong>id :</strong>${text.id}<br>
        <strong>Name :</strong>${text.name}<br>
        <strong>Email :</strong>${text.email}<br>
        <strong>Body :</strong>${text.body} <br><br>
        `
        elcm.appendChild(li)
    });
})
.catch((err) => {
    console.log("Kodda xatolik", err );
    
})