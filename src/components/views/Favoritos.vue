<script lang="ts">
import { defineComponent } from "vue";

export default defineComponent({
    name: 'Favoritos'
})
</script>

<template>
<div class="title">
         <h1>Você ainda não tem filmes Favoritos :(</h1>
</div>
</template>

<style scoped>
  .corpo-favoritos {
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    min-height: calc(100vh - 70px);
    background: linear-gradient(to bottom right, #fff5f0, #fdf2e9);
    padding: 40px 20px;
    text-align: center;
}

.corpo-favoritos h1 {
    font-size: 2rem;
    color: #ff7e5f;
    margin-bottom: 20px;
    letter-spacing: 1px;
}

.corpo-favoritos p {
    font-size: 1.1rem;
    color: #555;
    line-height: 1.6;
    max-width: 700px;
    margin: 0 auto;
    background-color: #ffffffc5;
    border-radius: 10px;
    padding: 20px 25px;
    box-shadow: 0 4px 10px rgba(0,0,0,0.05);
    transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.corpo-favoritos p:hover {
    transform: scale(1.02);
    box-shadow: 0 6px 15px rgba(0,0,0,0.1);
}

</style>
