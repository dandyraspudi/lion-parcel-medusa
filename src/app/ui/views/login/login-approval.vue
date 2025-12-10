<template>
  <div class="bg-gray-lp-100 w-screen h-screen">
    <div id="login-approval" 
      class="mx-auto flex flex-col items-center justify-center gap-6" 
      style="width: 532px; padding-top: 17.5vh;"
    >
      <img
        src="@/app/ui/assets/svg/logo-genesis.svg"
        style="width: 184.5px;"
        alt="logo genesis"
      />
      <img
        v-if="isPending"
        src="@/app/ui/assets/svg/login-approval/logo-approval.svg"
        style="width: 120px;"
        alt="illustration login approval"
      />
      <img
        v-else
        src="@/app/ui/assets/svg/login-approval/login-rejected.png"
        style="width: 120px;"
        alt="illustration login rejected"
      />
      <div v-if="isPending" class="flex flex-col gap-4 justify-center items-center">
        <span class="font-semibold text-2xl text-black-lp-100 text-center">Menunggu konfirmasi perangkat baru</span>
        <div class="flex flex-col items-center text-center">
          <div class="font-bold text-black-lp-100 text-base" style="margin-bottom: 7px;">
            {{ username }}
          </div>
          <div class="text-sm text-gray-lp-800">
            {{ userAgent }}
          </div>
        </div>
        <div class="flex flex-col items-center justify-center p-2 gap-2 border border-gray-lp-1400 rounded-lg text-black-lp-100">
          <div class="text-xs">Kode verifikasi:</div>
          <div class="text-2xl font-semibold">{{ pairingCode }}</div>
        </div>
        <span class="text-xs text-gray-lp-800 text-center">
          Permintaan login dari perangkat baru telah terkirim.<br />
          Cocokkan kode verifikasi untuk memberikan akses.
        </span>
        <button 
          class="bg-white border text-sm font-semibold flex items-center justify-center gap-1 rounded"
          :class="`${countdown === 0 ? 'border-red-lp-510 text-red-lp-510' : 'border-gray-lp-600 text-gray-lp-600'}`"
          style="height: 45px; width: 234px;"
          @click="manualCheck"
          :disabled="countdown !== 0"
        >
          Cek kembali <span v-if="countdown !== 0">({{ countdownValue }})</span>
        </button>
      </div>
      <div v-else-if="isRejected" class="flex flex-col justify-center items-center gap-8">
        <span class="font-semibold text-2xl text-black-lp-100 text-center">Login ditolak</span>
        <span class="text-xl text-black-lp-300 text-center">
          Perangkat Anda tidak disetujui oleh user master. Mohon hubungi manager Anda di nomor 
          <span class="font-semibold">{{ approvalPhone }}</span> untuk informasi lebih lanjut.  
        </span>
        <button 
          class="bg-white border text-sm font-semibold flex items-center justify-center gap-1 rounded w-full border-red-lp-510 text-red-lp-510"
          style="height: 45px;"
          @click="goBack"
        >
          Coba lagi
        </button>
      </div>
      <div v-else class="flex flex-col justify-center items-center gap-8">
        <span class="font-semibold text-2xl text-black-lp-100 text-center">Login ditolak</span>
        <span class="text-xl text-black-lp-300 text-center">
          Akun Anda hanya dapat login di Genesis Mobile. 
        </span>
      </div>
      <div style="margin-top: 50px;" class="text-sm text-black-lp-300 text-center">
        Butuh bantuan? Hubungi via:<br />
        WhatsApp
        <a
          href="https://wa.me/6285180763985"
          class="text-red-lp-100 underline"
          target="_blank"
          rel="noopener noreferrer"
          >0851-8076-3985</a
        >
        <br />
        Email
        <a
          href="mailto:system@thelionparcel.com"
          class="text-red-lp-100 underline"
          >system@thelionparcel.com</a
        >
      </div>
      <div class="relative w-full" style="margin-top: 90px;">
        <Footer />
      </div>
    </div>
  </div>
</template>
<script lang="ts">
import { Options, Vue } from 'vue-class-component';
import Footer from "@/app/ui/components/footer/index.vue";
import Whatsapp from "@/app/ui/components/lp-icon/svgs/whatsapp.vue";
import { AuthController } from '../../controllers/AuthController';
import { FlagsMedusa } from '@/feature-flags/flags-misc-medusa';
import { getDeviceBearer, getPairingCode, getTempUserEmail, removeTempUserEmail } from '@/app/infrastructures/misc/Cookies';
import { STATUS } from './constants';
import { sleep } from '@/app/infrastructures/misc/Utils';

@Options({
  name: "LoginApproval",
  components: {
    Footer,
    Whatsapp
  }
})
export default class LoginApproval extends Vue {
  approvalPhone = ""
  pairingCode =  ""
  username = ""
  status: string = STATUS.PENDING;
  hasDeviceBearer = getDeviceBearer();
  countdown = 25;
  timer: any = null;
  get countdownValue() {
    return `${Math.floor(this.countdown / 60).toString().padStart(2, '0')}:${
          (this.countdown % 60).toString().padStart(2, '0')}`
  }
  signal = new AbortController();
  async sendDeviceAuthCheckApproval() {
    await AuthController.sendDeviceAuthCheckApproval()
    .then((res) => {
      if (res.status === STATUS.EXPIRED) {
        this.$router.push("/");
        return;
      }
      this.status = res.status;
      if (res.status === STATUS.REJECTED) {
        this.approvalPhone = res.masterPhoneNumber;
      }
    })
    .catch((error) => {
      if (error.response && error.response.status === 403) {
        this.$router.push("/");
      }
    })
  }
  async manualCheck() {
    this.checkApproval();
    this.setCountdown();
  }
  async autoApprovalDelay() {
    await sleep(FlagsMedusa.config_device_auth_auto_approval_delay.getValue())
    this.checkApproval()
  }
  async checkApproval() {
    if (!this.hasDeviceBearer) return;
    await this.sendDeviceAuthCheckApproval();
    if(this.status === STATUS.PENDING) {
      setTimeout(() => {
        if (this.signal.signal.aborted) return;
        this.checkApproval();
      }, FlagsMedusa.config_device_auth_pooling_rate.getValue());
    }
  }
  get isPending() {
    return this.status === STATUS.PENDING || this.status === STATUS.APPROVED;
  }
  get isRejected() {
    return this.status === STATUS.REJECTED;
  }
  get userAgent() {
    return window.navigator.userAgent
  }
  goBack() {
    this.$router.replace("/");
  }
  setCountdown() {
    this.countdown = 25;
    clearInterval(this.timer);
    this.timer = setInterval(() => {
      if(this.countdown <= 0) {
        clearInterval(this.timer);
        this.countdown = 0
        return;
      }
      this.countdown = this.countdown - 1;
    }, 1000);
  }
  created() {
    this.status = this.$route.meta?.status as any || STATUS.PENDING;
    this.pairingCode = getPairingCode()
    this.username = getTempUserEmail()
    if (this.status !== STATUS.NOT_ALLOWED && !this.hasDeviceBearer) {
      this.$router.push("/");
    }
  }
  mounted() {
    if (this.status !== STATUS.NOT_ALLOWED) {
      this.autoApprovalDelay()
      this.setCountdown();
    }
  }
  unmounted() {
    this.signal.abort()
  }
}
</script>