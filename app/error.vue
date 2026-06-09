<script setup lang="ts">
import type { NuxtError } from '#app'
import Breadcrumb from '~/components/sections/Breadcrumb.vue'

const props = defineProps<{
  error: NuxtError
}>()

const statusCode = computed(() => props.error?.statusCode || 404)

const errorTitle = computed(() => {
  if (statusCode.value === 404) {
    return 'Página não encontrada'
  }

  return 'Algo deu errado'
})

const errorText = computed(() => {
  if (statusCode.value === 404) {
    return 'A página que você tentou acessar não existe ou foi removida.'
  }

  return 'Ocorreu um erro inesperado. Tente voltar para a página inicial.'
})

const menus = computed(() => [
  { label: String(statusCode.value) },
])

const handleError = () => {
  clearError({ redirect: '/' })
}
</script>

<template>
  <!-- breadcrumb area start -->
  <Breadcrumb :title="String(statusCode)" :menu="menus" />
  <!-- breadcrumb area end -->

  <!-- error page area start -->
  <div class="tv-error-area pt-130 pb-125">
    <div class="container">
      <div class="row justify-content-center">
        <div class="col-xxl-12 col-xl-7 col-lg-7 col-md-9">
          <div
            class="tv-error-thumb text-center mb-80 wow itfadeUp"
            data-wow-duration=".9s"
            data-wow-delay=".3s"
          >
            <img src="@/assets/img/about/error.png" alt="Página não encontrada" />
          </div>
        </div>
      </div>

      <div class="row">
        <div class="col-12">
          <div class="tv-error-content text-center">
            <span class="tv-section-subtitle">
              Erro {{ statusCode }}
            </span>

            <h5 class="tv-section-title pb-20 tv-spltv-text tv-spltv-in-right">
              {{ errorTitle }}
            </h5>

            <p class="tv-error-text">
              {{ errorText }}
            </p>

            <div
              class="tv-fade-anim"
              data-fade-from="top"
              data-ease="bounce"
              data-delay=".5"
            >
              <button
                type="button"
                class="tv-btn-primary p-relative"
                @click="handleError"
              >
                <span class="btn-wrap">
                  <span class="btn-text1">Voltar para início</span>
                  <span class="btn-text2">Voltar para início</span>
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
  <!-- error page area end -->
</template>