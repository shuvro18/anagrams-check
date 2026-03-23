function fetchKoro() {
    spinner(true)
  fetch("https://jsonplaceholder.typicode.com/users")
    .then((res) => res.json())
    .then((data) => fetchContainer(data));
}

const spinner = (status) =>{
    if(status === true){
        document.getElementById("spinner").classList.remove("hidden");
        document.getElementById("container").classList.add("hidden");
    }else{
        document.getElementById("spinner").classList.add("hidden")
        document.getElementById("container").classList.remove("hidden")
    }
}

const fetchContainer = (alls) => {
  const container = document.getElementById("container");
    container.innerHTML = "";
    alls.forEach(all=>{
        const div = document.createElement("div")
        div.innerHTML = `
        <p> ${all.name}</p>
        
        `

        container.append(div)
    })

    spinner(false)

};

fetchKoro();
