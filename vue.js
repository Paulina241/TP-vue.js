  const {createApp} = Vue;
  createApp({
            data(){
                return {
                    superheros: [], // Liste vide
                    afficherPouvoirs: false,
                    searchQuery: "" // Pour la barre de recherche
                };
            },
    computed: { //  Cette propriété calcule la liste des superhéros 
        filteredSuperheros() { // pour filtrer en fonction de la recherche
            return this.superheros.filter(hero =>
                hero.name.toLowerCase().includes(this.searchQuery.toLowerCase())
            );
        }
    },

  //Utilisation de mounted
  mounted() {
    axios.get('https://cdn.jsdelivr.net/gh/rtomczak/superhero-api@0.3.0/api/all.json')
      .then(response => {
       this.superheros = response.data; // Récupérer les données des superhéros
  })
   .catch(error => {
     console.log(error);
  });
 }
   }).mount('#app');