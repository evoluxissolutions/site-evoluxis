<script setup lang="ts">
import Breadcrumb from "~/components/sections/Breadcrumb.vue";
import FaqSectionOne from "~/components/sections/FaqSectionOne.vue";
import ProcessSectionOne from "~/components/sections/ProcessSectionOne.vue";

const menus = ref([
  { label: 'Como funciona' }
]);
</script>

<template>
  <Breadcrumb title="Como funciona" :menu="menus"/>
  <ProcessSectionOne/>
  <FaqSectionOne/>
</template>
