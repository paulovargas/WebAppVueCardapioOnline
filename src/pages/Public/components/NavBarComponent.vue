<template>
  <header class="public-navbar">
    <img src="../../../assets/logo_branco.png" />
    <h1 class="logout">Delivery</h1>
    <router-link :to="{ name: 'login' }" class="logout"
      >Entrar no Sistema <i class="fa fa-sign-out-alt"></i
    ></router-link>
  </header>
</template>

<script>
export default {
  name: "SideBarComponent",
  methods: {
    logout() {
      this.$router.push({ name: "login" });
    },
  },
};
</script>

<style scoped>
.public-navbar .logout {
  color: #fff;
  text-decoration: none;
}

.public-navbar h1 {
  flex: 1;
  margin: 0;
  color: #fff;
  font-size: clamp(1.25rem, 2vw, 1.5rem);
  line-height: 1.2;
  text-align: center;
}

.public-navbar a.logout {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  margin-left: auto;
  padding: 10px 14px;
  border: 1px solid rgb(255 255 255 / 40%);
  border-radius: 6px;
  line-height: 1;
  white-space: nowrap;
  transition: background-color 160ms ease;
}

.public-navbar a.logout:hover {
  background: rgb(255 255 255 / 14%);
}

@media (max-width: 760px) {
  .public-navbar a.logout {
    padding: 9px 10px;
    font-size: 0.8rem;
  }
}

@media (max-width: 420px) {
  .public-navbar a.logout {
    gap: 5px;
    padding: 8px;
    font-size: 0.75rem;
  }
}
</style>
