<template>
  <div class="px-6 overflow-hidden">
    <Title class="pt-1" label="Profil User" />
    <div class="grid grid-cols-2 gap-y-6 pt-6 gap-x-3">
      <DataWrapper
        v-if="!isSenderDashboard"
        label="User ID"
        :value="userProfile.account_id"
      />
      <DataWrapper
        v-if="!isSenderDashboard"
        label="Username"
        :value="userProfile.username"
      />
      <DataWrapper :label="$t('Nama')" :value="userProfile.name" />
      <DataWrapper
        v-if="isAccountTypeInternal"
        class="capitalize"
        label="Divisi"
        :value="userProfile.account_type_detail.divisionName"
      />
      <DataWrapper
        v-if="!isSenderDashboard"
        class="capitalize"
        label="Role"
        :value="userProfile.role_type"
      />
      <DataWrapper
        :label="$t('No. Telepon')"
        :value="userProfile.phone_number"
      />
      <DataWrapper label="Email">
        <div class="my-1 flex item-start gap-x-4 flex-wrap">
          <p class="break-all">{{ userProfile.email }}</p>
          <lp-button
            v-if="!isSenderDashboard"
            @click="$emit('change-email')"
            compact
            text-color="red-lp-100"
            flat
            :title="$t('Ubah')"
          />
        </div>
      </DataWrapper>
    </div>
  </div>
</template>

<script lang="ts">
import { Vue, Options } from "vue-class-component";
import { AccountController } from "@/app/ui/controllers/AccountController";
import Title from "@/app/ui/components/data-wrapper/title.vue";
import { IS_SENDER_ACCOUNT } from "@/app/infrastructures/misc/Utils";

@Options({
  emits: ["change-email"],
  components: { Title }
})
export default class UserProfileSection extends Vue {
  get userProfile() {
    return AccountController.accountData;
  }

  get isSenderDashboard() {
    return IS_SENDER_ACCOUNT;
  }

  get isAccountTypeInternal() {
    const user = AccountController.accountData;
    return user.account_type === "internal";
  }
}
</script>
