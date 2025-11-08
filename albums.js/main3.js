
const alb =document.querySelector(".album")

 async function getAlbums() {
    try{
        const response = await fetch("https://jsonplaceholder.typicode.com/albums")
        const albums = await response.json()

        albums.forEach(album => {
            const li = document.createElement("li")
            li.innerHTML= `
            <strong>User id :</strong> ${album.userId} <br>
            <strong>Id :</strong> ${album.id} <br>
            <strong>Title :</strong> ${album.title}
            `
            alb.appendChild(li)
        });

    }catch (error){
        console.log(error.message);
        
    }finally{
        console.log("Malumot olish tugadi");
        
    }
}

getAlbums()