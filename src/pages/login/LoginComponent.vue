<template>
  <div class="main">
    <div class="login">
      <div class="content-login">
        <header>
          <h1>Login no Sistema</h1>
        </header>
        <div class="form">
          <form novalidate @submit.stop.prevent="submit">
            <div class="form-group">
              <label for="login-email">Email</label>
              <input
                id="login-email"
                v-model="email"
                type="email"
                class="form-control"
                autocomplete="username"
                placeholder="Email"
                required
                :aria-invalid="Boolean(errors.email)"
                aria-describedby="login-email-error"
                @input="clearError('email')"
              />
              <small v-if="errors.email" id="login-email-error" class="field-error">{{ errors.email }}</small>
            </div>

            <div class="form-group mt-3">
              <label for="login-password">Senha</label>
              <input
                id="login-password"
                v-model="password"
                type="password"
                class="form-control"
                autocomplete="current-password"
                placeholder="Senha"
                required
                :aria-invalid="Boolean(errors.password)"
                aria-describedby="login-password-error"
                @input="clearError('password')"
              />
              <small v-if="errors.password" id="login-password-error" class="field-error">{{ errors.password }}</small>
            </div>

            <p v-if="errors.general" class="login-error" role="alert">{{ errors.general }}</p>

            <button type="submit" class="btn-login" :disabled="isSubmitting">
              {{ isSubmitting ? 'Entrando...' : 'Entrar' }}
            </button>
          </form>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: "LoginComponent",
  data() {
    return {
      email: '',
      password: '',
      errors: { email: '', password: '', general: '' },
      isSubmitting: false,
    };
  },
  methods: {
    async submit() {
      this.errors = { email: '', password: '', general: '' };
      const email = this.email.trim();

      if (!email) {
        this.errors.email = 'Informe seu e-mail.';
      } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        this.errors.email = 'Informe um e-mail válido.';
      }

      if (!this.password) {
        this.errors.password = 'Informe sua senha.';
      }

      if (this.errors.email || this.errors.password) return;

      this.isSubmitting = true;
      try {
        const response = await fetch('http://localhost:8000/api/login', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email, password: this.password }),
        });
        const result = await response.json();

        const invalidCredentials = typeof result === 'string'
          && result.toLocaleLowerCase('pt-BR').includes('inválido');

        if (!response.ok || typeof result !== 'string' || !result || invalidCredentials) {
          this.errors.general = typeof result === 'string' && result
            ? result
            : result?.message || 'E-mail ou senha inválidos.';
          return;
        }

        localStorage.setItem('token', result);
        await this.$router.push({ name: 'home' });
      } catch {
        this.errors.general = 'Não foi possível conectar ao servidor. Tente novamente.';
      } finally {
        this.isSubmitting = false;
      }
    },
    clearError(field) {
      this.errors[field] = '';
      this.errors.general = '';
    },
  },
};
</script>

<style lang="scss" src="./style.scss" scoped />
