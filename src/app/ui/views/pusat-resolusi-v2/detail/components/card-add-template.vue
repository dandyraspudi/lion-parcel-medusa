<template>
  <div class="relative w-full h-full flex items-center">
    <div
      class="flex items-center w-full h-full border bg-white rounded-md"
      :class="{
        'border-red-lp-100': isSelected,
        'border-gray-lp-900': !isSelected
      }"
    >
      <div
        class="p-px pr-0 absolute left-0 transform top-1/2 -translate-y-1/2 h-full"
      >
        <div
          class="bg-gray-lp-1000 flex items-center justify-center w-12 h-full rounded-l-md cursor-pointer"
        >
          <Icons name="drag-indicator" class="w-4 text-gray-lp-600" />
        </div>
      </div>

      <textarea
        :value="data.templateMessage"
        ref="templateEdit"
        :maxlength="maxLengthNewTemplate"
        placeholder="Masukkan"
        class="w-full resize-none overflow-hidden pl-16 pr-8 py-3 outline-none leading-tight h-auto caret-red-lp-100 rounded-md"
        :class="{
          'cursor-default': !isSelected
        }"
        @input="onInputEdit"
        @keydown.enter="handleEnter"
        @blur="onSubmitEdit"
        :readonly="!isSelected"
      />

      <div class="flex items gap-x-2.5 rounded-r-md pr-4">
        <div
          @mouseenter="toggleTooltipDelete($event)"
          @mouseleave="toggleTooltipDelete($event)"
        >
          <Icons
            :id="`button_delete_pesan_cepat_${index}`"
            name="white-trash"
            class="w-4 text-gray-lp-600 hover:text-red-lp-100 cursor-pointer"
            @click="() => onConfirmDelete(data)"
          />
          <OverlayPanel :ref="`tooltipDelete`" appendTo="body">
            <div class="text-sm text-black-lp-300 font-medium font-montserrat">
              Hapus pesan
            </div>
          </OverlayPanel>
        </div>

        <div
          @mouseenter="toggleTooltipEdit($event)"
          @mouseleave="toggleTooltipEdit($event)"
          @click.prevent="onEdit"
        >
          <Icons
            :id="`button_delete_pesan_cepat_${index}`"
            name="pencil-edit-no-square"
            class="w-4 hover:text-red-lp-100 cursor-pointer"
            :class="{
              'text-red-lp-100': isSelected,
              'text-gray-lp-600': !isSelected
            }"
          />
          <OverlayPanel :ref="`tooltipEdit`" appendTo="body">
            <div class="text-sm text-black-lp-300 font-medium font-montserrat">
              Edit pesan
            </div>
          </OverlayPanel>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { MainAppController } from "@/app/ui/controllers/MainAppController";
import { ModalMessageEntities } from "@/domain/entities/MainApp";
import { prop, Vue } from "vue-class-component";
import { TemplateChat } from "@/domain/entities/PusatResolusiV2";
import { removeNewLineWhitespace } from "@/app/infrastructures/misc/Utils";

class Props {
  data = prop<TemplateChat>({
    default: new TemplateChat(),
    type: Object,
    required: true
  });
  index = prop<number>({
    default: 0,
    type: Number,
    required: true
  });
  maxLengthNewTemplate = prop<number>({
    default: 1000,
    type: Number,
    required: true
  });
}

export default class CardAddTemplate extends Vue.with(Props) {
  async mounted() {
    this.selectedTemplate = new TemplateChat();
    this.autoResize();
  }

  // state
  selectedTemplate = new TemplateChat();

  // template list
  autoResize() {
    const el = this.$refs?.templateEdit as HTMLTextAreaElement;

    if (!el) return;

    el.style.height = "auto";
    el.style.height = el.scrollHeight + "px";
  }
  toggleTooltipDelete(event: any) {
    const refs: any = this.$refs;
    refs?.tooltipDelete?.toggle(event);
  }

  toggleTooltipEdit(event: any) {
    const refs: any = this.$refs;
    refs?.tooltipEdit?.toggle(event);
  }
  get isSelected() {
    return this.selectedTemplate.position === this.data.position;
  }
  onDrag() {
    this.openSnackbar(
      "Urutan template pesan berhasil diubah. Klik <br /> “Simpan” untuk menutup."
    );
  }
  onConfirmDelete(item: TemplateChat) {
    this.selectedTemplate = item;
    MainAppController.showMessageModal(
      new ModalMessageEntities({
        image: "badge-confirmation-general",
        title: "Hapus template pesan ini?",
        message: "Pesan yang Anda hapus akan hilang dari daftar template.",
        onClose: () => this.$emit("delete", this.data),
        onSubmit: () => {
          this.selectedTemplate = new TemplateChat();
          MainAppController.closeMessageModal();
        },
        textSuccess: "Tidak, kembali",
        textCancel: "Ya, hapus",
        customWidth: "417px",
        customButton: "w-full",
        customParentButton: "w-full",
        customWrapperButton: "w-full px-6"
      })
    );
  }
  onEdit() {
    setTimeout(() => {
      this.selectedTemplate = Object.assign(new TemplateChat(), this.data);

      const el = this.$refs?.templateEdit as HTMLElement;
      if (el) {
        el.focus?.();
        el.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    }, 55);
  }
  async onInputEdit(e: Event) {
    const target = e.target as HTMLTextAreaElement;
    this.data.templateMessage = target.value;

    await this.$nextTick();
    this.autoResize();
  }
  onCancelEdit() {
    setTimeout(() => {
      if (this.data.position === this.selectedTemplate.position) {
        this.data.templateMessage = this.selectedTemplate.templateMessage;
        this.selectedTemplate = new TemplateChat();

        this.$nextTick(() => {
          this.autoResize();
        });
      }
    }, 50);
  }
  handleEnter(event: KeyboardEvent) {
    if (event.shiftKey) {
      return;
    }
    // Prevent default dan submit
    event.preventDefault();
    this.onSubmitEdit();
  }
  onSubmitEdit() {
    if (!this.data.templateMessage.trim()) {
      this.onCancelEdit();
      return;
    }

    this.selectedTemplate = new TemplateChat();
    this.openSnackbar(
      "Template pesan berhasil diubah. Klik “Simpan” <br /> untuk menutup."
    );
  }

  // utils
  async openSnackbar(message: string) {
    MainAppController.setSnackbarRerender();
    await this.$nextTick();
    MainAppController.setSnackbarMessage(message);
    MainAppController.setSnackbarTimeout(3000);
    MainAppController.setSnackbar(true);
  }
  replaceNewLine(value: string) {
    const removedNewLineAddress = removeNewLineWhitespace(value, " ");
    this.data.templateMessage = removedNewLineAddress;
    return removedNewLineAddress;
  }
}
</script>
