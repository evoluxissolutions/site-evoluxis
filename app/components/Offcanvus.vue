<script setup lang="ts">
import { useOffcanvas } from '~/composables/useOffcanvas';
import NavMenu from "~/components/header/NavMenu.vue";

const { isOffcanvasOpen, closeOffcanvas } = useOffcanvas();
</script>

<template>
  <div class="tv-offcanvas-area">
    <div class="itoffcanvas" :class="{ 'opened': isOffcanvasOpen }">
      <div class="itoffcanvas__close-btn">
        <button class="close-btn" @click="closeOffcanvas"><i class="fal fa-times"></i></button>
      </div>
      <div class="itoffcanvas__logo">
        <NuxtLink to="/">
          <img src="@/assets/img/logo/logo-white.png" alt="">
        </NuxtLink>
      </div>
      <div class="itoffcanvas__text">
        <p>Da abertura à regularização: tudo o que sua empresa precisa em um só lugar.</p>
      </div>
      <div class="tv-menu-mobile d-xl-none">
        <NavMenu :is-mobile="true"/>
      </div>
      <div class="itoffcanvas__info">
        <h3 class="offcanva-title">Contato</h3>
        <div class="tv-info-wrapper mb-20 d-flex align-items-center">
          <div class="itoffcanvas__info-icon">
            <a href="#"><i class="fal fa-envelope"></i></a>
          </div>
          <div class="itoffcanvas__info-address">
            <span>WhatsApp</span>
            <a href="https://wa.me/5511978576634" target="_blank">Falar no WhatsApp</a>
          </div>
        </div>
        <div class="tv-info-wrapper mb-20 d-flex align-items-center">
          <div class="itoffcanvas__info-icon">
            <a href="#"><i class="fal fa-phone-alt"></i></a>
          </div>
          <div class="itoffcanvas__info-address">
            <span>Telefone</span>
            <a href="tel:+5511978576634">+55 11 97857-6634</a>
          </div>
        </div>
        <div class="tv-info-wrapper mb-20 d-flex align-items-center">
          <div class="itoffcanvas__info-icon">
            <a href="#"><i class="fas fa-map-marker-alt"></i></a>
          </div>
          <div class="itoffcanvas__info-address">
            <span>Endereço</span>
            <a href="https://www.google.com/maps/search/?api=1&query=Alameda%20Prof.%20Lucas%20Nogueira%20Garcez%202213%20Atibaia%20SP" target="_blank">Alameda Prof. Lucas Nogueira Garcez, 2213 - Atibaia - SP</a>
          </div>
        </div>
      </div>
    </div>
  </div>
  <div class="body-overlay" :class="{apply : isOffcanvasOpen}" @click="closeOffcanvas"></div>
</template>

<style scoped>

</style>
