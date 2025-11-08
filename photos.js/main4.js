const ph = document.querySelector(".photos")

async function getphotos() {
    try{
        const resp = await fetch("https://jsonplaceholder.typicode.com/photos")
        const photo =  await resp.json()

        photo.slice(0,20).forEach(el => {
            const div = document.createElement("div")
            div.innerHTML = `
            <img src="${el.thumbnailUrl}" alt = "${el.title}">
            <p><strong>ID:</strong>${el.id} </p>
            <p><strong>Title:</strong>${el.title} </p>
            `
            ph.appendChild(div)
        });
    }catch(error){
        console.log(error.message);
        
    }finally{
        console.log("yuklanish tugadi");
        
    }
}
getphotos()