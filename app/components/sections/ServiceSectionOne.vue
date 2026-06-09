<script setup lang="ts">
import type { Component } from 'vue'

import {
  Building2,
  ReceiptText,
  FileCheck2,
  IdCard,
  ShieldCheck,
} from 'lucide-vue-next'

import { evoluxisServices } from '~/config/evoluxisServices'

const featuredServices = evoluxisServices.slice(0, 4)

const serviceIcons: Record<string, Component> = {
  'legalizacao-empresarial': Building2,
  'regularizacao-fiscal': ReceiptText,
  'imposto-de-renda': FileCheck2,
  'cpf-cnpj': IdCard,
}
</script>

<template>
  <div class="tv-service-area gray-bg pt-130 pb-130">
    <div class="container">
      <div class="row justify-content-center">
        <div class="col-12 text-center">
          <div class="tv-section-title-box mb-60">
            <span class="tv-section-subtitle tv-spltv-text tv-spltv-in-right">
              Soluções
            </span>

            <h4 class="tv-section-title pb-20 tv-spltv-text tv-spltv-in-right">
              Tudo que sua empresa precisa para operar com mais segurança.
            </h4>
          </div>
        </div>
      </div>

      <div class="row">
        <div
          v-for="(service, index) in featuredServices"
          :key="service.slug"
          class="col-xl-3 col-lg-4 col-md-6 wow itfadeUp"
          data-wow-duration=".9s"
          :data-wow-delay="`.${index + 3}s`"
        >
          <div class="single-service-item mb-30">
            <span class="service-icon">
  <component
    :is="serviceIcons[service.slug] || ShieldCheck"
    :size="34"
    :stroke-width="1.8"
  />
</span>

            <h3 class="service-section-title">
              {{ service.title }}
            </h3>

            <p>{{ service.summary }}</p>

            <NuxtLink :to="`/service/${service.slug}`" class="tv-normal-btn">
              Saiba mais
              <i class="fa-solid fa-arrow-right"></i>
            </NuxtLink>
          </div>
        </div>
      </div>

      <div class="row">
        <div class="col-12 text-center mt-30">
          <div class="service-bottom-text">
            <p>
              Empresa parada por pendências? CNPJ irregular? Dificuldade para emitir notas?
              <NuxtLink to="/contact">Fale com a Evoluxis</NuxtLink>.
            </p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>