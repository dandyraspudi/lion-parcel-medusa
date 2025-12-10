<template>
  <div class="space-y-6">
    <Dialog title="Shortcode" v-model="dialogDictionary">
      <MessagingServiceConfigurationDictionary />
    </Dialog>
    <Title label="Detail Pesan" />
    {{ watchMessageType }}
    <div
      v-if="isMessageTypeWhatsappPremium"
      class="grid grid-cols-2 gap-x-6 px-2"
    >
      <DataWrapper label="Template Pesan" asterisk>
        <select-search
          :options="templateWhatsappPremiumOptions"
          placeholder="Pilih template"
          v-model="templateWhatsappPremiumSelected"
          @focus="fetchTemplateWhatsappPremium"
          @filter="filterTemplateWhatsappPremium"
          :is-loading="loadTemplateWhatsappPremium"
          key-name="templateName"
          key-value="templateId"
          @change="onSelectTemplateWhatsappPremium"
        />
      </DataWrapper>
    </div>
    <div class="grid grid-cols-1 gap-x-6 px-2">
      <DataWrapper label="Isi Pesan" :asterisk="!isMessageTypeWhatsappPremium">
        <div
          v-if="form.messageType.includes('sms')"
          class="text-12px text-gray-lp-500 py-2"
        >
          Maksimalkan isi pesan SMS dengan 160 karakter
        </div>
        <div class="relative mt-1.5">
          <content-edit-able
            tag="div"
            class="outline-none overflow-y-auto focus:shadow border border-gray-lp-400 rounded pt-2 pb-16 px-4"
            :class="
              `${
                isMessageTypeWhatsappPremium
                  ? 'text-gray-lp-600'
                  : 'text-black-lp-300'
              }`
            "
            :contenteditable="!isMessageTypeWhatsappPremium"
            :model-value="form.messageDetail"
            @update:model-value="onInputMessage"
            @keydown="validateInput"
          >
          </content-edit-able>
          <template v-if="!isMessageTypeWhatsappPremium">
            <div class="absolute left-0 bottom-0 px-4 py-2">
              <div class="flex justify-between">
                <div
                  v-if="isTemplateAvailable"
                  class="flex gap-x-4 items-center"
                >
                  <div class="text-gray-lp-600">
                    Template Pesan :
                  </div>
                  <lp-button
                    @click="fillWithTemplate"
                    compact
                    custom-class="py-1 px-3"
                    text-color="red-lp-400"
                    outline
                    :title="titleAvailableTemplate"
                  />
                  <lp-button
                    @click="showDictionary"
                    compact
                    custom-class="py-1 px-3"
                    icon="book"
                  />
                </div>
              </div>
            </div>
            <div
              class="pointer-events-none absolute inset-y-0 right-0 flex items-end px-2 py-2 text-gray-700"
            >
              <p class="text-12px text-gray-lp-500">
                {{ form.messageDetail.length }}/{{ this.maxLengthMessage }}
              </p>
            </div>
          </template>
        </div>
      </DataWrapper>
    </div>
  </div>
</template>

<script lang="ts">
import { Options, Vue } from "vue-class-component";
import Title from "@/app/ui/components/data-wrapper/title.vue";
import { MessagingServiceConfigurationController } from "@/app/ui/controllers/MessagingServiceConfigurationController";
import MessagingServiceConfigurationDictionary from "@/app/ui/views/messaging-service-configuration/messaging-service-configuration-form/messaging-service-configuration-dictionary.vue";
import ContentEditAble from "vue-contenteditable";
import debounce from "lodash/debounce";
import {
  MessageDictionary,
  TagValue,
  TemplateWhatsappPremium
} from "@/domain/entities/MessagingServiceConfiguration";
import { MainAppController } from "@/app/ui/controllers/MainAppController";

@Options({
  components: {
    MessagingServiceConfigurationDictionary,
    Title,
    ContentEditAble
  }
})
export default class MessagingServiceConfigurationFormMessageDetailSection extends Vue {
  get form() {
    return MessagingServiceConfigurationController.messageServiceForm;
  }
  get watchMessageType() {
    if (this.form.messageType === "wa_premium") {
      this.form.messageDetail = "";
      this.templateWhatsappPremiumSelected = "";
    }
    return "";
  }
  get isMessageTypeWhatsappPremium() {
    return this.form.messageType === "wa_premium";
  }

  dictionary: MessageDictionary = new MessageDictionary();
  get titleAvailableTemplate() {
    const packageType =
      this.form.packageType === "non_cod"
        ? "Non-COD"
        : this.form.packageType.toUpperCase();
    return `${this.form.eventStatus} (${packageType})`;
  }
  get isTemplateAvailable() {
    return this.form.eventStatus && this.form.packageType;
  }
  async fillWithTemplate() {
    MainAppController.showLoading();
    this.dictionary = await MessagingServiceConfigurationController.fetchMessageDictionary();
    MainAppController.closeLoading();
    const content = this.dictionary?.tagFormat.find((format: TagValue) => {
      return (
        format.keyStatus === this.form.eventStatus &&
        format.keyType === this.form.packageType
      );
    })?.content;
    if (content) {
      this.form.messageDetail = content;
    }
  }

  dialogDictionary = false;
  showDictionary() {
    this.dialogDictionary = true;
  }

  get maxLengthMessage() {
    if (this.form.messageType.includes("sms")) {
      return 500;
    }
    return 3000;
  }
  onInputMessage(val: string) {
    if (val.length > this.maxLengthMessage) {
      return;
    }
    this.form.messageDetail = val;
  }
  validateInput(event: any) {
    if (event.target.innerText.length >= this.maxLengthMessage) {
      event.preventDefault();
    }
  }

  loadTemplateWhatsappPremium = false;
  templateWhatsappPremiumOptions: TemplateWhatsappPremium[] = [];
  templateWhatsappPremiumSelected: any = "";
  async fetchTemplateWhatsappPremium(search: string) {
    this.loadTemplateWhatsappPremium = true;
    this.templateWhatsappPremiumOptions = await MessagingServiceConfigurationController.fetchTemplateWhatsappPremium(
      {
        templateName: search
      }
    );
    this.loadTemplateWhatsappPremium = false;
  }
  filterTemplateWhatsappPremium = debounce(async (search: string) => {
    await this.fetchTemplateWhatsappPremium(search);
  }, 250);
  onSelectTemplateWhatsappPremium(value: TemplateWhatsappPremium) {
    this.form.messageDetail = value.templateContent;
    this.form.templateName = value.templateName;
  }
}
</script>
