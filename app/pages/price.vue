<script setup lang="ts">
import Breadcrumb from "~/components/sections/Breadcrumb.vue";
import PricingSectionOne from "~/components/sections/PricingSectionOne.vue";
import FaqSectionOne from "~/components/sections/FaqSectionOne.vue";

const menus = ref([
  { label: 'Evoluxis Empreendedor' }
]);
</script>

<template>
  <Breadcrumb title="Evoluxis Empreendedor" :menu="menus"/>
  <PricingSectionOne/>
  <FaqSectionOne/>
</template>
