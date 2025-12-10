<template>
  <div class="space-y-6 ml-4">
    <Title label="Informasi Kontak" />
    <div class="flex gap-y-6 flex-row flex-wrap">
      <div class="w-6/12 space-y-6">
        <DataWrapper
          class="w-full"
          label="Nama"
          :value="detailData.partnerContactName"
        />
        <template
          v-for="(phone, index) in detailData.partnerContactPhoneNumber"
          :key="index"
        >
          <DataWrapper class="w-full" label="No. Telepon" :value="phone.no" />
        </template>
      </div>
      <div class="w-6/12 space-y-6">
        <DataWrapper
          class="w-full"
          label="Jabatan"
          :value="detailData.partnerContactJobTitle"
        />
        <DataWrapper
          class="w-full"
          label="Email"
          :value="detailData.partnerContactEmail"
        />
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { Vue, Options, prop } from "vue-class-component";
import Title from "@/app/ui/components/data-wrapper/title.vue";

class Props {
  detailData = prop<any>({
    type: Object,
    required: true
  });
}

@Options({
  components: {
    Title
  },
  props: {
    detailData: {
      type: Object,
      required: true
    }
  }
})
export default class DetailContactInformation extends Vue.with(Props) {
  get contacts() {
    return this.detailData.partnerContactPhoneNumber
      .map((key: any) => key.no)
      .toString();
  }
}
</script>
