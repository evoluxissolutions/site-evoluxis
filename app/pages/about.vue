<script setup lang="ts">
import Breadcrumb from "~/components/sections/Breadcrumb.vue";
import AboutSectionOne from "~/components/sections/AboutSectionOne.vue";
import CounterSectionOne from "~/components/sections/CounterSectionOne.vue";
import TestimonialSectionOne from "~/components/sections/TestimonialSectionOne.vue";

const menus = ref([
  { label: 'Quem somos' }
]);
</script>

<template>
  <Breadcrumb title="Quem somos" :menu="menus"/>
  <AboutSectionOne/>
  <CounterSectionOne/>
  <TestimonialSectionOne/>
</template>
