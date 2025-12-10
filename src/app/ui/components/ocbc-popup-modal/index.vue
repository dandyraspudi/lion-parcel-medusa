<template>
  <div
    ref="modal"
    tabindex="0"
    @keyup.esc="closeDialog"
    v-if="modelValue"
    @click.self="closeDialog"
    class="justify-center items-center flex bg-overlay fixed inset-0 z-50 overflow-hidden"
  >
    <div
      style="height: 37rem"
      class="relative bg-white text-gray-lp-300 max-w-full flex-col flex rounded-lg"
    >
      <div class="flex flex-no-wrap h-full">
        <div
          style="width: 350px;"
          class="relative rounded-l-lg bg-red-lp-100 h-full m-auto flex flex-col justify-center"
        >
          <img
            class="mx-auto"
            src="@/app/ui/assets/ocbc-illustration/lionparcel-ocbc-illustration.svg"
            alt="ocbcxlionparcel"
          />
        </div>
        <div style="width: 590px" class="relative">
          <img
            src="@/app/ui/assets/svg/x-red.svg"
            class="w-6 cursor-pointer absolute"
            style="top: 1.5rem; right: 1.5rem;"
            @click="forceCloseDialog"
            alt="x"
          />
          <div class="inline-flex justify-between w-full">
            <div class="text-20px font-semibold px-6 pt-10 py-6">
              Dapatkan limit pinjaman<br />sampai dengan Rp 200.000.000
            </div>
          </div>
          <div class="px-6">
            <div class="text-12px xxl:text-14px">
              Lion Parcel bekerja sama dengan Bank OCBC NISP memberikan solusi
              pembiayaan modal kerja Anda, tenor 1 minggu sampai dengan 3 bulan
              dengan bunga 0% dan biaya provisi mulai dari 1%.
            </div>
            <div class="text-12px mt-3">
              <div class="font-semibold">
                Bagaimana simulasinya?
              </div>
              <div class="font-normal mt-2">
                <ul class="list-disc pl-6">
                  <li>
                    POS A meminjam Rp 5.000.000 untuk tenor 2 minggu. Saat
                    pencairan, POS A akan menerima uang dalam bentuk saldo POS
                    sebesar Rp 4.950.000 dari Bank OCBC NISP.
                  </li>
                </ul>
              </div>
            </div>
            <div class="text-12px mt-3">
              <div class="font-semibold">
                Berapa nominal pencairan?
              </div>
              <div class="font-normal mt-2">
                <ul class="list-disc pl-6">
                  <li>
                    Limit – Biaya Provisi<br />Rp 5.000.000 – (1% * Rp
                    5.000.000)<br />Rp 4.950.000
                  </li>
                </ul>
              </div>
            </div>
            <div class="text-12px mt-3">
              <div class="font-semibold">
                Berapa nominal pembayaran?
              </div>
              <div class="font-normal mt-2">
                <ul class="list-disc pl-6">
                  <li>
                    Saat jatuh tempo, POS A wajib melakukan pembayaran kepada
                    Bank OCBC NISP sebesar Rp 5.000.000.
                  </li>
                </ul>
              </div>
            </div>
            <div class="text-12px mt-3">
              <div class="font-semibold">
                Ketentuan
              </div>
              <div class="font-normal mt-2">
                <ul class="list-disc pl-6">
                  <li>
                    Proses hanya 2-3 hari kerja.
                  </li>
                  <li>
                    Berlaku untuk seluruh wilayah mitra POS Lion Parcel.
                  </li>
                </ul>
              </div>
            </div>
            <div class="flex">
              <lp-button
                class="mt-8 w-auto"
                title="Daftar Sekarang"
                text-color="white"
                color="red-lp-100"
                custom-class="px-12"
                rounded
                @click="registerNow"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { Options, Vue } from "vue-class-component";

@Options({
  emits: ["update:modelValue"],
  props: {
    modelValue: {
      type: Boolean
    }
  },
  components: {}
})
export default class OcbcPopupModal extends Vue {
  props: any = this.$props;
  closeDialog() {
    this.$emit("update:modelValue", false);
  }
  forceCloseDialog() {
    this.$emit("update:modelValue", false);
  }
  registerNow() {
    window.open("https://bit.ly/kta-lionparcel", "_blank", "", true);
  }
}
</script>
