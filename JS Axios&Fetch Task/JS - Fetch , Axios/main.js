let container = document.querySelector(".card-container")
async function GetDatas() {
    let datas = await axios.get("https://northwind.vercel.app/api/categories")
    let suppliers = datas.data
    suppliers.forEach(e => {
        container.innerHTML += `<div class="card-col">
        <div class="card">
            <div class="card-name">${e.name}</div>
            <div class="card-title">${e.description}</div>
            <div>
            <a href="details.html?id=${e.id}" class="details">Details</a>
            <button class="btn" data-id=${e.id}>Delete</button>
            </div>
        </div>
    </div>`
    });
    let dltbtn = document.querySelectorAll(".btn")
    dltbtn.forEach(b => {
    b.addEventListener("click", async () => {
        let id = b.getAttribute("data-id")
        await axios.delete(`https://northwind.vercel.app/api/categories/${id}`)
        b.closest(".card").remove()
        location.reload();
    })
})
}
GetDatas()
let form = document.querySelector(".form")
let companyName = document.querySelector("#name")
let ititle = document.querySelector("#title")
form.addEventListener("submit", async (e) => {
    e.preventDefault()
    let newSupplier = {
        name: companyName.value,
        description: ititle.value
    }
    await axios.post("https://northwind.vercel.app/api/categories", newSupplier)
    companyName.value = ""
    ititle.value = ""
    container.innerHTML =""
    GetDatas()
})
