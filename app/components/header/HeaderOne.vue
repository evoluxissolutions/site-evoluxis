<script setup lang="ts">
import { useOffcanvas } from '~/composables/useOffcanvas';
import NavMenu from "~/components/header/NavMenu.vue";

const { toggleOffcanvas } = useOffcanvas();

const { isSticky } = useStickyScroll(250);
</script>

<template>
  <header class="tv-header-height">
    <!-- header-area-start -->
    <div
        id="header-sticky"
        class="tv-header-area header-style-1 tv-header-ptb p-relative"
        :class="{ 'header-sticky': isSticky }"
    >

      <div class="container container-1750">
        <div class="tv-header-main">
          <div class="tv-header-logo">
            <NuxtLink to="/"><img src="@/assets/img/logo/logo-01.svg" alt=""></NuxtLink>
          </div>
          <div class="tv-header-menu tv-header-dropdown d-none d-xl-block">
            <NavMenu/>
          </div>
          <div class="tv-header-right-action d-flex justify-content-end align-items-center">
            <a href="https://wa.me/5511978576634" target="_blank" class="tv-btn-primary d-none d-md-block">
              <span class="btn-wrap">
                <span class="btn-text1">Falar no WhatsApp</span>
                <span class="btn-text2">Falar no WhatsApp</span>
              </span>
            </a>
            <div class="tv-header-bar">
              <button class="tv-menu-bar" @click="toggleOffcanvas">
                <span>
                  <i class="fa-solid fa-bars-staggered"></i>
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
    <!-- header-area-end -->

  </header>
</template>

<style scoped>

</style>
