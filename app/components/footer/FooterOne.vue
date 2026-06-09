<script setup lang="ts">
import { evoluxisServices } from '~/config/evoluxisServices';
</script>

<template>
  <div class="tv-footer-block">
    <section class="tv-footer-cta-section" aria-label="Contato rapido">
      <div class="tv-footer-top-area">
        <div class="container">
          <div class="tv-footer-top-area-form">
            <div class="row align-items-center">
              <div class="col-xl-5 col-12">
                <div class="tv-footer-top-heading">
                  <h2 class="tv-spltv-text tv-spltv-in-right">Pronto para organizar sua empresa?</h2>
                </div>
              </div>
              <div class="col-xl-7 col-12 text-xl-end">
                <div class="tv-footer-top-form">
                  <form action="#">
                    <input type="email" placeholder="Seu melhor e-mail" required>
                    <button class="tv-btn-primary p-relative">
                      <span class="btn-wrap">
                        <span class="btn-text1">Pedir orientação</span>
                        <span class="btn-text2">Pedir orientação</span>
                      </span>
                    </button>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <footer class="tv-footer-wrap footer-bg z-index-1 evoluxis-footer-main">
      <div class="tv-footer-area mb-65">
        <div class="container">
          <div class="row">
            <div class="col-xl-4 col-lg-4 col-md-6 col-sm-6 mb-50">
              <div class="tv-footer-widget tv-footer-col-1">
                <div class="tv-footer-widget-logo mb-30">
                  <NuxtLink to="/"><img src="@/assets/img/logo/logo-white2.png" alt=""></NuxtLink>
                </div>
                <div class="tv-footer-widget-text">
                  <p>Soluções inteligentes para empresas que querem evoluir com segurança, organização e tecnologia.</p>
                </div>
                <div class="tv-footer-widget-contact-info">
                  <ul>
                    <li>
                      <a href="tel:+5511978576634"><i class="fa-solid fa-phone"></i>+55 11 97857-6634</a>
                    </li>
                    <li>
                      <a href="https://wa.me/5511978576634" target="_blank"><i class="fa-brands fa-whatsapp"></i>Falar no WhatsApp</a>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            <div class="col-xl-3 col-lg-4 col-md-6 col-sm-6 mb-50">
              <div class="tv-footer-widget tv-footer-col-2">
                <h4 class="tv-footer-widget-title">Links rápidos</h4>
                <div class="tv-footer-widget-menu">
                  <ul>
                    <li><NuxtLink to="/about">Quem somos</NuxtLink></li>
                    <li><NuxtLink to="/service">Soluções</NuxtLink></li>
                    <li><NuxtLink to="/price">Evoluxis Empreendedor</NuxtLink></li>
                    <li><NuxtLink to="/faq">Como funciona</NuxtLink></li>
                    <li><NuxtLink to="/contact">Contato</NuxtLink></li>
                  </ul>
                </div>
              </div>
            </div>

            <div class="col-xl-2 col-lg-4 col-md-6 col-sm-6 mb-50">
              <div class="tv-footer-widget tv-footer-col-3 d-flex justify-content-xl-end">
                <div>
                  <h4 class="tv-footer-widget-title">Serviços</h4>
                  <div class="tv-footer-widget-menu">
                    <ul>
                      <li v-for="service in evoluxisServices" :key="service.slug">
                        <NuxtLink :to="`/service/${service.slug}`">{{ service.title }}</NuxtLink>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            <div class="col-xl-3 col-lg-4 col-md-6 col-sm-6 mb-50">
              <div class="tv-footer-widget tv-footer-col-4 d-flex justify-content-xl-end">
                <div>
                  <h4 class="tv-footer-widget-title">Atendimento</h4>
                  <div class="tv-footer-widget-menu">
                    <ul>
                      <li><a href="https://wa.me/5511978576634" target="_blank">WhatsApp</a></li>
                      <li><a target="_blank" href="https://www.google.com/maps/search/?api=1&query=Alameda%20Prof.%20Lucas%20Nogueira%20Garcez%202213%20Atibaia%20SP">Atibaia - SP</a></li>
                      <li><NuxtLink to="/faq">Perguntas frequentes</NuxtLink></li>
                      <li><NuxtLink to="/contact">Orientação inicial</NuxtLink></li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="tv-copyright-area">
        <div class="container">
          <div class="tv-copyright-border">
            <div class="row align-items-center">
              <div class="col-lg-6">
                <div class="tv-copyright-left text-center text-lg-start">
                  <p class="mb-0">&copy; 2026 <a href="#">Evoluxis Solutions</a>. Todos os direitos reservados.</p>
                </div>
              </div>
              <div class="col-lg-6 text-end">
                <div class="tv-footer-widget-social">
                  <a href="#"><i class="fa-brands fa-facebook-f"></i></a>
                  <a href="#"><i class="fa-brands fa-twitter"></i></a>
                  <a href="#"><i class="fa-brands fa-instagram"></i></a>
                  <a href="#"><i class="fa-brands fa-linkedin-in"></i></a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  </div>
</template>
