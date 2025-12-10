<template>
  <section>
    <Title class="mb-4" label="Perjanjian kerjasama" :fontSize="20" />
    <div class="flex flex-row gap-4">
      <div class="flex flex-col gap-4 flex-1">
        <DataWrapper label="Dimulai dari" asterisk :fontSize="14">
          <DatePicker
            placeholder="Pilih tanggal dimulai"
            class="mt-2"
            v-model="formModel.startDate"
          />
          <div
            v-if="invalidDate"
            class="text-red-lp-100 text-12px xxl:text-14px"
          >
            Tanggal mulai tidak boleh lebih dari tanggal akhir
          </div>
        </DataWrapper>
        <DataWrapper label="Sampai" asterisk :fontSize="14">
          <DatePicker
            placeholder="Pilih tanggal sampai"
            class="mt-2"
            v-model="formModel.endDate"
          />
        </DataWrapper>
      </div>
      <DataWrapper
        label="Dokumen FRP (Form Registrasi Pelanggan)"
        asterisk
        :fontSize="14"
        class="flex-1"
      >
        <UploadFile
          titleChange="Ubah file"
          type=""
          v-model:modelValue="formModel.attachment"
          caption=".pdf up to 16 MB"
          allowed=".pdf"
          customClass="py-5"
          :maxSize="16"
          :isDraggable="false"
          :url="formModel.attachmentUrl"
          :name="formModel.fileNameAttachment"
          :longName="40"
          @change="
            () => {
              formModel.fileNameAttachment = '';
              formModel.attachmentUrl = '';
            }
          "
          @error="
            (error: boolean) => {
              formErrorModel.documentFrp = error
            }
          "
          @update-filename="() => {
            formModel.fileNameAttachment = '';
            formModel.attachmentUrl = '';
          }"
          isClearable
        />
      </DataWrapper>
      <DataWrapper
        label="Dokumen PKS (Perjanjian Kerjasama)"
        :fontSize="14"
        class="flex-1"
      >
        <UploadFile
          :id="routeTypeName === 'edit-client-parent' ? 'upload_pks_edit_client_parent' : 'upload_pks_create_client_parent'"
          titleChange="Ubah file"
          type=""
          v-model:modelValue="formModel.pksAttachment"
          caption=".pdf up to 16 MB"
          allowed=".pdf"
          customClass="py-5"
          :maxSize="16"
          :isDraggable="false"
          :url="formModel.pksAttachmentUrl"
          :name="formModel.pksAttachmentName"
          :longName="40"
          @cancel="
            () => {
              formModel.isUpdatePksAttachment = false;
            }
          "
          @change="
            () => {
              formModel.pksAttachmentUrl = '';
              formModel.pksAttachmentName = '';
              formModel.isUpdatePksAttachment = true;
            }
          "
          @error="
            (error: boolean) => {
              formErrorModel.documentPks = error
            }
          "
          @update-filename="() => {
            formModel.pksAttachmentUrl = '';
            formModel.pksAttachmentName = '';
            formModel.isUpdatePksAttachment = true;
          }"
          isClearable
        />
      </DataWrapper>
    </div>
  </section>
</template>
<script lang="ts">
import UploadFile from "@/app/ui/components/upload-file/index.vue";
import { Options, prop, Vue } from "vue-class-component";

export type AgreementSectionProp = {
  startDate: Date | string;
  endDate: Date | string;
  attachment: string;
  fileNameAttachment: string;
  attachmentUrl: string;
  pksAttachment: string;
  pksAttachmentUrl: string;
  pksAttachmentName: string;
  isUpdatePksAttachment: boolean;
};

export type AgreementSectionErrorProp = {
  invalidDate: boolean;
  documentFrp: boolean;
  documentPks: boolean;
};

class Props {
  modelValue = prop<AgreementSectionProp>({
    default: {
      attachment: "",
      attachmentUrl: "",
      endDate: "",
      fileNameAttachment: "",
      startDate: "",
      pksAttachment: "",
      pksAttachmentUrl: "",
      pksAttachmentName: "",
      isUpdatePksAttachment: false
    },
    required: true,
    type: Object
  });
  error = prop<AgreementSectionErrorProp>({
    default: {
      invalidDate: false
    },
    type: Object
  });
}

@Options({
  components: {
    UploadFile
  }
})
export default class AgreementSection extends Vue.with(Props) {
  get formModel() {
    return this.modelValue;
  }

  set formModel(val) {
    this.$emit("update:modelValue", val);
  }

  get formErrorModel() {
    return this.error;
  }

  set formErrorModel(val) {
    this.$emit("update:error", val);
  }

  get invalidDate() {
    const dateStart = new Date(this.modelValue.startDate);
    const dateEnd = new Date(this.modelValue.endDate);
    const isValid = Boolean(dateStart.getTime() > dateEnd.getTime());
    this.formErrorModel.invalidDate = isValid;
    return isValid;
  }

  get routeTypeName() {
    return this.$route.meta.form;
  }
}
</script>
