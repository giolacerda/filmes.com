<script lang="ts">
import { defineComponent } from "vue";

export default defineComponent({
    name: 'Home'
})
</script>

<template>
    <div class="corpo-home">
        <h1 class="boas-vindas">Bem-vindo(a)! 🍿</h1>
        <p class="sbtitle">Que bom te ver por aqui!</p>
        <p>Explore nosso catálogo de filmes, descubra títulos incríveis e aproveite para treinar sua navegação pelo site.</p>
        <p>Navegue pelas páginas, clique nos pôsteres e divirta-se! 🎬✨</p>
       
        


    </div>
</template>
<style scoped>
.corpo-home {
    padding: 40px 20px;
    text-align: center;
    background: linear-gradient(to bottom right, #fff5f0, #fdf2e9);
    min-height: calc(100vh - 70px); /* ajustando altura considerando navbar */
    color: #333;
}

.corpo-home h1.boas-vindas {
    font-size: 2.5rem;
    font-weight: 700;
    color: #ff7e5f;
    margin-bottom: 15px;
}

.corpo-home .sbtitle {
    font-size: 1.3rem;
    margin-bottom: 20px;
    color: #555;
}

.corpo-home p {
    font-size: 1rem;
    line-height: 1.6;
    margin-bottom: 15px;
}

.corpo-home img {
    margin-top: 30px;
    max-width: 500px;
    width: 100%;
    border-radius: 15px;
    box-shadow: 0 6px 20px rgba(0,0,0,0.1);
    transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.corpo-home img:hover {
    transform: scale(1.03);
    box-shadow: 0 8px 25px rgba(0,0,0,0.15);
}
</style>
