<template>
  <ModalV2 width="w-6/12" :showFooter="false">
    <template #content>
      <div class="text-16px ml-5">
        <ol style="list-style-type: decimal">
          <li class="pb-3">
            Buka
            <a
              class="underline text-blue-lp-300"
              href="https://www.google.com/maps"
              target="_blank"
              >google maps</a
            >
            di laptop/komputer Anda.
          </li>
          <li class="pb-3">Cari & pilih lokasi alamat Pick Up.</li>
          <li class="pb-3">
            Klik kanan pada lokasi & klik kiri pada titik koordinat. <br />
            <span class="text-gray-lp-600"
              >(Contoh : -6. 18959, 106.76477)</span
            >
          </li>
        </ol>
      </div>
      <div class="w-full">
        <img
            class="w-full h-auto"
            :src="require('@/app/ui/assets/images/maps-coordinate.webp')"
            alt="maps-coordinate"
        />
      </div>
      <ol start="4" style="list-style-type: decimal">
          <li class="py-3">Masukkan titik kordinat ke form yang telah disediakan.</li>
        </ol>
    </template>
  </ModalV2>
</template>

<script lang="ts">
import { Vue } from "vue-class-component";

export default class Geolocation extends Vue {}
</script>
