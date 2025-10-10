let personas = [
    { nombre: "Isabella", edad: 25 },
    { nombre: "Madelyn", edad: 30 },
    { nombre: "Sebastian", edad: 35 },
    { nombre: "Felipe", edad: 28 }
];

for (let i = 0; i < personas.length; i++) {
    if (personas[i].edad > 30) {
        console.log(personas[i]);
        break;
    }
}
