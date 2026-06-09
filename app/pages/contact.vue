<script setup lang="ts">
import Breadcrumb from "~/components/sections/Breadcrumb.vue";
import ContactSectionOne from "~/components/sections/ContactSectionOne.vue";

const menus = ref([
  { label: 'Contato' }
]);
</script>

<template>
  <Breadcrumb title="Contato" :menu="menus"/>
  <ContactSectionOne/>

  <div class="tv-google-map wow itfadeUp" data-wow-delay=".2s">
    <iframe
      class="tv-map"
      src="https://www.google.com/maps?q=Alameda%20Prof.%20Lucas%20Nogueira%20Garcez%202213%20Atibaia%20SP&output=embed"
      style="border:0;"
      :allowfullscreen="true"
      loading="lazy"
      referrerpolicy="no-referrer-when-downgrade"
    ></iframe>
  </div>
</template>
