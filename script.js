const mostrar_biblioteca = document.querySelector("#btn_biblioteca");
const card = document.querySelector("#card");
const conjuntoCards = document.querySelector("#conjunto_cards");
const listaJogos = ['540', '516', '642', '475', '634', '499', '529', '568', '633', '639', '8', '57']

mostrar_biblioteca.addEventListener("click", () => {

    async function buscarJogos() {
        try{


            const response = await fetch(`https://api.rawg.io/api/games?key=[minha_chave_api]&dates=2023-02-01,2023-02-28`);
            gamedata = await response.json();

            const li = document.createElement("li");


             conjuntoCards.innerHTML = "";

            gamedata.results.forEach(jogo => {

                const li = document.createElement("li");

                li.className = "card bg-mist-200 flex flex-col items-center p-7 rounded-2xl w-140 min-h-120 m-8 shadow-sm hover:scale-105 transition duration-200 font-josefin";

                
                li.innerHTML = `
                        <div class="w-full h-60 w-120 overflow-hidden rounded-t-2xl rounded-lg">
                            <img 
                                src="${jogo.background_image}" alt="${jogo.name}" class="w-full h-full object-cover mt-10">
                        </div>

                        <div class="flex flex-col items-center p-4">
                            <h1 class="text-center font-semibold text-4xl mt-10">${jogo.name}</h1>
                            <p class="text-xl mt-5">⭐ ${jogo.rating} ⭐</p>
                        </div>
                    `;

                conjuntoCards.appendChild(li);
            });



        } catch (error) {
            console.log(error);
            alert("Erro. Tente novamente.")
        }
    }

    buscarJogos();

});