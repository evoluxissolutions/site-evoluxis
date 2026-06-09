<script setup lang="ts">
import type { Component } from 'vue'

import {
  Building2,
  ReceiptText,
  FileCheck2,
  IdCard,
  KeyRound,
  ClipboardCheck,
  FileText,
  Handshake,
  ShieldCheck,
  Check,
} from 'lucide-vue-next'

import { evoluxisServices } from '~/config/evoluxisServices'

const serviceIcons: Record<string, Component> = {
  'legalizacao-empresarial': Building2,
  'regularizacao-fiscal': ReceiptText,
  'imposto-de-renda': FileCheck2,
  'cpf-cnpj': IdCard,
  'certificado-digital': KeyRound,
  'licencas-alvaras': ClipboardCheck,
  'certidoes-empresariais': FileText,
  'apoio-ao-empreendedor': Handshake,
}
</script>

<template>
  <div class="tv-service-page-area pt-130 pb-30">
    <div class="container">
      <div class="row justify-content-center">
        <div class="col-xl-8 col-lg-10 text-center">
          <div class="tv-section-title-box mb-60">
            <span class="tv-section-subtitle tv-spltv-text tv-spltv-in-right">
              Todas as soluções
            </span>

            <h4 class="tv-section-title pb-20 tv-spltv-text tv-spltv-in-right">
              Da abertura à regularização: tudo o que sua empresa precisa em um só lugar.
            </h4>

            <p>
              Escolha uma solução para ver detalhes, etapas e como a Evoluxis pode orientar seu processo.
            </p>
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
          <div class="single-service-item service-page-card mb-30">
            <span class="service-icon">
              <component
                :is="serviceIcons[service.slug] || ShieldCheck"
                :size="31"
                :stroke-width="1.8"
              />
            </span>

            <h3 class="service-section-title">
              {{ service.title }}
            </h3>

            <p>
              {{ service.summary }}
            </p>

            <ul class="service-card-list">
              <li v-for="item in service.items.slice(0, 3)" :key="item">
                <span>
                  <Check :size="15" :stroke-width="2.2" />
                </span>
                {{ item }}
              </li>
            </ul>

            <NuxtLink :to="`/service/${service.slug}`" class="tv-normal-btn">
              Ver solução
              <i class="fa-solid fa-arrow-right"></i>
            </NuxtLink>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>