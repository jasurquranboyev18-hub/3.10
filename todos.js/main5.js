const eltd =document.querySelector(".td")

 async function tds() {

    try{const res = await fetch("https://jsonplaceholder.typicode.com/todos")
    const td = await res.json()

    td.forEach(el => {
        const li = document.createElement("li")
        li.innerHTML= `
            <strong>User id :</strong> ${el.userId} <br>
            <strong>Id :</strong> ${el.id} <br>
            <strong>Title :</strong> ${el.title}<br>
            <strong>Tuqallandi :</strong> ${el.completed} <br>
        `
        eltd.appendChild(li)
    })
    } catch(error){
        console.log(error.message);
        
    }
}
tds()