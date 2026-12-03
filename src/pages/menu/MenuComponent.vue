<template>
  <DashboardComponent>
    <div class="content-pages">
      <h1 class="p-2">Cardápio</h1>
        <div class="row m-3 mr-0"> 
          <slot>         
            <div class="row col page">
              <div class="col mt-3" v-for="menu in menus" :key="menu.id">
                <CardsMenuComponent
                  :title="`${menu.title}`"
                  :description="`${menu.description}`"
                  :price="`${menu.price}`"
                  :category="`${menu.category}`"
                  :image="getMenuImageUrl(menu.image)"
                  />
            </div>
          </div>       
        </slot>
       </div>       
    </div>
  </DashboardComponent>
</template>

<script>

import { getMenuImageUrl, getMenusWithFallback } from "../../services/menuService";
import DashboardComponent from "../Dashboard/DashboardComponent.vue";
import CardsMenuComponent from "../../components/CardsMenuComponent.vue";

export default {
  name: "MenuComponent",
  data() {
    return {
      menus: [],
    };
  },
   created() {
     this.getMenus();
   },
  mounted() {
    this.getMenus();
  },
  methods: {
     async getMenus() {
      this.menus = await getMenusWithFallback();
    },
    getMenuImageUrl(image) {
      return getMenuImageUrl(image);
    },
  },
  components: {
    DashboardComponent,
    CardsMenuComponent,
  },
};
</script>
<style scoped>
.page {
  width: 100%;
  margin: 0;
  flex-wrap: wrap;
}
.content-pages > h1 {
  margin: 0 0 1rem;
}
</style>
