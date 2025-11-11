<script lang="ts">
import { defineComponent } from "vue";

export default defineComponent({
    name: 'Sobre'
})
</script>

<template>
<div class="corpo-sobre">
    <h1 class="title">Bem-vindo(a) ao Catálogo de Filmes! 🎬</h1>
    <p>Este projeto é uma aplicação de prática para treinar conceitos de Vue.js e Vue Router.</p>
    <p>Aqui você pode navegar entre páginas diferentes, explorar filmes e se divertir com a experiência de uma aplicação de SPA (Single Page Application)</p>
    <p>O objetivo é aprender a criar rotas, organizar componentes e deixar a navegação intuitiva, tudo em um projeto simples e funcional.</p>
</div>
</template>

<style scoped>
.corpo-sobre {
    background: linear-gradient(to bottom right, #fafafa, #f0f4f3);
    min-height: calc(100vh - 70px);
    padding: 60px 40px;
    color: #2c3e50;
    text-align: center;
}

.corpo-sobre .title {
    font-size: 2.2rem;
    font-weight: 700;
    color:#ff7e5f; /* mesma cor usada nos outros componentes */
    margin-bottom: 20px;
    letter-spacing: 1px;
}
p {
    font-size: 1.05rem;
    line-height: 1.8;
    color: #555;
    max-width: 700px;
    margin: 0 auto 20px;
    background-color: #ffffffc5;
    border-radius: 10px;
    padding: 20px 25px;
    box-shadow: 0 4px 10px rgba(0,0,0,0.05);
    transition: transform 0.3s ease, box-shadow 0.3s ease;
}

p {
    transform: scale(1.02);
    box-shadow: 0 6px 15px rgba(0,0,0,0.1);
}


</style>
