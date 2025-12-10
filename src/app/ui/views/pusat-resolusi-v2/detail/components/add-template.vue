<template>
  <ModalV2
    v-if="modelValue"
    :onClose="onClose"
    width="w-800px"
    isCustomTitle
    titlePadding="px-6 py-2"
    contentPadding="px-6 py-2"
  >
    <template #custom-title>
      <span class="text-black-lp-300 text-base font-semibold">
        Tambah template pesan
      </span>
    </template>

    <template #content>
      <div class="flex flex-col gap-y-4">
        <DataWrapper label="Pesan baru" fontSize="14" class="col-span-2 w-full">
          <LpInput
            type="textarea"
            showMaxLength
            textAreaRows="1"
            v-model="newTemplate"
            :error="isFocusNewTemplate"
            :isErrorIconCaption="false"
            placeholder="Masukkan & tambahkan pesan terbaru disini"
            :maxLength="maxLengthNewTemplate"
            :disabled="disabledNewTemplate"
            :disableBackground="disabledNewTemplate"
            preventEnterTextArea
            @enter="onAdd"
            @focus="onFocusNewTemplate"
            @blur="isFocusNewTemplate = false"
          >
            <template #counter>
              <div class="flex items-center gap-x-2.5">
                <p
                  :class="
                    `text-12px text-gray-lp-500 ${
                      disabledNewTemplate ? 'bg-gray-lp-1500' : ''
                    }`
                  "
                >
                  {{ newTemplate.length }}/{{ maxLengthNewTemplate }}
                </p>

                <Icons name="chat" class="w-4 text-gray-lp-600" />
              </div>
            </template>
          </LpInput>
        </DataWrapper>

        <DataWrapper>
          <template #label>
            <span class="text-black-lp-300 text-sm font-semibold">
              Daftar template pesan
              <span class="text-gray-lp-600 font-normal">
                ({{ templateList.length }}/8)
              </span>
            </span>
          </template>

          <div
            class="flex flex-col gap-y-2 my-2 overflow-y-auto"
            style="max-height: 261px;"
          >
            <Draggable
              v-model="templateList"
              tag="transition-group"
              item-key="position"
              @change="onDrag"
            >
              <template #item="{element, index}">
                <CardAddTemplate
                  :data="element"
                  :index="index"
                  @delete="onDelete"
                />
              </template>
            </Draggable>
          </div>
        </DataWrapper>
      </div>
    </template>

    <template #footer>
      <div class="flex items-center justify-end gap-x-2.5">
        <LpButton
          id="button_close_modal_add_pesan_cepat"
          title="Batal"
          outline
          text-color="red-lp-100"
          @click="onClose"
          customClass="px-10"
        />
        <LpButton
          id="button_submit_modal_add_pesan_cepat"
          title="Simpan"
          text-color="white"
          :disabled="disabledSave"
          @click="onSave"
          customClass="px-10"
        />
      </div>
    </template>
  </ModalV2>
</template>

<script lang="ts">
import { removeNewLineWhitespace } from "@/app/infrastructures/misc/Utils";
import { MainAppController } from "@/app/ui/controllers/MainAppController";
import { PusatResolusiV2Controller } from "@/app/ui/controllers/PusatResolusiV2Controller";
import { Options, prop, Vue } from "vue-class-component";
import Draggable from "vuedraggable";
import { AddTemplatePusatResolusiRequest } from "@/data/payload/api/PusatResolusiV2ApiRequest";
import { TemplateChat } from "@/domain/entities/PusatResolusiV2";
import CardAddTemplate from "./card-add-template.vue";

class Props {
  modelValue = prop<boolean>({
    default: false,
    type: Boolean,
    required: true
  });
  data = prop<TemplateChat[]>({
    default: [],
    type: Array,
    required: true
  });
}

@Options({
  components: {
    Draggable,
    CardAddTemplate
  },
  emits: ["update:modelValue"]
})
export default class AddTemplate extends Vue.with(Props) {
  mounted() {
    this.newTemplate = "";
    this.isFocusNewTemplate = false;

    this.templateList = JSON.parse(JSON.stringify(this.data));
    this.originalTemplateList = JSON.stringify(this.templateList);
  }

  // state
  newTemplate = "";
  isFocusNewTemplate = false;
  maxLengthNewTemplate = 1000;
  originalTemplateList = "";
  templateList: TemplateChat[] = [];

  // new template
  onFocusNewTemplate() {
    this.isFocusNewTemplate = true;
  }
  replaceNewLine(value: string) {
    const removedNewLineAddress = removeNewLineWhitespace(value, " ");
    this.newTemplate = removedNewLineAddress;
    return removedNewLineAddress;
  }
  get disabledNewTemplate() {
    return this.templateList.length >= 8;
  }
  onAdd() {
    if (!this.newTemplate.trim()) return;

    this.templateList.unshift(
      new TemplateChat({
        templateMessage: this.newTemplate,
        position: this.templateList.length + 1
      })
    );
    this.newTemplate = "";

    this.openSnackbar(
      "Template pesan berhasil ditambahkan. Klik <br /> “Simpan” untuk menutup."
    );
  }

  // template list
  onDrag() {
    this.openSnackbar(
      "Urutan template pesan berhasil diubah. Klik <br /> “Simpan” untuk menutup."
    );
  }
  onDelete(data: TemplateChat) {
    this.templateList = this.templateList.filter(
      (item: TemplateChat) => item.position !== data.position
    );

    this.openSnackbar(
      "Template pesan berhasil dihapus. Klik <br /> “Simpan” untuk menutup."
    );
    MainAppController.closeMessageModal();
  }

  // footer
  onClose() {
    MainAppController.setSnackbarRerender();
    this.$emit("update:modelValue", false);
  }
  get disabledSave(): boolean {
    return (
      this.originalTemplateList === JSON.stringify(this.templateList) &&
      !this.newTemplate
    );
  }
  onSave() {
    setTimeout(async () => {
      try {
        if (this.newTemplate.trim()) {
          this.onAdd();
        }

        await PusatResolusiV2Controller.addTemplate(
          new AddTemplatePusatResolusiRequest({
            data: this.templateList.map(
              (e: TemplateChat, index: number) =>
                new TemplateChat({
                  templateMessage: e.templateMessage,
                  position: index + 1
                })
            )
          })
        );

        this.openSnackbar("Perubahan template pesan berhasil disimpan.");

        this.onClose();
        this.$emit("success", false);
      } catch (error) {
        MainAppController.setSnackbarRerender();
        await this.$nextTick();
        MainAppController.setSnackbarMessage(
          "Perubahan template pesan gagal disimpan."
        );
        MainAppController.setSnackbarTimeout(3000);
        MainAppController.setSnackbarPositivity(false);
        MainAppController.setSnackbar(true);
      }
    }, 55);
  }

  // utils
  async openSnackbar(message: string) {
    MainAppController.setSnackbarRerender();
    await this.$nextTick();
    MainAppController.setSnackbarMessage(message);
    MainAppController.setSnackbarTimeout(3000);
    MainAppController.setSnackbar(true);
  }
}
</script>
