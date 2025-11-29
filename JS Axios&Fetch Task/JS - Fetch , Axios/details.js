let id = window.location.search.slice(4)
let container = document.querySelector(".card-container")
console.log(id)
async function getData(){
  let res= await axios.get(`https://northwind.vercel.app/api/categories/${id}`)
  let e = res.data
  console.log(e)
  container.innerHTML = `
  <div class="card-col">
        <div class="card">
            <div class="card-name" style="margin-bottom:15px;">${e.name}</div>
            <div class="card-title" style="margin-bottom:15px;">${e.description}</div>
            <a href="index.html" class="details">Back</a>
        </div>
    </div>`
}
getData()