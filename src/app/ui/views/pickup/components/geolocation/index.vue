<template>
 <div class="w-full">
    <div class="flex bg-blue-lp-100 rounded-md px-3 py-4">
        <div class="flex items-center px-2">
            <Icons name="maps-v2" class=" text-white w-5 h-auto" />
        </div>
        <div class="flex items-center text-white text-14px">
            <div>Anda bingung cari titik lokasi koordinat?</div>
            <div class=" font-bold underline cursor-pointer pl-1" @click="showModal">Cek disini.</div>
        </div>
    </div>
    <Modal 
        title="Cara cari titik lokasi koordinat"
        v-show="isModal" 
        :onClose="showModal" 
    />
 </div>
</template>

<script lang="ts">
import { Vue, Options } from "vue-class-component";
import Modal from "./modal.vue"

@Options({
    components: {
        Modal
    }
})

export default class Geolocation extends Vue {
  isModal = false
  showModal() {
    this.isModal = !this.isModal;
  }
}
</script>
