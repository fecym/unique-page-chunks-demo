<template>
  <div class="page-b">
    <Header/>
    <h1>Page B</h1>
    <Footer/>
  </div>
</template>

<script setup>
import Header from './components/Header.vue'
import Footer from './components/Footer.vue'
import {useLog} from "./composables/useLog.js";

useLog()
</script>