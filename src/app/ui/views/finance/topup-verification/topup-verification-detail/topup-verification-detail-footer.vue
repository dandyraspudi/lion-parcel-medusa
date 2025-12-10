<template>
  <div class="flex justify-end gap-x-6 py-1">
    <lp-button
      class="w-3/12"
      customClass="w-full py-1.5 text-red-lp-100"
      outline
      @click="$emit('open-verify', 'reject')"
      title="Reject"
    />
    <lp-button
      v-if="permissionCheck"
      class="w-3/12"
      customClass="w-full py-1.5"
      text-color="white"
      @click="$emit('open-verify', 'verify')"
      title="Verifikasi"
    />
  </div>
</template>

<script lang="ts">
import { Vue, Options } from "vue-class-component";
import { AccountController } from "@/app/ui/controllers/AccountController";
import { ROLE_ADMIN_FINANCE } from "@/app/infrastructures/misc/RolePermission";

@Options({
  emits: ["open-verify"],
  components: {}
})
export default class TopUpVerificationDetailFooter extends Vue {
  get permissionCheck(): boolean {
    const role = AccountController.accountData.role_type;
    return (
      role === ROLE_ADMIN_FINANCE.ADMIN_FINANCE ||
      role === ROLE_ADMIN_FINANCE.ADMIN_FINANCE_VERIFY
    );
  }
}
</script>
