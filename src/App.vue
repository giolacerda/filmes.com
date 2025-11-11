<script lang="ts">
import { defineComponent } from "vue";


export default defineComponent({
    name: 'app',


})
</script>

<template>
    <div class="layout">
        <aside>
            <router-link to="/">Home</router-link>
            <router-link to="/filmes">Filmes</router-link>
            <router-link to="/favoritos">Favoritos</router-link>
            <router-link to="/sobre">Sobre</router-link>
        </aside>
        <main>
            <router-view/>
        </main>
    </div>
</template>

<style scoped>
.layout {
    display: flex;
    flex-direction: column;
    height: 100vh;
    font-family: "Poppins", sans-serif;
    background-color: #f9f9fb;
}

/* === NAVBAR HORIZONTAL === */
aside {
    width: 100%;
    background: linear-gradient(90deg, #ff7e5f, #feb47b); /* nova cor degradê */
    display: flex;
    justify-content: center;
    gap: 30px;
    padding: 15px 0;
    box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1);
}

aside a {
    font-size: 1.2rem;
    font-weight: 600;
    color: #fff;
    text-decoration: none;
    padding: 8px 20px;
    border-radius: 12px;
    transition: all 0.3s ease;
}

aside a:hover {
    background-color: rgba(255, 255, 255, 0.25);
    transform: translateY(-3px);
}

aside a.router-link-exact-active {
    background-color: #fff;
    color: #ff7e5f;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
}

/* === CONTEÚDO PRINCIPAL === */
main {
    flex: 1;
    padding: 40px;
    overflow-y: auto;
    background-color: #ffffff;
    border-radius: 0 0 20px 20px;
    box-shadow: inset 0 0 20px rgba(0, 0, 0, 0.05);
}

/* === SCROLLBAR PERSONALIZADA === */
main::-webkit-scrollbar {
    width: 8px;
}
main::-webkit-scrollbar-thumb {
    background-color: #ff7e5f;
    border-radius: 10px;
}

/* === ANIMAÇÃO SUAVE AO TROCAR PÁGINAS === */
main {
    animation: fadeIn 0.5s ease;
}

@keyframes fadeIn {
    from {
        opacity: 0;
        transform: translateY(15px);
    }
    to {
        opacity: 1;
        transform: translateY(0);
    }
}
</style>



