<template>
  <DeliveryComponent>
    <div class="content-pages">
      <h1 class="p-2">Cardápio</h1>
        <div class="row m-3 mr-0">
          <slot>
            <div class="row col page">
              <div class="col mt-3" v-for="menu in menus" :key="menu.id">
                <CardsMenuInitComponent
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
  </DeliveryComponent>
</template>

<script>
import { getMenuImageUrl, getMenusWithFallback } from "../../../services/menuService";
import DeliveryComponent from "../DeliveryComponent.vue";
import CardsMenuInitComponent from "../components/CardsMenuInitComponent.vue";

export default {
  name: "HomeComponent",
  data() {
    return {
      menus: [],
    };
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
    DeliveryComponent,
    CardsMenuInitComponent,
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
