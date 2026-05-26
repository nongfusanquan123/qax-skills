<template>
  <div id="app" :class="{ 'is-dashboard': isDashboard }">
    <header v-if="!isDashboard">
      <h1>Visual Skill</h1>
      <nav>
         <router-link to="/">首页</router-link> |
        <router-link to="/about">关于我们</router-link> |
        <!-- <router-link to="/contact">联系我们</router-link>
         <router-link to="/anguan">安管</router-link> -->
        <router-link to="/vis">大屏可视化</router-link>
      </nav>
    </header>
    <main :class="{ 'dashboard-main': isDashboard }">
      <router-view/>
    </main>
    <footer v-if="!isDashboard">
      <p>&copy; 2026 Visual Skill. All rights reserved.</p>
    </footer>
  </div>
</template>

<script>
export default {
  name: 'App',
  computed: {
    isDashboard() {
      return this.$route.path === '/dashboard' || this.$route.path === '/vis';
    }
  }
}
</script>

<style>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: 'Arial', sans-serif;
  line-height: 1.6;
  color: #333;
}

#app {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

header {
  background-color: #42b983;
  color: white;
  padding: 1rem;
  text-align: center;
}

header h1 {
  margin-bottom: 1rem;
}

nav {
  margin-top: 1rem;
}

nav a {
  color: white;
  text-decoration: none;
  margin: 0 10px;
  font-weight: bold;
}

nav a:hover {
  text-decoration: underline;
}

nav a.router-link-active {
  text-decoration: underline;
}

main {
  flex: 1;
  padding: 2rem;
}

footer {
  background-color: #f8f9fa;
  text-align: center;
  padding: 1rem;
  border-top: 1px solid #e9ecef;
}

@media (max-width: 768px) {
  nav a {
    display: block;
    margin: 5px 0;
  }
  
  main {
    padding: 1rem;
  }
}

/* 大屏模式：移除 padding，全屏展示 */
#app.is-dashboard {
  min-height: 100vh;
  height: 100vh;
  overflow: hidden;
}

#app.is-dashboard .dashboard-main {
  flex: 1;
  padding: 0;
  overflow: hidden;
}
</style>
