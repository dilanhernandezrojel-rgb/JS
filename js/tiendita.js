var btnSave = document.getElementById("btnSave");
var btnEdit = document.getElementById("btnEdit");
var productos=[];

function archivoABase64(file) {
    return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => resolve(e.target.result);
    reader.onerror = reject;
    reader.readAsDataURL(file);
    });
}

btnSave.onclick = async () => {   // ← async aquí
    const txtNombre = document.getElementById("nombre");
    const txtPrecio = document.getElementById("precio");
    const txtStock = document.getElementById("stock");
    const txtCategoria = document.getElementById("obtenercategorias");
    const inputImagen = document.getElementById("imagen");

    if (txtNombre.value == "" || txtPrecio.value == "" || txtCategoria.value == "") {
        alert("Error: campos vacíos (nombre, precio y categoría son obligatorios)");
        return;
    }


    // NUEVO: convertir la imagen (si hay una seleccionada)
    let imagenBase64 = "";
    const archivo = inputImagen.files[0];
    if (archivo) {
        try {
            imagenBase64 = await archivoABase64(archivo);
        } catch (error) {
            alert("Error al leer la imagen");
        return;
        }
    }

    const producto = {
        nombre: txtNombre.value,
        precio: txtPrecio.value,
        stock: txtStock.value,
        categoria: txtCategoria.value,
        imagen: imagenBase64   // ← NUEVO campo
    };

    productos.push(producto);

    try {
        localStorage.setItem("productos", JSON.stringify(productos));
    } catch (error) {
        if (error.name === "QuotaExceededError") {
        alert("La imagen es demasiado grande para localStorage");
        productos.pop(); // revertir el push
        return;
        }
        throw error;
    }

    cargarProductos();
    cerrarDialog();
};

const cargarProductos = (filtroCategoria = "", busqueda = "") => {
    productos = JSON.parse(localStorage.getItem("productos")) || [];
    const tbody = document.getElementById("obtenerproductos");

    // Normalizar búsqueda (minúsculas y sin espacios extra)
    const texto = busqueda.trim().toLowerCase();

    // Aplicar AMBOS filtros
    const productosFiltrados = productos.filter(p => {
        // Filtro por categoría
        const cumpleCategoria = !filtroCategoria || p.categoria === filtroCategoria;

        // Filtro general: busca en todos los campos
        const cumpleBusqueda = !texto ||
            (p.nombre    && p.nombre.toLowerCase().includes(texto))    ||
            (p.precio    && String(p.precio).toLowerCase().includes(texto)) ||
            (p.stock     && String(p.stock).toLowerCase().includes(texto))  ||
            (p.categoria && p.categoria.toLowerCase().includes(texto));

        return cumpleCategoria && cumpleBusqueda;
    });

    let tabla = "";

    if (productosFiltrados.length === 0) {
        tabla = `<tr><td colspan="6" class="text-center text-muted">No se encontraron productos</td></tr>`;
    } else {
        productosFiltrados.forEach((producto) => {
            const posicionReal = productos.indexOf(producto);

            const imagenHTML = producto.imagen
                ? `<img src="${producto.imagen}" style="width:50px;height:50px;object-fit:cover;border-radius:5px;">`
                : `<span class="text-muted" style="font-size:12px;">Sin imagen</span>`;

            tabla += `<tr class="text-center">
                        <td>${imagenHTML}</td>
                        <td><b>${producto.nombre.toUpperCase()}</b></td>
                        <td><b>${parseFloat(producto.precio).toFixed(2)}</b></td>
                        <td><b>${parseInt(producto.stock)}</b></td>
                        <td><b>${producto.categoria}</b></td>
                        <td>
                            <button class="btn-solid btn-styled theme-danger" onclick="eliminarProducto(${posicionReal})"><i class="bi bi-trash3"></i></button>
                            <button class="btn-solid btn-styled theme-warning" onclick="editarProducto(${posicionReal})" data-bs-toggle="dialog" data-bs-target="#editproducto"><i class="bi bi-pencil-square"></i></button>
                        </td>
                    </tr>`;
        });
    }

    tbody.innerHTML = tabla;
};

cargarProductos();

const filtroCategoria = document.getElementById("categoriaFiltro");
const busquedaGeneral = document.getElementById("busquedaGeneral");

// Función helper que lee el estado actual de ambos filtros
const aplicarFiltros = () => {
    const cat = filtroCategoria ? filtroCategoria.value : "";
    const txt = busquedaGeneral ? busquedaGeneral.value : "";
    cargarProductos(cat, txt);
};

// Eventos
if (filtroCategoria) filtroCategoria.addEventListener("change", aplicarFiltros);

if (busquedaGeneral) {
    // 'input' se dispara en cada tecla (mejor que 'change' para búsqueda en vivo)
    busquedaGeneral.addEventListener("input", aplicarFiltros);
}

const cargarCategoriasEnSelects = () => {
    categorias = JSON.parse(localStorage.getItem("categorias")) || [];

    const selectAdd  = document.getElementById("obtenercategorias");
    const selectEdit = document.getElementById("obtenercategoriase");
    const selectFilt = document.getElementById("categoriaFiltro");

    let opcionesHtml = '<option value="">-- Selecciona categoría --</option>';
    let filtroHtml   = '<option value="">Todas las categorías</option>';   // ← opción fija

    categorias.forEach(cat => {
        opcionesHtml += `<option value="${cat.nombre}">${cat.nombre}</option>`;
        filtroHtml   += `<option value="${cat.nombre}">${cat.nombre}</option>`;
    });

    if (selectAdd)  selectAdd.innerHTML  = opcionesHtml;
    if (selectEdit) selectEdit.innerHTML = opcionesHtml;
    if (selectFilt) selectFilt.innerHTML = filtroHtml;   // ✅ filtro con "Todas"
};

cargarCategoriasEnSelects();



const dialog = document.getElementById("addproducto");

const editarProducto=(posicion)=>{
    const producto=productos[posicion];
    console.log(producto)
    console.log(productos)
    document.getElementById("nombree").value=producto.nombre;
    document.getElementById("precioe").value=producto.precio;
    document.getElementById("stocke").value=producto.stock;
    document.getElementById("obtenercategoriase").value=producto.categoria;
    document.getElementById("imagene"),value = producto.imagen;
    document.getElementById("posicion").value=posicion;
}

btnEdit.onclick=()=>{
    txtNombre=document.getElementById("nombree");
    txtPrecio=document.getElementById("precioe");
    txtStock=document.getElementById("stocke");
    posicion=document.getElementById("posicion");

    if(txtNombre.value=="" || txtPrecio.value==""){
        alert("Error campos vacios");
        return;
    }
    
    productos[posicion.value].nombre=txtNombre.value;
    productos[posicion.value].precio=txtPrecio.value;
    productos[posicion.value].stock=txtStock.value;
    localStorage.setItem("productos",JSON.stringify(productos));
    cargarProductos();
    cerrarDialoge();
}


function cerrarDialog() {
    document.getElementById("nombre").value = "";
    document.getElementById("precio").value = "";
    document.getElementById("stock").value = "";
    dialog.close();
}

function cerrarDialoge() {
    document.getElementById("editproducto").close();
}

const swalWithBootstrapButtons = Swal.mixin({
    customClass: {
        confirmButton: "btn-solid theme-success mx-5",
        cancelButton: "btn-solid theme-danger"
    },
    buttonsStyling: false
});

const eliminarProducto=(posicion)=>{
    swalWithBootstrapButtons.fire({
    title: "ELIMINAR REGISTRO",
    text: "Estas seguro de eliminar este registro?!",
    icon: "error",
    showCancelButton: true,
    confirmButtonText: "Si!",
    cancelButtonText: "No",
    reverseButtons: true
    }).then((result) => {
            if(result.isConfirmed){
                try {
                    productos.splice(posicion,1);
                localStorage.setItem("productos",JSON.stringify(productos));
                cargarProductos();
                    swalWithBootstrapButtons.fire({
                        title: "ELIMINAR REGISTRO   ",
                        text: "Se ah eliminado correctamente.",
                        icon: "success"
                    });
                } catch (error) {
                    
                }
                
        }
    });
}

