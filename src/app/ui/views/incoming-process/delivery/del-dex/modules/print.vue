<template>
  <!-- Generate Logo -->
  <img
    id="logo"
    :src="require(`@/app/ui/assets/images/logo-${roleAccount}.png`)"
    class="hidden"
    alt="logo"
  />
</template>
<script lang="ts">
import { AccountController } from "@/app/ui/controllers/AccountController";
import { Vue } from "vue-class-component";
import generateManifest, { dummy } from "./manifest-pdf";

export default class Print extends Vue {
  // get profile account
  get dataProfile() {
    return AccountController.accountData;
  }

  // format Date
  formatDate(date: Date) {
    return this.$moment(date).format("DD MMMM YYYY, HH:mm");
  }

  async printManifest() {
    // logo
    const element: any = document;
    const logo = element.getElementById("logo").src;

    // handle data
    let tempNo = 0;
    const data = dummy.bags.map((item: any) => {
      if (item.no === tempNo) {
        item = { ...item, no: "" };
      } else {
        tempNo = item.no;
      }
      return {
        ...item,
        grossWeight: `${item.grossWeight} Kg`,
        volumeWeight: `${item.volumeWeight} Kg`
      };
    });
    await generateManifest(data, logo);
  }

  // role account user
  get roleAccount() {
    return (
      (this.dataProfile.account_type === "partner"
        ? this.dataProfile.account_type_detail.type
        : this.dataProfile.account_type) || "internal"
    );
  }
}
</script>
