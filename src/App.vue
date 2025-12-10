<template>
  <div
    :class="
      `${$route.meta.isMobileMode ? 'bg-gray-lp-1700' : ''} h-screen w-screen`
    "
    style="transform-origin: top left; transform: scale(var(--viewport-scale));"
  >
    <router-view />
    <iframe
      :src="`https://www.googletagmanager.com/ns.html?id=${gtmId}`"
      height="0"
      width="0"
      title="genesis-gtm"
      style="display:none;visibility:hidden"
    ></iframe>
  </div>
  <Notification :modelValue="updateExists" @update="refreshApp" />
</template>

<script lang="ts">
import { Options, Vue } from "vue-class-component";
import Notification from "@/app/ui/components/notification-update/index.vue";
import { downloadFontsJsPdf as downloadFontsChineseJsPdf } from "./app/ui/assets/fonts/jsPDF/chinese";
import { downloadFontsJsPdf as downloadFontsJapaneseJsPdf } from "./app/ui/assets/fonts/jsPDF/japanese";
import { downloadFontsJsPdf as downloadFontsKoreanJsPdf } from "./app/ui/assets/fonts/jsPDF/korean";
import { clearDataSessionStorage } from "./app/infrastructures/misc/SessionStorage";
import { clearDataLocalStorage } from "./app/infrastructures/misc/LocalStorage";

@Options({
  name: "App",
  components: {
    Notification
  }
})
export default class extends Vue {
  refreshing = false;
  registration: any = null;
  updateExists = false;
  created() {
    downloadFontsChineseJsPdf();
    downloadFontsJapaneseJsPdf();
    downloadFontsKoreanJsPdf();
    document.addEventListener("swUpdated", this.updateAvailable, {
      once: true
    });
    // Prevent multiple refreshes
    navigator.serviceWorker.addEventListener("controllerchange", () => {
      if (this.refreshing) return;
      this.refreshing = true;
      // Here the actual reload of the page occurs
      window.location.reload();
    });

    // On every tab, listen for logout
    window.addEventListener("storage", (event) => {
      if (event.key === "logout-event") {
        clearDataSessionStorage(); // or navigate to login
        clearDataLocalStorage();
        this.$router.replace({ name: "login" });
      }
    });
    this.keepScrollTop();
  }
  async updateAvailable(event: any) {
    this.registration = event.detail;
    this.updateExists = true;
    // wait for 3s then force update
    await new Promise((resolve) => setTimeout(resolve, 3000));
    // send message to SW to skip the waiting and activate the new SW
    if (this.registration?.waiting) {
      this.registration.waiting.postMessage({ type: "SKIP_WAITING" });
    } else {
      console.warn("No service worker in 'waiting' state.");
    }
  }

  // Called when the user accepts the update
  refreshApp() {
    this.updateExists = false;
    // Make sure we only send a 'skip waiting' message if the SW is waiting
    if (!this.registration || !this.registration.waiting) return;
    // send message to SW to skip the waiting and activate the new SW
    this.registration?.waiting.postMessage({ type: "SKIP_WAITING" });
  }

  get gtmId() {
    return process.env.VUE_APP_GTM_ID;
  }

  keepScrollTop() {
    const app = document.getElementById("app");
    if (!app) return;

    const keepAtTop = () => {
      if (app.scrollTop !== 0) app.scrollTop = 0;
    };

    app.addEventListener("scroll", keepAtTop, { passive: true });
  }
}
</script>
<style>
.p-overlaypanel {
  transform: scale(var(--viewport-scale))
    translateY(calc((var(--viewport-scale) - 1) * 100px));
}
.p-overlaypanel[style*="background-color"] {
  transform: scale(var(--viewport-scale))
    translateY(calc((var(--viewport-scale) - 1) * 100px))
    translateX(calc((var(--viewport-scale) - 1) * 170px));
}
.p-overlaypanel-flipped,
.p-datepicker {
  transform: scale(var(--viewport-scale)) translateY(0px);
}
.p-overlaypanel-flipped[style*="background-color"] {
  transform: scale(var(--viewport-scale)) translateY(0px)
    translateX(calc((var(--viewport-scale) - 1) * 170px));
}

.p-overlaypanel:before,
.p-overlaypanel:after {
  border-width: 10px !important;
  transform: translateX(15px);
}
.p-datepicker {
  transform-origin: left bottom !important;
}
.p-datepicker[style*="transform-origin: center top"] {
  transform-origin: left top !important;
}

.p-component-overlay {
  width: calc(100vw / var(--viewport-scale)) !important;
  height: calc(100vh / var(--viewport-scale)) !important;
  transform-origin: top left;
  transform: scale(var(--viewport-scale)) !important;
}
</style>
