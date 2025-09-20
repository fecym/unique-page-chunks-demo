<script setup>
// 不需要导入 HelloWorld 组件，因为我们将使用路由视图
</script>

<template>
  <div class="nav">
    <router-link to="/page-a">页面A</router-link> |
    <router-link to="/page-b">页面B</router-link> |
    <router-link to="/page-c">页面C</router-link>
  </div>
  <router-view />
</template>

<style scoped>
.nav {
  padding: 30px;
}

.nav a {
  font-weight: bold;
  color: #2c3e50;
  margin-right: 10px;
}

.nav a.router-link-exact-active {
  color: #42b983;
}
</style>
