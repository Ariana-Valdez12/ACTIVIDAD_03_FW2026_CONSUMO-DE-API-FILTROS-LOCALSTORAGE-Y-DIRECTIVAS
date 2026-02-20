const app = Vue.createApp({

data(){
    return{
        personajes: [],
        favoritos: [],
        buscar: "",
        estado: ""
    }
},

methods:{

    cargarAPI(){
        fetch("https://rickandmortyapi.com/api/character")
        .then(res => res.json())
        .then(data => {
            this.personajes = data.results;
        })
    },

    agregarFavorito(personaje){
        this.favoritos.push(personaje);
    },

    eliminarFavorito(index){
        this.favoritos.splice(index,1);
    },

    imprimir(){
        localStorage.setItem('FavoritosRickMorty', JSON.stringify(this.favoritos));
        window.location.href='imprimir.html'
    }

},

computed:{

    personajesFiltrados(){
        return this.personajes.filter(p =>
            p.name.toLowerCase().includes(this.buscar.toLowerCase()) &&
            (this.estado === "" || p.status === this.estado)
        )
    },

    porcentaje(){
        if(this.personajes.length === 0){
            return 0
        }
        return (this.personajesFiltrados.length * 100) / this.personajes.length
    },

    colorBarra(){
        return{
            "bg-success": this.porcentaje <= 40,
            "bg-warning": this.porcentaje > 40 && this.porcentaje < 75,
            "bg-danger": this.porcentaje >= 75
        }
    }

},

mounted(){
    this.cargarAPI();
}

})

app.mount('#app')