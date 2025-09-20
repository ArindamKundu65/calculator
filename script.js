const num = document.querySelectorAll(".number")
const operator = document.querySelectorAll(".operator")
const display = document.querySelector("#display")
const equals = document.querySelector("#equals")
const on = document.querySelector("#on")
const clear = document.querySelector("#clear")

let operand1 = 0
let operand2 = 0
let result = 0
let oper = ""
let count = 0

num.forEach ((item)=> {
  item.addEventListener("click", ()=> {
    console.log(item.innerHTML)
    display.innerHTML += item.innerHTML
  })
})

operator.forEach ((item)=> {
  item.addEventListener("click", ()=>{
    console.log(item.innerHTML)
    operand1 = Number (display.innerHTML)
    oper = item.innerHTML
    display.innerHTML = ""
    console.log(operand1,oper)
  })
})

equals.addEventListener("click", ()=> {
  operand2 = Number (display.innerHTML)

  if (oper === "+"){
    result = operand1 + operand2
    display.innerHTML = result
  }

  else if (oper === "-"){
    result = operand1 - operand2
    display.innerHTML = result
  }

  else if (oper === "*"){
    result = operand1 * operand2
    display.innerHTML = result
  }

  else if (oper === "/"){
    result = operand1 / operand2
    display.innerHTML = result
  }

})

on.addEventListener("click", ()=> {
  display.innerHTML = ""
})

clear.addEventListener("click", () => {
  display.innerHTML = display.innerHTML.slice(0.-1)
})


