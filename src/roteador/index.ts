import Favoritos from "@/components/views/Favoritos.vue";
import Filmes from "@/components/views/Filmes.vue";
import Home from "@/components/views/Home.vue";
import Sobre from "@/components/views/Sobre.vue";
import { createRouter, createWebHashHistory, RouteRecordRaw } from "vue-router";

const rotas: RouteRecordRaw[] = [{
    path: '/',
    name: 'Home',
    component: Home
},
{
    path: '/filmes',
    component: Filmes
},
{
    path: '/favoritos',
    component: Favoritos
},
{
    path: '/sobre',
    component: Sobre
}]

const roteador = createRouter ({
    history: createWebHashHistory(),
    routes: rotas 
})

export default roteador 