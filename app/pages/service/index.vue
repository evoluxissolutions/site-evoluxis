<script setup lang="ts">
import Breadcrumb from "~/components/sections/Breadcrumb.vue";
import ServiceSectionFour from "~/components/sections/ServiceSectionFour.vue";
import TestimonialSectionOne from "~/components/sections/TestimonialSectionOne.vue";

const menus = ref([
  { label: 'Soluções' }
]);
</script>

<template>
  <Breadcrumb title="Soluções" :menu="menus"/>
  <ServiceSectionFour/>
  <TestimonialSectionOne/>
</template>
