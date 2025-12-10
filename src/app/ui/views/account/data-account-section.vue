<template>
  <div class="px-6">
    <Title class="pt-1" :label="$t('Akun')" />
    <div class="grid grid-cols-2 gap-y-6 pt-6 gap-x-3">
      <DataWrapper
        :class="
          userProfile.account_type !== `internal`
            ? `capitalize`
            : `capitalize col-span-2`
        "
        :label="$t('Tipe Akun')"
        :value="userProfile.account_type"
      />
      <DataWrapper
        v-if="userProfile.account_type !== `internal`"
        class="capitalize"
        :label="typeCode"
        :value="userProfile.account_type_detail.code"
      />
      <DataWrapper
        v-if="!isSenderDashboard"
        class="capitalize"
        :label="`${userProfile.account_type} ID`"
        :value="
          userProfile.account_type_detail.id || userProfile.account_id || '-'
        "
      />
      <DataWrapper
        v-if="!isSenderDashboard"
        class="capitalize"
        :label="
          $t('Nama', {
            prefix:
              userProfile.account_type_detail.countryCode.toLowerCase() !== 'id'
                ? `${userProfile.account_type} `
                : '',
            suffix:
              userProfile.account_type_detail.countryCode.toLowerCase() === 'id'
                ? ` ${userProfile.account_type}`
                : ''
          })
        "
        :value="
          userProfile.account_type_detail.company_name ||
            userProfile.name ||
            '-'
        "
      />
      <DataWrapper
        v-if="isShowAssigned3Lc"
        label="Ditugaskan ke 3LC"
        :value="displayAssigned3lc"
      />
      <template v-if="userProfile.account_type === 'partner'">
        <DataWrapper
          v-if="!isSenderDashboard"
          class="pr-2"
          :label="$t('Alamat')"
          :value="
            userProfile.account_type_detail.partnerLocation.partner.address
          "
        />
        <DataWrapper
          v-if="!isSenderDashboard"
          :label="`${$t('Long')} / ${$t('Lat')}`"
          :value="
            `${userProfile.account_type_detail.partnerLocation.partner.long} / ${userProfile.account_type_detail.partnerLocation.partner.lat}`
          "
        />
        <DataWrapper
          v-if="!isSenderDashboard"
          :label="$t('No. Telepon')"
          :value="
            userProfile.account_type_detail.partnerLocation.partner
              .partner_phone_number
          "
        />
        <DataWrapper
          v-if="!isSenderDashboard"
          label="Email"
          :value="
            userProfile.account_type_detail.partnerLocation.partner
              .partner_contact_email
          "
        />
        <DataWrapper
          label="Hub"
          :value="userProfile.hubDetail?.hubName || 'Tanpa hub'"
        />
        <DataWrapper
          v-if="isAccountConsole"
          label="Shuttle"
          :value="userProfile.hubDetail?.shuttleName || 'Tanpa shuttle'"
        />
      </template>
      <template v-if="userProfile.account_type_detail.hub?.hub_id">
        <DataWrapper
          v-if="!isSenderDashboard"
          class="capitalize"
          :label="$t('Kode Hub')"
          :value="userProfile.account_type_detail.hub.hub_code"
        />
        <DataWrapper
          v-if="!isSenderDashboard"
          class="capitalize"
          :label="$t('Nama Hub')"
          :value="userProfile.account_type_detail.hub.hub_name"
        />
      </template>
    </div>
  </div>
</template>

<script lang="ts">
import { Vue, Options } from "vue-class-component";
import { AccountController } from "@/app/ui/controllers/AccountController";
import Title from "@/app/ui/components/data-wrapper/title.vue";
import { IS_SENDER_ACCOUNT } from "@/app/infrastructures/misc/Utils";

@Options({
  components: { Title }
})
export default class DataAccountSection extends Vue {
  typeCode = "";
  get userProfile() {
    const user = AccountController.accountData;
    if (user.account_type_detail.type === "pos") {
      this.typeCode = "POS Code";
    } else if (user.account_type_detail.type === "sub-console") {
      this.typeCode = "Sub-Consolidator Code";
    } else if (user.account_type_detail.type === "console") {
      this.typeCode = "Consolidator Code";
    } else {
      this.typeCode = "Client Code";
    }
    return {
      ...AccountController.accountData,
      assigned3lc: user.assigned3lc?.split(",")?.join(", ")
    }
  }

  get isSenderDashboard() {
    return IS_SENDER_ACCOUNT;
  }

  get displayAssigned3lc() {
    return this.userProfile.assigned3lc === "ALL"
      ? "Semua"
      : this.userProfile.assigned3lc;
  }

  get isAccountConsole() {
    return AccountController.accountData.account_type_detail.type === "console";
  }

  get isShowAssigned3Lc() {
    return AccountController.accountData.isShowAssigned3Lc;
  }
}
</script>
