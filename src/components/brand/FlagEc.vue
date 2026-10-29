<script setup lang="ts">
/**
 * Bandera del Ecuador en círculo (amarillo 1/2, azul 1/4, rojo 1/4). Reemplaza
 * al ícono de certificado, que Victor leía como sello de producto.
 */
</script>

<template>
  <svg class="flag" viewBox="0 0 20 20" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
    <clipPath id="flag-ec-circle"><circle cx="10" cy="10" r="10" /></clipPath>
    <g clip-path="url(#flag-ec-circle)">
      <rect width="20" height="10" fill="#ffdd00" />
      <rect y="10" width="20" height="5" fill="#034ea2" />
      <rect y="15" width="20" height="5" fill="#ed1c24" />
    </g>
    <circle cx="10" cy="10" r="9.5" fill="none" stroke="rgba(255,255,255,0.55)" />
  </svg>
</template>

<style scoped lang="scss">
.flag {
  display: block;
  width: 1.15em;
  height: 1.15em;
  flex: 0 0 auto;
}
</style>
