<template>
  <div class="flex w-full h-full items-center justify-center">
    <div class="flex flex-row space-x-8 px-5">
      <img
        :src="require('@/app/ui/assets/svg/spot-404.svg')"
        alt="404"
        style="width: 224px"
      />
      <div class="flex flex-col space-y-5 py-6">
        <p class="text-24px font-bold text-black-lp-300">
          Oops... Nomor STT Salah<br />atau Tidak Ditemukan
        </p>
        <p class="text-gray-lp-600">
          Halaman yang Anda cari tidak ditemukan. Silahkan kembali ke<br />halaman
          awal atau hubungin kami di
          <span class="text-red-lp-300 underline"
            >customer.care@lionparcel.com</span
          >
        </p>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { Options, Vue } from "vue-class-component";

@Options({})
export default class NotFound extends Vue {}
</script>
