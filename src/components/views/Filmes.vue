<script lang="ts">
import IFilmes from "@/interface/IFilmes";
import { defineComponent } from "vue";

export default defineComponent({
    name: 'Filmes',
    data() {
        return {
            filmeAtivo: null as IFilmes | null,
            modalAberto: false,
            filmes: [       
                 {
                    nome: 'A forja',
                    descricao: 'Um jovem sem rumo recebe a orientação de um mentor e descobre propósito e determinação para transformar sua vida.',
                    imagem: require('/src/assets/img/filmes-a-forja.webp')
                },

                {
                    nome: 'Som da liberdade',
                    descricao: 'Baseado em fatos reais, mostra o ex-agente Tim Ballard arriscando tudo para resgatar crianças do tráfico sexual.',
                    imagem: require ('/src/assets/img/filmes-som-da-liberdade.webp')
                },
            ] as IFilmes[],
        }
    },
    methods: {
        filmeSelecionado(filme: IFilmes) {
            this.modalAberto = true
            this.filmeAtivo = filme
        }
    }

})
</script>


<template>
    <div>
        <section>
            <img v-for="filme in filmes" :key="filme.nome" :src="filme.imagem" @click="filmeSelecionado(filme)">

        </section>
      
            <div v-if="modalAberto" class="overlay" @click.self="modalAberto = false">
                <div class="modal">
                    <button class="fechar" @click="modalAberto = false">&times;</button>
                    <img :src="filmeAtivo?.imagem" :alt="filmeAtivo?.nome" class="modal-imagem" />
                    <h2>{{ filmeAtivo?.nome }}</h2>
                    <p>{{ filmeAtivo?.descricao }}</p>
                </div>
            </div>
    </div>

</template>
 
<style scoped>

/* Container principal */
div {
    padding: 40px 20px;
    min-height: 100vh;
    background: linear-gradient(to bottom right, #fafafa, #f0f4f3);
    display: flex;
    flex-direction: column;
    align-items: center;
    color: #2c3e50;
}

/* Grid de imagens */
section {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
    gap: 25px;
    justify-items: center;
    width: 100%;
    max-width: 1200px;
}

/* Estilo das imagens */
section img {
    width: 100%;
    max-width: 280px;
    height: 180px;
    object-fit: cover;
    border-radius: 15px;
    box-shadow: 0 6px 15px rgba(0,0,0,0.1);
    cursor: pointer;
    transition: transform 0.3s ease, box-shadow 0.3s ease;
}

section img:hover {
    transform: scale(1.05);
    box-shadow: 0 8px 20px rgba(0,0,0,0.2);
}

/* Modal Overlay */
.overlay {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background-color: rgba(0,0,0,0.6);
    display: flex;
    justify-content: center;
    align-items: center;
    z-index: 1000;
}

/* Modal Box */
.modal {
    background-color: #fff;
    border-radius: 15px;
    padding: 30px;
    max-width: 500px;
    width: 90%;
    text-align: center;
    box-shadow: 0 10px 30px rgba(0,0,0,0.2);
    position: relative;
    animation: fadeIn 0.3s ease;
}

/* Botão de fechar */
.fechar {
    position: absolute;
    top: 15px;
    right: 15px;
    background: none;
    border: none;
    font-size: 1.5rem;
    cursor: pointer;
    color: #333;
    transition: color 0.2s ease;
}

.fechar:hover {
    color: #42b983;
}

/* Imagem do modal */
.modal-imagem {
    width: 100%;
    height: 220px;
    object-fit: cover;
    border-radius: 10px;
    margin-bottom: 20px;
}

/* Título e descrição */
.modal h2 {
    font-size: 1.6rem;
    color: #42b983;
    margin-bottom: 10px;
}

.modal p {
    font-size: 1rem;
    line-height: 1.6;
    color: #555;
}

/* Animação suave do modal */
@keyframes fadeIn {
    from {
        opacity: 0;
        transform: translateY(-15px);
    }
    to {
        opacity: 1;
        transform: translateY(0);
    }
}
</style>
