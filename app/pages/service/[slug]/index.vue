<script setup lang="ts">
import type { Component } from 'vue'

import {
  AlertCircle,
  ArrowRight,
  ArrowUpRight,
  Building2,
  Check,
  ClipboardCheck,
  FileCheck2,
  FileText,
  FolderOpen,
  Handshake,
  IdCard,
  KeyRound,
  ReceiptText,
  ShieldCheck,
} from 'lucide-vue-next'

import Breadcrumb from "~/components/sections/Breadcrumb.vue";
import CtaSectionOne from "~/components/sections/CtaSectionOne.vue";
import { evoluxisServices } from "~/config/evoluxisServices";

const route = useRoute();

const service = computed(() => {
  const slug = String(route.params.slug || 'solucoes');
  return evoluxisServices.find((item) => item.slug === slug);
});

const relatedServices = computed(() => {
  if (!service.value) return evoluxisServices.slice(0, 3);
  return evoluxisServices.filter((item) => item.slug !== service.value?.slug).slice(0, 3);
});

const menus = computed(() => [
  { label: 'Soluções', link: '/service' },
  { label: service.value?.title || 'Solução não encontrada' }
]);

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
  <Breadcrumb :title="service?.title || 'Solução não encontrada'" :menu="menus"/>

  <template v-if="service">
    <section class="tv-service-page-area pt-130 pb-80">
      <div class="container">
        <div class="row align-items-center">
          <div class="col-xl-7 col-lg-7 mb-50">
            <div class="tv-section-title-box mb-35">
              <span class="tv-section-subtitle tv-spltv-text tv-spltv-in-right">{{ service.eyebrow }}</span>
              <h2 class="tv-section-title tv-spltv-text tv-spltv-in-right">{{ service.heroTitle }}</h2>
              <p class="mt-20">{{ service.description }}</p>
            </div>

            <div class="d-flex flex-wrap gap-3">
              <a href="https://wa.me/5511978576634" target="_blank" class="tv-btn-primary">
                <span class="btn-wrap">
                  <span class="btn-text1">Falar no WhatsApp</span>
                  <span class="btn-text2">Falar no WhatsApp</span>
                </span>
              </a>

              <NuxtLink to="/service" class="tv-btn-secondary">
                <span class="btn-wrap">
                  <span class="btn-text1">Ver todas as soluções</span>
                  <span class="btn-text2">Ver todas as soluções</span>
                </span>
              </NuxtLink>
            </div>
          </div>

          <div class="col-xl-5 col-lg-5 mb-50">
            <div class="single-price-box active">
              <span class="tag">solução</span>
              <h4 class="price-package">Para quem é</h4>
              <p>{{ service.idealFor }}</p>

              <ul>
                <li v-for="outcome in service.outcomes" :key="outcome">
                  <Check :size="16" :stroke-width="2.4" />
                  {{ outcome }}
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="tv-service-area gray-bg pt-130 pb-100">
      <div class="container">
        <div class="row justify-content-center">
          <div class="col-xl-8 text-center">
            <div class="tv-section-title-box mb-60">
              <span class="tv-section-subtitle tv-spltv-text tv-spltv-in-right">Quando procurar</span>
              <h4 class="tv-section-title pb-20 tv-spltv-text tv-spltv-in-right">Sinais de que essa solução pode ser o caminho certo.</h4>
            </div>
          </div>
        </div>

        <div class="row">
          <div v-for="point in service.painPoints" :key="point" class="col-xl-3 col-lg-4 col-md-6 mb-30">
            <div class="single-service-item">
              <span class="service-icon">
                <AlertCircle :size="32" :stroke-width="1.8" />
              </span>

              <p>{{ point }}</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="tv-service-page-area pt-130 pb-100">
      <div class="container">
        <div class="row">
          <div class="col-xl-7 col-lg-7 mb-50">
            <div class="single-service-item gray-bg">
              <span class="service-icon">
                <component
                  :is="serviceIcons[service.slug] || ShieldCheck"
                  :size="32"
                  :stroke-width="1.8"
                />
              </span>

              <h3 class="service-section-title">O que a Evoluxis pode fazer por você</h3>

              <ul>
                <li v-for="item in service.items" :key="item">
                  <Check :size="16" :stroke-width="2.4" />
                  {{ item }}
                </li>
              </ul>
            </div>
          </div>

          <div class="col-xl-5 col-lg-5 mb-50">
            <div class="single-service-item gray-bg">
              <span class="service-icon">
                <FolderOpen :size="32" :stroke-width="1.8" />
              </span>

              <h3 class="service-section-title">Documentos e informações úteis</h3>

              <ul>
                <li v-for="document in service.documents" :key="document">
                  <Check :size="16" :stroke-width="2.4" />
                  {{ document }}
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="tv-process-area pt-130 pb-100 gray-bg">
      <div class="container">
        <div class="row justify-content-center">
          <div class="col-xl-8 text-center">
            <div class="tv-section-title-box mb-60">
              <span class="tv-section-subtitle tv-spltv-text tv-spltv-in-right">Como funciona</span>
              <h4 class="tv-section-title tv-spltv-text tv-spltv-in-right">Um processo claro para sair da dúvida e avançar com segurança.</h4>
            </div>
          </div>
        </div>

        <div class="row">
          <div v-for="(step, index) in service.steps" :key="step.title" class="col-xl-3 col-lg-6 col-md-6 mb-30">
            <div class="single-process-box">
              <img src="@/assets/img/process/process-1-1.png" alt="">

              <div class="process-box-content">
                <span>ETAPA - {{ String(index + 1).padStart(2, '0') }}</span>
                <h2>{{ step.title }}</h2>
                <p>{{ step.text }}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="tv-faq-area pt-130 pb-100">
      <div class="container">
        <div class="row align-items-start">
          <div class="col-xl-5 col-lg-5 mb-50">
            <div class="tv-section-title-box">
              <span class="tv-section-subtitle tv-spltv-text tv-spltv-in-right">FAQ</span>
              <h4 class="tv-section-title tv-spltv-text tv-spltv-in-right">Perguntas frequentes sobre {{ service.title }}.</h4>
              <p class="mt-20">As respostas ajudam no primeiro entendimento. A orientação final depende da análise dos dados e documentos do seu caso.</p>
            </div>
          </div>

          <div class="col-xl-7 col-lg-7 mb-50">
            <div class="tv-faq-accordion">
              <div class="tv-custom-accordion">
                <div class="accordion" :id="`faq-${service.slug}`">
                  <div v-for="(faq, index) in service.faqs" :key="faq.question" class="accordion-items">
                    <h2 class="accordion-header" :id="`heading-${service.slug}-${index}`">
                      <button
                        class="accordion-buttons"
                        :class="{ collapsed: index !== 0 }"
                        type="button"
                        data-bs-toggle="collapse"
                        :data-bs-target="`#collapse-${service.slug}-${index}`"
                        :aria-expanded="index === 0"
                        :aria-controls="`collapse-${service.slug}-${index}`"
                      >
                        {{ faq.question }}
                      </button>
                    </h2>

                    <div
                      :id="`collapse-${service.slug}-${index}`"
                      class="accordion-collapse collapse"
                      :class="{ show: index === 0 }"
                      :aria-labelledby="`heading-${service.slug}-${index}`"
                      :data-bs-parent="`#faq-${service.slug}`"
                    >
                      <div class="accordion-body d-flex align-items-center">
                        <p class="mb-0">{{ faq.answer }}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="tv-service-page-area gray-bg pt-130 pb-100">
      <div class="container">
        <div class="row justify-content-center">
          <div class="col-xl-8 text-center">
            <div class="tv-section-title-box mb-60">
              <span class="tv-section-subtitle tv-spltv-text tv-spltv-in-right">Outras soluções</span>
              <h4 class="tv-section-title pb-20 tv-spltv-text tv-spltv-in-right">Você também pode precisar.</h4>
            </div>
          </div>
        </div>

        <div class="row">
          <div v-for="related in relatedServices" :key="related.slug" class="col-xl-4 col-lg-4 col-md-6 mb-30">
            <div class="single-service-item">
              <span class="service-icon">
                <component
                  :is="serviceIcons[related.slug] || ArrowUpRight"
                  :size="32"
                  :stroke-width="1.8"
                />
              </span>

              <h3 class="service-section-title">{{ related.title }}</h3>
              <p>{{ related.summary }}</p>

              <NuxtLink :to="`/service/${related.slug}`" class="tv-normal-btn">
                Ver solução
                <ArrowRight :size="16" :stroke-width="2.2" />
              </NuxtLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  </template>

  <div v-else class="tv-service-page-area pt-130 pb-130">
    <div class="container text-center">
      <h2>Solução não encontrada</h2>
      <p>Confira a lista completa de soluções da Evoluxis.</p>

      <NuxtLink to="/service" class="tv-btn-primary">
        <span class="btn-wrap">
          <span class="btn-text1">Ver soluções</span>
          <span class="btn-text2">Ver soluções</span>
        </span>
      </NuxtLink>
    </div>
  </div>

  <CtaSectionOne/>
</template>