//1
let reproducciones= [2,3,4,5,5,6,7]
let sumaReproducciones= 0

for (let index = 0; index < reproducciones.length; index++) {
    sumaReproducciones += reproducciones[index]
    
}
let promedio= sumaReproducciones / reproducciones.length

let p= document.querySelector("#p")
p.textcontent = promedio

//2
let artistas = [
    {
        nombre: 'Taylor Swift',
        seguidores: 980
    },
    {
        nombre: 'Bad Bunny',
        seguidores: 1500
    },
    {
        nombre: 'Bizarrap',
        seguidores: 430
    },
    {
        nombre: 'Shakira',
        seguidores: 1200
    },
    {
        nombre: 'Duki',
        seguidores: 870
    }
]

for (let index = 0; index < artistas.length; index++) {
    if (artistas[index].seguidores > 1000) {
        console.log(artistas[index].nombre)
    }
    
}

//3 

let precios= [500,1200,300,800,950]
for (let index = 0; index < precios.length; index++) {
   precios[index] = precios[index] * 0.85
   console.log(precios[index]) 
}
