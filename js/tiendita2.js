var btnSave = document.getElementById("btnSave");
var btnEdit = document.getElementById("btnEdit");
var categorias=[];

btnSave.onclick=()=>{
    txtNombre=document.getElementById("nombre");

    const categoria={
        nombre: txtNombre.value
    }
    
    console.log(categoria);

    categorias.push(categoria);
    localStorage.setItem("categorias", JSON.stringify(categorias));

    cargarCategorias();
    cerrarDialog();
}

const cargarCategorias=()=>{
    let posicion = 0;
    categorias=JSON.parse(localStorage.getItem("categorias")) || [];
    tbody=document.getElementById("obtenercategorias");
    var tabla="";
    categorias.map((categoria)=>{
        tabla+=`<tr class="text-center">
                    <td><b>${categoria.nombre.toUpperCase()}</b></td>
                    <td>
                        <button class="btn-solid btn-styled theme-danger" onclick="eliminarCategoria(${posicion})"><i class="bi bi-trash3"></i></button>
                        <button class="btn-solid btn-styled theme-warning" onclick="editarCategoria(${posicion})" data-bs-toggle="dialog" data-bs-target="#editcategoria"><i class="bi bi-pencil-square"></i></button>
                    </td>
                </tr>`;
                posicion++;
    })

    tbody.innerHTML=tabla;
}

cargarCategorias();

const dialog = document.getElementById("editcategoria");

const editarCategoria=(posicion)=>{
    const categoria=categorias[posicion];
    console.log(categoria);
    document.getElementById("nombree").value=categoria.nombre;
    document.getElementById("posicion").value=posicion;
}

btnEdit.onclick=()=>{
    txtNombre=document.getElementById("nombree");
    posicion=document.getElementById("posicion");

    categorias[posicion.value].nombre=txtNombre.value;
    
    localStorage.setItem("categorias", JSON.stringify(categorias));
    cargarCategorias();
    cerrarDialoge();
}

function cerrarDialog() {
    document.getElementById("nombre").value = "";
    dialog.close();
}
function cerrarDialoge() {
    document.getElementById("editcategoria").close();
}

const swalWithBootstrapButtons = Swal.mixin({
    customClass: {
        confirmButton: "btn-solid theme-success mx-5",
        cancelButton: "btn-solid theme-danger"
    },
    buttonsStyling: false
});

const eliminarCategoria=(posicion)=>{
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
                categorias.splice(posicion,1);
                localStorage.setItem("categorias",JSON.stringify(categorias));
                cargarCategorias();
                    swalWithBootstrapButtons.fire({
                        title: "ELIMINAR REGISTRO",
                        text: "Se ah eliminado correctamente.",
                        icon: "success"
                    });
                } catch (error) {
                    
                }
                
        }
    });
}

