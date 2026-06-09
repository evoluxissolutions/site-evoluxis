<template>
  <div class="tv-counter-area pb-130">
    <div class="container">
      <div class="row justify-content-center align-items-center">
        <div class="col-lg-3 col-xl-3 col-md-6 wow itfadeUp" data-wow-duration=".9s" data-wow-delay=".3s">
          <div class="single-couter-wrap mt-60 d-flex align-items-center justify-content-center">
            <div class="inner">
              <h5><ScrollCounter :start="0" :end="1"/></h5>
              <h6>Atendimento em um só lugar</h6>
            </div>
          </div>
        </div>
        <div class="col-lg-3 col-xl-3 col-md-6 wow itfadeUp" data-wow-duration=".9s" data-wow-delay=".5s">
          <div class="single-couter-wrap d-flex align-items-center justify-content-center">
            <div class="inner">
              <h5><ScrollCounter :start="0" :end="5"/></h5>
              <h6>Etapas acompanhadas</h6>
            </div>
          </div>
        </div>
        <div class="col-lg-3 col-xl-3 col-md-6 wow itfadeUp" data-wow-duration=".9s" data-wow-delay=".7s">
          <div class="single-couter-wrap mt-60 d-flex align-items-center justify-content-center">
            <div class="inner">
              <h5><ScrollCounter :start="0" :end="4"/></h5>
              <h6>Frentes principais</h6>
            </div>
          </div>
        </div>
        <div class="col-lg-3 col-xl-3 col-md-6 wow itfadeUp" data-wow-duration=".9s" data-wow-delay=".9s">
          <div class="single-couter-wrap d-flex align-items-center justify-content-center">
            <div class="inner">
              <h5><ScrollCounter :start="0" :end="100" suffix="%"/></h5>
              <h6>Foco em clareza</h6>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
