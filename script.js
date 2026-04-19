var a = "dz"
var b = 2
var c 
console.log (c)
var a = "dz"
var b = 2
var c = 3
console.log (c<b)
var a = "dz"
var b = 2
var c = 3
console.log (b<c)
var a = "dz"
var b = 2
var c = a * b
console.log (c)
var a = "dz"
var b = 2
var c = 3
console.log (typeof a)
var a = "dz"
var b = 2
var c = 3
console.log (typeof b)
var a = prompt("800")
a = Number(a)
var b = 0
if (a > 1000) {
    b = 15
} else if (a >= 500) {
    b = 10
}else if (a >= 100) {
    b = 5
}else {
    b = 0
}
var c = a - (a * b / 100)
console.log("Сумма: " + a)
console.log("Скидка: " + b + "%")
console.log("Итого к оплате: " + c)