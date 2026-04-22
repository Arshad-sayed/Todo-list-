
// select all elements through document. querySelector 
let listContainer = document.querySelector('.listContainer')
let addInput = document.querySelector('#addInput')
let addBtn = document.querySelector('.addBtn')

// create a array where we can store data

let list = [
    {
        id: 123,
        text: "go to gym "
    },
    {
        id: 1234,
        text: "study hard"
    },
]

// render all objects in listContainer

function renderList(arr) {
    listContainer.innerHTML = ""
    arr.map(obj => {
        let divElem = document.createElement('div')
        divElem.classList.add('list')
        divElem.innerHTML = `\
    <p>${obj.text} </p>`

        let buttonElem = document.createElement('button')
        buttonElem.innerText = '❌'
        buttonElem.className = "deleteBtn"
        divElem.appendChild(buttonElem)

        buttonElem.onclick = () => {
            handleRemoveList(obj.id)
        }

        listContainer.append(divElem)
    })

}

renderList(list)

// adding todos to ui

function handleAddList() {
    let obj = {
        id: Date.now(),
        text: addInput.value
    }

    list.unshift(obj)
    renderList(list)
    addInput.value = "";

}

// removing todos from ui
function handleRemoveList (id){
let a = list.filter(obj => {
  return  obj.id !== id
})    
list = a

renderList(list)
}

addBtn.addEventListener('click', handleAddList)






