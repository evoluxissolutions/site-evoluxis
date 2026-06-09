<script setup lang="ts">
import { evoluxisServices } from '~/config/evoluxisServices';
</script>

<template>
  <div class="tv-service-page-area pt-130 pb-30">
    <div class="container">
      <div class="row justify-content-center">
        <div class="col-xl-8 col-lg-10 text-center">
          <div class="tv-section-title-box mb-60">
            <span class="tv-section-subtitle tv-spltv-text tv-spltv-in-right">Todas as soluções</span>
            <h4 class="tv-section-title pb-20 tv-spltv-text tv-spltv-in-right">Da abertura à regularização: tudo o que sua empresa precisa em um só lugar.</h4>
            <p>Escolha uma solução para ver detalhes, etapas e como a Evoluxis pode orientar seu processo.</p>
          </div>
        </div>
      </div>
      <div class="row">
        <div
          v-for="(service, index) in evoluxisServices"
          :key="service.slug"
          class="col-xxl-3 col-xl-3 col-lg-4 col-md-6 wow itfadeUp"
          data-wow-duration=".9s"
          :data-wow-delay="`${0.3 + index / 10}s`"
        >
          <div class="single-service-item gray-bg mb-30">
            <span class="service-icon">
              <i class="fa-solid fa-file-circle-check"></i>
            </span>
            <h3 class="service-section-title">{{ service.title }}</h3>
            <p>{{ service.summary }}</p>
            <ul class="mt-20">
              <li v-for="item in service.items.slice(0, 3)" :key="item">
                <i class="fa-regular fa-check"></i> {{ item }}
              </li>
            </ul>
            <NuxtLink :to="`/service/${service.slug}`" class="tv-normal-btn">Ver solução <i class="fa-solid fa-arrow-right"></i></NuxtLink>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
