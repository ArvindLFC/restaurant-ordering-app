import { menuArray } from './data.js'

const orderList = document.getElementById('order')
const orderTotalPrice = document.getElementById('total-price-show')
const orderContainer = document.getElementById('order-section')
const userForm = document.getElementById('user-form')


let orderArray = []

document.addEventListener('click', function(e){
  if(e.target.dataset.add){
    handleAddBtnClick(Number(e.target.dataset.add))
    orderContainer.classList.remove("hidden")
    orderContainer.style.display = 'block'
  }
  else if(e.target.dataset.remove){
    removeItem(Number(e.target.dataset.remove))
    renderOrder()
    renderTotalPrice()
  }
  else if(e.target.id === 'complete-order-btn'){
    userForm.classList.remove('hidden')
  }
})

userForm.addEventListener('submit', (e) => {
  e.preventDefault()
  const userFormData = new FormData(userForm)
  const name = userFormData.get('userName')
  
  document.getElementById('order-summary').innerHTML = `
  <p class="order-message">Thanks ${name}! Your order is on its way</p>
  `
  userForm.style.display = 'none'
  orderContainer.style.display = 'none'
})

function handleAddBtnClick(itemId){
  const orderItems = menuArray.filter(function(food){
    return food.id === itemId
  })[0]
  orderArray.push(orderItems)
  renderOrder()
  renderTotalPrice()
}


function getOrderHtml(){
  let order = ''
  orderArray.forEach(function(foodItem){
    order += `
    <div class="all-items" id="all-items">
      <div class="order-items" id="order-items">
        <p class="food-item-name" id="food-item-name">${foodItem.name}</p>
        <button class="remove-btn" id="remove-btn" data-remove="${foodItem.id}">remove</button>
      </div>
      <div>
        <p class="food-item-price" id="food-item-price">$${foodItem.price}</p>
      </div>
    </div>
    `
  })
  return order
  
}

function renderOrder(){
  orderList.innerHTML = getOrderHtml()
}

function showTotalPrice(){
  let totalPrice = orderArray.reduce((total, currentItem) =>
    total + currentItem.price, 0
  )
  if(totalPrice === 0){
    orderContainer.style.display = 'none'
  }
  return totalPrice
}

function renderTotalPrice(){
  orderTotalPrice.innerText = showTotalPrice()
}


function removeItem(id){
  const index = orderArray.findIndex(item => item.id === id)
  if(index > -1){
    orderArray.splice(index, 1)
  }
}


function getMenuHtml(){
  let menu = ''
  menuArray.forEach((menuItem) => {
    menu += `
    <div class="menu-inner">
      <div class="food" id="food">
            <div>
                <p class="emoji" id="emoji">${menuItem.emoji}</p>
            </div>
            <div class="item-info" id="item-info">
                <p class="name" id="name">${menuItem.name}</p>
                <p class="ingredients" id="ingredients">${menuItem.ingredients}</p>
                <h3 class="price" id="price">$${menuItem.price}</h3>
            </div>
        </div>
        <div>
            <button id="add" class="add" data-add="${menuItem.id}">+</button>
        </div>  
    </div>
    <hr>
    `
  })
  return menu
}

function render(){
  document.getElementById('menu').innerHTML = getMenuHtml()
}

render()