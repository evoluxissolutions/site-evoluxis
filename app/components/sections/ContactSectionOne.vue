<script setup lang="ts">
const form = reactive({
  name: '',
  email: '',
  service: '',
  message: '',
});

const isSending = ref(false);
const feedback = reactive({
  type: '',
  message: '',
});

const submitContactForm = async () => {
  feedback.type = '';
  feedback.message = '';
  isSending.value = true;

  try {
    const response = await $fetch<{ message?: string }>('/api/contact', {
      method: 'POST',
      body: {
        ...form,
        source: 'Página de contato',
      },
    });

    feedback.type = 'success';
    feedback.message = response.message || 'Solicitação enviada com sucesso. A Evoluxis retornará em breve.';

    form.name = '';
    form.email = '';
    form.service = '';
    form.message = '';
  } catch (error: any) {
    feedback.type = 'error';
    feedback.message = error?.data?.statusMessage || 'Não foi possível enviar agora. Tente novamente em instantes.';
  } finally {
    isSending.value = false;
  }
};
</script>

<template>
  <div class="tv-contact-area pt-130 pb-130">
    <div class="container">
      <div class="tv-contact-wrap">
        <div class="row gy-4 align-items-center">
          <div class="col-xxl-6 col-xl-6 col-lg-6">
            <div class="tv-contact-left-wrap">
              <div class="tv-section-title-box mb-44">
                <span class="tv-section-subtitle tv-spltv-text tv-spltv-in-right">Contato</span>
                <h4 class="tv-section-title tv-spltv-text tv-spltv-in-right">Fale com a Evoluxis e receba uma orientação inicial.</h4>
                <p>Conte rapidamente sua necessidade para entendermos se o melhor caminho envolve abertura, regularização, certificado digital, CPF, CNPJ, licenças, alvarás ou certidões.</p>
              </div>
              <div class="tv-card-box mb-40 wow itfadeUp" data-wow-delay=".2s">
                <div class="icon">
                  <i class="fa-brands fa-whatsapp"></i>
                </div>
                <div class="content">
                  <h4>WhatsApp</h4>
                  <p><a href="https://wa.me/5511978576634" target="_blank">+55 11 97857-6634</a></p>
                </div>
              </div>
              <div class="tv-card-box mb-40 wow itfadeUp" data-wow-delay=".3s">
                <div class="icon">
                  <i class="fa-solid fa-location-dot"></i>
                </div>
                <div class="content">
                  <h4>Atibaia - SP</h4>
                  <p>Alameda Prof. Lucas Nogueira Garcez, 2213 - Jardim Paulista, Atibaia - SP, 12947-000</p>
                </div>
              </div>
            </div>
          </div>
          <div class="col-xxl-6 col-xl-6 col-lg-6 wow itfadeUp" data-wow-delay=".2s">
            <div class="tv-contact-right-wrap">
              <h1 class="text-white">Solicite atendimento</h1>
              <p>Sem complicar: informe o que você precisa e a Evoluxis retorna com a orientação inicial.</p>
              <form @submit.prevent="submitContactForm">
                <div class="tv-contact-input-box mb-24">
                  <input v-model.trim="form.name" type="text" placeholder="Nome completo *" autocomplete="name" required>
                </div>
                <div class="tv-contact-input-box mb-24">
                  <input v-model.trim="form.email" type="email" placeholder="E-mail *" autocomplete="email" required>
                </div>
                <div class="tv-contact-input-box mb-24">
                  <input v-model.trim="form.service" type="text" placeholder="Serviço desejado *" required>
                </div>
                <div class="it-contact-textarea-box mb-24">
                  <textarea v-model.trim="form.message" placeholder="Mensagem *" rows="3" required></textarea>
                </div>
                <p
                  v-if="feedback.message"
                  class="contact-form-feedback"
                  :class="`is-${feedback.type}`"
                >
                  {{ feedback.message }}
                </p>
                <button type="submit" class="tv-btn-primary" :disabled="isSending">
                  <span class="btn-wrap">
                    <span class="btn-text1">{{ isSending ? 'Enviando...' : 'Enviar solicitação' }}</span>
                    <span class="btn-text2">{{ isSending ? 'Enviando...' : 'Enviar solicitação' }}</span>
                  </span>
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
