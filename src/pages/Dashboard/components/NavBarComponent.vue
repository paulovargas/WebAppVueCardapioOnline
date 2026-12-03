<template>
  <header class="dashboard-navbar">
    <img src="../../../assets/logo_branco.png" />
    <a href="" @click.prevent="logout" class="logout"
      >Sair <i class="fa fa-sign-out-alt"></i
    ></a>
  </header>
</template>

<script>
export default {
  name: "SideBarComponent",
  methods: {
    logout() {
        localStorage.clear();
      this.$router.push('/');
    },
  },
};
</script>
