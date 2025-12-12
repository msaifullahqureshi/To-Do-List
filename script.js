const inputBox = document.querySelector("#input-box");
const listContainer = document.querySelector("#list-container");
const btn = document.querySelector("#addbtn")

function addTask() {
    if (inputBox.value == ""){
        alert("You must write something!")
    }
    else{
        let li = document.createElement("li")
        li.innerHTML = inputBox.value
        listContainer.append(li)
        let span = document.createElement("span")
        span.innerHTML = `<i class="ri-close-line"></i>`
        li.append(span)
    }
    inputBox.value = ""
    saveTask()
}



btn.addEventListener("click", ()=>{
    addTask()
    saveTask()
    updateList()

})
document.addEventListener("keydown", (e) => {
    if (e.code == "Enter"){
        addTask()
        saveTask()
    }
})

listContainer.addEventListener("click", (e)=>{
    if (e.target.tagName === "LI"){
        e.target.classList.toggle("checked")
    }
    else if (e.target.tagName === "I"){
        e.target.parentElement.parentElement.remove()
    }
    saveTask()

})

function saveTask() {
    localStorage.setItem("data", listContainer.innerHTML)
}

function updateList() {
    let update = localStorage.getItem("data")
    listContainer.innerHTML = update
}
updateList()