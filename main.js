
const auriculares = ["HyperX Cloud Flight", "Corsair HS80", "Logitech G Pro"];
const precios = [120, 150, 180]

alert("Bienvenido al carrito de auriculares");

while(true){
    function mostrarProductos() {
        console.log("Lista de auriculares disponibles:")

        for (let i = 0; i < auriculares.length; i++) {
            console.log((i + 1) + " - " + auriculares[i] + " ($" + precios[i] + ")")
        }
    }


    function elegirProducto() {

        let opcion = prompt("Elige un auricular:\n1 - HyperX Cloud Flight\n2 - Corsair HS80\n3 - Logitech G Pro")

        if (opcion === null || opcion === "") {
            console.log("El usuario canceló o ingreso un campo vacio")
            return null
        }

        opcion = parseInt(opcion);

        if (opcion >= 1 && opcion <= 3) {
            return opcion
        } else {
            alert("Opción inválida")
            return null
        }
    }


    function calcularPrecio(numeroProducto) {

        let cantidad = prompt("¿Cuántas unidades quieres comprar?")

        if (cantidad === null || cantidad === "") {
            console.log("El usuario canceló o ingreso un campo vacio")
            return null
        }

        cantidad = parseInt(cantidad);

        if (isNaN(cantidad)) {
            console.log("El usuario canceló o ingreso un campo vacio")
            return null
        }

        let total = precios[numeroProducto] * cantidad
        return total
    }



    

    mostrarProductos();

    let productoElegido = elegirProducto();

    if (productoElegido !== null) {

        let totalCompra = calcularPrecio(productoElegido);

        if (totalCompra !== null) {
            alert("El total de tu compra es: $" + totalCompra);

            console.log("Producto elegido: " + auriculares[productoElegido]);
            console.log("Total a pagar: $" + totalCompra);
        }
    }

    preguntar = prompt("Desea hacer otra compra?(SI/NO)").toUpperCase()

    if (preguntar !== "SI"){
        break
    }
}
