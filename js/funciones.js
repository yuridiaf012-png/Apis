const inst = Vue.createApp({
    created(){
        this.cargarPersonajes();
        this.peronajesFiltrados = this.personajes;
    },
    
    data(){
        return{
            personajes:[],
            peronajesFiltrados:[],
            seleccionarCategoria:'Todos',
            personajeSeleccionado: null            
        }
    },
    methods:{
        cargarPersonajes(){
            axios.get("https://dragonball-api.com/api/characters?limit=12").then(respuesta =>{
                this.personajes = respuesta.data.items;
                console.log(respuesta);
                this.peronajesFiltrados = this.personajes;
            });
        },
        filtrarPersonaje(categoria){
            this.seleccionarCategoria = categoria;
            if(this.seleccionarCategoria === "Todos"){
                this.peronajesFiltrados = this.personajes;
            }
            else{
                this.peronajesFiltrados = this.personajes.filter(personaje=> personaje.race.includes(categoria));

            }
        },
        mostrarDetalles(personaje){
            this.personajeSeleccionado = personaje;

    },
        
}
        
});

const app = inst.mount("#contenedor")
