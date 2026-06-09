<script setup lang="ts">
import { evoluxisServices } from '~/config/evoluxisServices';
</script>

<template>
  <div class="tv-cta-area pt-150 cta-one-bg">
    <div class="container">
      <div class="row align-items-center">
        <div class="col-xxl-7 col-xl-6 col-lg-6 col-md-5">
          <div class="video-play-btn-area p-relative"></div>
        </div>
        <div class="col-xxl-5 col-xl-6 col-lg-6 col-md-7 p-relative">
          <div class="cta-form">
            <h2>Fale com a Evoluxis</h2>
            <p>Receba uma orientação inicial para entender o melhor caminho para sua empresa.</p>
            <div class="tv-contact-select">
              <form action="#">
                <div class="it-contact-input-box mb-20">
                  <input type="text" placeholder="Nome completo *">
                </div>
                <div class="it-contact-input-box mb-20">
                  <input type="email" placeholder="E-mail *">
                </div>
                <div class="it-contact-input-box mb-20">
                  <select class="nice-select">
                    <option value="" selected>Selecione o serviço *</option>
                    <option v-for="service in evoluxisServices" :key="service.slug" :value="service.slug">
                      {{ service.title }}
                    </option>
                  </select>
                </div>
                <div class="it-contact-textarea-box">
                  <textarea placeholder="Conte rapidamente sua necessidade *"></textarea>
                </div>
                <div class="it-contact-sumbit-box cta">
                  <a href="https://wa.me/5511978576634" target="_blank" class="tv-btn-secondary p-relative">
                    <span class="btn-wrap">
                      <span class="btn-text1">Falar no WhatsApp</span>
                      <span class="btn-text2">Falar no WhatsApp</span>
                    </span>
                  </a>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
