  /* 
function Reservar() {
    let Professor = document.getElementById("Professor").value
    let Data = document.getElementById("Data").value
    let Horario = document.getElementById("Horario").value

     
    let texto = Professor + "-" + Data + "-" + Horario

    let li=document.createElement("li")
    li.innerText = texto
    document.getElementById("lista").appendChild(li)
} */

    let Reservas = []
function Reservar() {
    let Professor = document.getElementById("Professor").value
    let Data = document.getElementById("Data").value
    let Horario = document.getElementById("Horario").value

    let novaReserva = Data + "-" + Horario

    for ( let r of Reservas) {
        if (r == novaReserva) {
            alert(" horario ja resevado")
        }
    }

    Reservas.push(novaReserva)
let texto = Professor + "-" + Data + "-" + Horario
let li = document.createElement ("li")
li.innerText = texto
document.getElementById("lista").appendChild(li)

}