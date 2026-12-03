<template>
  <header class="public-navbar">
    <img src="../../../assets/logo_branco.png" />
    <h1 class="logout">Delivery</h1>
    <nav class="header-actions" aria-label="Links do projeto">
      <a
        class="header-link"
        href="https://github.com/paulovargas/WebAppVueCardapioOnline"
        target="_blank"
        rel="noopener noreferrer"
      >
        Repositório GitHub
      </a>
      <router-link :to="{ name: 'login' }" class="header-link">
        Entrar no Sistema <i class="fa fa-sign-out-alt"></i>
      </router-link>
    </nav>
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

.public-navbar .header-actions {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 10px;
  margin-left: auto;
}

.public-navbar .header-link {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 10px 14px;
  border: 1px solid rgb(255 255 255 / 40%);
  border-radius: 6px;
  color: #fff;
  line-height: 1;
  white-space: nowrap;
  text-decoration: none;
  transition: background-color 160ms ease;
}

.public-navbar .header-link:hover {
  background: rgb(255 255 255 / 14%);
}

@media (max-width: 760px) {
  .public-navbar .header-actions {
    gap: 6px;
  }

  .public-navbar .header-link {
    padding: 9px 10px;
    font-size: 0.8rem;
  }
}

@media (max-width: 420px) {
  .public-navbar .header-actions {
    gap: 4px;
  }

  .public-navbar .header-link {
    gap: 5px;
    padding: 8px 6px;
    font-size: 0.68rem;
  }
}
</style>
