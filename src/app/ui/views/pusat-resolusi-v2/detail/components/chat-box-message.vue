<template>
  <div class="w-full mx-auto rounded-xl bg-white">
    <div
      v-if="uploadedFiles.length > 0"
      class="p-4 bg-white border border-gray-300 rounded-t-lg"
    >
      <div class="flex flex-row gap-2 p-2 bg-gray-lp-1000 rounded-lg">
        <div v-for="(file, index) in previewFile" :key="index">
          <div
            class="bg-white rounded-lg w-16 h-16 shadow p-2 relative"
            v-if="file.data"
          >
           <img
              v-show="['webm', 'mp4'].includes(file.ext)"
              src="@/app/ui/assets/svg/icon-play-video.svg"
              alt="Play"
              class="absolute  left-1/3 top-1/3 mt-1 ml-2px -translate-x-1/2 -translate-y-1/2 h-4 w-4 cursor-pointer pointer-events-none"
            />
            <img
              :src="file.data"
              class="object-fill w-12 h-12 rounded-lg"
              alt="uploaded image"
            />
            <div
              @click="() => removeFile(index)"
              class="absolute top-0 right-0 bg-white rounded-lg cursor-pointer"
            >
              <img
                src="@/app/ui/assets/svg/trash-red.svg"
                alt="trash"
                class="w-5 h-5"
              />
            </div>
          </div>

          <div class="bg-white rounded-lg w-16 h-16 shadow p-2 relative" v-else>
            <img
              :src="
                'data:image/svg+xml;utf8,' +
                  encodeURIComponent(
                    `<svg viewBox='0 0 40 40' fill='none' xmlns='http://www.w3.org/2000/svg'><path fill-rule='evenodd' clip-rule='evenodd' d='M9.69462 0H24L36 12V34.7926C36 37.6711 33.5088 40 30.4403 40H9.57031C6.49114 40 4 37.6711 4 34.7926V5.20733C3.99995 2.32878 6.61539 0 9.69462 0Z' fill='${getFileColor(
                      file.name
                    )}'/><path d='M24.0257 8.16V0L36 12H28.0171C24.4248 12 23.8593 9.44 24.0257 8.16Z' fill='white' fill-opacity='0.3'/></svg>`
                  )
              "
              class="object-fill w-12 h-12"
              alt="uploaded image"
            />
            <img
               v-if="isFileVideoMov(file.name)"
              class="absolute bottom-6 w-4 h-4 transform left-1/2 -translate-x-1/2"
              src="@/app/ui/assets/svg/play-video.svg"
              alt=""
            />
            <span
              v-else
              class=" text-10px font-bold absolute bottom-3 transform left-1/2 -translate-x-1/2"
              :style="{
                color: fileExt(file.name) === 'csv' ? '#626262' : '#ffffff'
              }"
            >
              {{ fileExt(file.name).toUpperCase() }}
            </span>
            <div
              @click="() => removeFile(index)"
              class="absolute top-0 right-0 bg-white rounded-lg cursor-pointer"
            >
              <img
                src="@/app/ui/assets/svg/trash-red.svg"
                alt="trash"
                class="w-5 h-5"
              />
            </div>
          </div>
        </div>
      </div>
    </div>

    <div>
      <div class="relative">
        <!-- Mention List Dropdown -->
        <div
          v-if="showMentionList"
          class="absolute bottom-16 w-full mt-1 bg-white border border-gray-200 rounded-lg shadow-lg z-50 max-h-50 overflow-y-auto"
        >
          <div class="p-3">Daftar mitra</div>
          <div class="p-3" v-if="isLoadingMention">
            <div class="flex flex-col gap-2 w-full">
              <Skeleton width="80%" />
              <Skeleton width="70%" />
              <Skeleton width="80%" />
              <Skeleton width="70%" />
            </div>
          </div>
          <div
            v-else
            v-for="(user, index) in users"
            :key="index"
            @click="selectMention(user)"
            class="cursor-pointer hover:bg-gray-100 px-3 py-2 transition flex flex-row gap-4 mx-2"
          >
            <div v-if="user.type === 'agent'" class="w-6 h-6">
              <img
                src="@/app/ui/assets/svg/lion-parcel-red.svg"
                class="w-full h-full object-contain"
                alt="Lion Parcel"
              />
            </div>
            <div
              v-else
              class="w-6 h-6 bg-gray-200 rounded-full flex items-center justify-center overflow-hidden"
            >
              <img
                src="@/app/ui/assets/svg/user-avatar.svg"
                class="w-5 h-5 object-cover"
                alt="User"
              />
            </div>
            <div class="font-medium">
              {{ showValueMention(user) }}
            </div>
          </div>
        </div>
        <div
          :class="
            `flex flex-row px-2 pt-4 pb-3 border overflow-y-auto border-gray-300 ${
              uploadedFiles.length > 0 ? '' : 'rounded-t-lg'
            } flex-wrap gap-2`
          "
          style="max-height: 5rem;"
        >
          <div
            v-for="(mention, index) in mentionSelected"
            :key="index"
            class="bg-pink-lp-500 flex gap-1 text-red-lp-100 text-14px px-2 rounded whitespace-nowrap h-5"
          >
            <div>
              @
              {{ showValueMention(mention) }}
            </div>
            <img
              src="@/app/ui/assets/svg/x.svg"
              class="w-5 h-5 cursor-pointer opacity-50"
              alt="x"
              @click="() => removeMention(mention.code)"
            />
          </div>
          <input
            type="text"
            v-model="mentionQuery"
            placeholder="Masukkan simbol @ untuk mention seseorang"
            class="flex-grow outline-none text-12px"
            @input="filterUsers"
            v-click-outside="onBlurMention"
          />
        </div>
      </div>
    </div>
    <!-- template chips -->
    <div
      class="flex flex-row justify-between items-center gap-2 p-2 border border-gray-300 relative"
      v-if="isLoadingTemplate"
    >
      <Skeleton width="100%" />
      <Skeleton width="100%" />
      <Skeleton width="100%" />
    </div>
    <div
      v-else
      class="flex flex-row justify-between items-center gap-2 p-2 border border-gray-300 relative"
    >
      <div v-if="templateChat.length === 0">
        <div class="text-gray-lp-600 text-14px whitespace-nowrap font-normal">
          Buat template untuk kirim pesan lebih cepat
        </div>
      </div>
      <div
        ref="cardContainer"
        class="flex flex-grow items-center gap-2 overflow-hidden scroll-smooth"
        style="width: 26vw;"
      >
        <div
          v-for="(msg, index) in templateChat"
          :key="index"
          class="px-3 whitespace-nowrap py-1 bg-gray-100 rounded-full text-sm cursor-pointer hover:bg-gray-200 transition"
          @click="insertTemplate(msg.templateMessage)"
          @mouseenter="toggleTooltip($event, msg.templateMessage)"
          @mouseleave="toggleTooltip($event, msg.templateMessage)"
        >
          <p>{{ ellipsisText(msg.templateMessage, 20) }}</p>
          <OverlayPanel
            :ref="msg.templateMessage"
            appendTo="body"
            class="w-1/4"
            :style="{
              backgroundColor: '#4D4D4D',
              color: '#ffffff'
            }"
          >
            <div class="w-full flex flex-col text-12px">
              <div class="font-bold">
                {{ msg.templateMessage }}
              </div>
            </div>
          </OverlayPanel>
        </div>
      </div>
      <!-- btn_next -->
      <div
        v-if="showRightButton && templateChat.length !== 0"
        class="cursor-pointer absolute z-20"
        style="top: 10%; right: 8.5rem;"
        @click="scrollRight(true)"
      >
        <img
          src="@/app/ui/assets/svg/chevron_circle.svg"
          alt="next"
          width="40"
          height="40"
        />
      </div>
      <div
        v-if="showLeftButton"
        class="cursor-pointer absolute left-0 z-20"
        style="top: 10%;"
        @click="scrollRight(false)"
      >
        <img
          style="transform: rotate(180deg);"
          src="@/app/ui/assets/svg/chevron_circle.svg"
          alt="prev"
          width="40"
          height="40"
        />
      </div>

      <div
        class="text-red-lp-100 text-14px font-semibold ml-2 whitespace-nowrap cursor-pointer"
        @click="onAddTemplate"
      >
        Tambah template
      </div>
    </div>
    <!-- Quill Editor -->
    <Editor
      :modelValue="modelValue"
      @update:modelValue="$emit('update:modelValue', $event)"
      :countChar="countChar"
      :isSendButton="isSendButton"
      :isDisableSend="isDisableSend"
      @file-upload="handleFileUpload"
      @submit="sendChat"
    />
  </div>

  <AddTemplate
    :key="isAddTemplate"
    v-model="isAddTemplate"
    :data="templateChat"
    @success="getTemplate"
  />
</template>

<script lang="ts">
import { Vue, Options } from "vue-class-component";
import Quill from "quill";
import "quill/dist/quill.snow.css";
import "quill-emoji/dist/quill-emoji.css";
import { PusatResolusiV2Controller } from "@/app/ui/controllers/PusatResolusiV2Controller";
import { MentionsData, TemplateChat } from "@/domain/entities/PusatResolusiV2";
import { SendChatPusatResolusiRequest } from "@/data/payload/api/PusatResolusiV2ApiRequest";
import { MainAppController } from "@/app/ui/controllers/MainAppController";
import { ErrorMessageEntities } from "@/domain/entities/MainApp";
import he from "he";
import { ellipsisString } from "@/app/infrastructures/misc/Utils";
import OverlayPanel from "primevue/overlaypanel";
import AddTemplate from "./add-template.vue";
import Editor from "./chatbox-editor.vue";
import { getHubData } from "@/app/infrastructures/misc/Cookies";
import { ConvertObjectCamelToSnakeCaseV2 } from "@/app/infrastructures/misc/common-library/ConvertObjectCamelToSnakeCase";
import { VideoUtils } from '@/app/ui/components/file-picker/entities';

interface User {
  id: string;
  name: string;
}

@Options({
  props: {
    modelValue: {
      type: String,
      default: ""
    },
    isSendButton: {
      type: Boolean,
      default: true
    }
  },
  emits: ["update:modelValue"],
  components: {
    OverlayPanel,
    AddTemplate,
    Editor
  }
})
export default class ChatBoxMessage extends Vue {
  modelValue!: string;
  isSendButton!: boolean;
  users: MentionsData[] = [];
  quill: Quill | null = null;
  showMentionList = false;
  mentionQuery = "";
  previewFile: any[] = [];
  isLoading = false;
  isLoadingMention = false;
  private scrollAmount = 100;
  public showLeftButton = false;
  public showRightButton = true;
  templateChat: TemplateChat[] = [];
  isLoadingTemplate = false;
  preventWatcher = false;

  get mentionSelected() {
    return this.isSendButton
      ? PusatResolusiV2Controller.mentionSelected
      : PusatResolusiV2Controller.mentionSelectedFinish;
  }

  get uploadedFiles() {
    return this.isSendButton
      ? PusatResolusiV2Controller.uploadedFiles
      : PusatResolusiV2Controller.uploadedFilesFinish;
  }

  mounted() {
    this.resetValue();
    this.getTemplate();
  }

  filterUsers() {
    if (!this.mentionQuery) {
      this.showMentionList = false;
      return;
    }
    if (this.mentionQuery.length > 1) {
      //search user locally
      const searchTerm = this.mentionQuery.replace("@", "").toLowerCase();
      this.users = this.users.filter((user) =>
        user.name.toLowerCase().includes(searchTerm)
      );
      if (this.users.length > 0 && this.isLoadingMention === false) {
        this.showMentionList = false;
      }
      return;
    }
    this.getMentionData();
  }

  selectMention(user: MentionsData) {
    this.showMentionList = false;
    this.mentionSelected.push(user);
    this.mentionQuery = "";
  }

  removeMention(code: string) {
    const index = this.mentionSelected.findIndex(
      (mention) => mention.code === code
    );
    if (index !== -1) {
      this.mentionSelected.splice(index, 1);
    }
  }

  onBlurMention() {
    this.showMentionList = false;
    this.mentionQuery = "";
  }

  removeHtmlChars(str: string) {
    // Remove HTML tags
    const text = str.replaceAll(/<[^>]*>/g, "");
    // Decode HTML entities
    const decodedText = he.decode(text);
    return decodedText;
  }

  get isDisableSend() {
    return (
      this.removeHtmlChars(this.modelValue).length < 1 ||
      this.countChar > 1000 ||
      this.isLoading
    );
  }

  get countChar() {
    const mentionLength = this.mentionSelected.reduce(
      (acc, mention) => acc + mention.code.length,
      0
    );
    return this.removeHtmlChars(this.modelValue).length + mentionLength;
  }

  handleFileUpload(event: any) {
    const input = event.target as HTMLInputElement;
    const files = input.files;
    if (!files) return;

    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      if (this.uploadedFiles.length >= this.getMaxFiles()) break;

      if (this.isFileTooLarge(file)) {
        this.showFileSizeError(file);
        continue;
      }

      this.processFile(file);
      this.uploadedFiles.push(file);
    }

    input.value = "";
  }

  getMaxFiles(): number {
    return 3;
  }

  getFileSizeLimit(file: File): number {
    if (this.isImage(file)) return 5 * 1024 * 1024; // 5MB
    if (this.isAttachVideo(file)) return 200 * 1024 * 1024; // 200MB
    return Infinity;
  }

  isImage(file: File): boolean {
    return file.type.startsWith("image/");
  }

  isVideo(file: File): boolean {
    return file.type === "video/mp4" || file.type === "video/webm";
  }

  isAttachVideo(file: File): boolean {
    return (
      file.type === "video/mp4" ||
      file.type === "video/webm" ||
      file.type === "video/quicktime"
    );
  }


  isFileTooLarge(file: File): boolean {
    const maxSize = this.getFileSizeLimit(file);
    return file.size > maxSize;
  }

  showFileSizeError(file: File): void {
    const isImage = this.isImage(file);
    const fileTypeName = isImage ? "Gambar" : "Video";
    const fileSizeLimit = isImage ? "5 MB" : "200 MB";

    MainAppController.showErrorMessage(
      new ErrorMessageEntities({
        image: "error-token-ngen",
        message: `Sesuaikan dan upload ulang file ${fileTypeName.toLowerCase()} anda`,
        title: `Ukuran file ${fileTypeName} melebihi ${fileSizeLimit}`,
        buttonSuccessText: "Oke, mengerti",
        onClose: () => {
          MainAppController.closeErrorMessage();
        }
      })
    );
  }

    async processFile(file: File): Promise<void> {
    if (this.isImage(file)) {
      const reader = new FileReader();
      reader.onload = (e: any) => {
        const base64String = e.target.result;
        this.previewFile.push({ ...file, data: base64String, ext: this.fileExt(file.name) });
      };
      reader.readAsDataURL(file);
    } else if (this.isVideo(file)) {
      try {
        const thumbnail = await VideoUtils.generateVideoThumbnail(file);
        this.previewFile.push({ ...file, data: thumbnail, ext: this.fileExt(file.name) });
      } catch (error) {
        this.previewFile.push({ ...file, ext: this.fileExt(file.name) });
      }
    } else {
      this.previewFile.push({ ...file, name: file.name, ext: this.fileExt(file.name) });
    }
}


  removeFile(id: number) {
    const index = this.uploadedFiles.findIndex((file, index) => index === id);
    if (index !== -1) {
      this.previewFile.splice(index, 1);
      this.uploadedFiles.splice(index, 1);
    }
  }
 
  fileExt(val: any) {
    if (!val) return '';
    const parts = val.split('.');
    return parts.length > 1 ? parts[parts.length - 1] : '';
  }

  getFileColor(ext?: any): any {
    if (!ext) return "#EDEDED";

    const extension = this.fileExt(ext).toLowerCase();

    const colorMap = new Map<string, string>([
      ["doc", "#155EEF"],
      ["docx", "#155EEF"],
      ["pdf", "#AD0C00"],
      ["xlsx", "#016F3E"],
      ["xls", "#079455"],
      ["csv", "#EDEDED"],
      ["mp4", "#2468F6"],
      ["webm", "#2468F6"],
      ["mov", "#2468F6"]
    ]);

    return colorMap.get(extension) ?? "#EDEDED";
  }

  isFileVideoMov(val: any) {
    return ["mov"].includes(this.fileExt(val));
  }

  get id() {
    return Number(this.$route.params.id);
  }

  insertTemplate(text: string) {
    this.$emit("update:modelValue", text);
  }

  isAddTemplate = false;
  onAddTemplate() {
    this.isAddTemplate = true;
  }

  public scrollRight(isRight = true) {
    const container = this.$refs.cardContainer as HTMLElement;
    if (container) {
      const maxScroll = container.scrollWidth - container.clientWidth;
      const newScrollPosition = isRight
        ? Math.min(container.scrollLeft + this.scrollAmount, maxScroll)
        : Math.max(container.scrollLeft - this.scrollAmount, 0);

      container.scrollTo({
        left: newScrollPosition,
        behavior: "smooth"
      });

      setTimeout(() => {
        this.updateNavigationButtons();
      }, 500);
    }
  }

  public updateNavigationButtons() {
    const container = this.$refs.cardContainer as HTMLElement;
    if (container) {
      this.showLeftButton = container.scrollLeft > 0;
      this.showRightButton =
        container.scrollLeft < container.scrollWidth - container.clientWidth;
    }
  }

  ellipsisText(val: any, length: number) {
    return ellipsisString(val, length);
  }

  toggleTooltip(event: any, partnerCode: any) {
    const refs: any = this.$refs;
    refs[partnerCode].toggle(event);
  }

  async getTemplate() {
    try {
      this.isLoadingTemplate = true;
      const template = await PusatResolusiV2Controller.getTemplate();
      this.templateChat = template;
    } catch (error) {
      console.error("Error fetching template data:", error);
      this.isLoadingTemplate = false;
      this.templateChat = [];
    } finally {
      this.isLoadingTemplate = false;
    }
  }

  async getMentionData() {
    try {
      this.isLoadingMention = true;
      this.showMentionList = true;
      if (this.mentionQuery.startsWith("@") && this.mentionQuery.length < 2) {
        let response = await PusatResolusiV2Controller.getMention(this.id);
        if (this.mentionSelected.length > 0) {
          response = response.filter(
            (user) =>
              !this.mentionSelected.some(
                (mention) => mention.code === user.code && mention.hubId === user.hubId
              )
          );
        }
        this.users = response;
      }
    } catch (error) {
      this.isLoadingMention = false;
      this.showMentionList = false;
      console.error("Error fetching mention data:", error);
    } finally {
      this.isLoadingMention = false;
      // Clean up the interval after the first execution
    }
  }

  showValueMention(data: any) {
    return `${data.hubName ? data.hubName + " -" : ""} ${
      data.type === "agent" ? "Lion parcel" : data.code
    } - ${data.name}`;
  }

  resetValue() {
    this.preventWatcher = true;
    PusatResolusiV2Controller.setChatMessage("");
    PusatResolusiV2Controller.setMentionSelected([]);
    PusatResolusiV2Controller.setUploadedFiles([]);
    this.previewFile = [];
  }

  async sendChat() {
    try {
      this.isLoading = true;
      const send = await PusatResolusiV2Controller.sendChat({
        id: this.id,
        payload: new SendChatPusatResolusiRequest({
          message: this.modelValue,
          hubId: getHubData()?.hubId || "0",
          mentions: this.mentionSelected,
          attachments: this.uploadedFiles.filter((e): e is File => e !== null)
        })
      });
      if (send) {
        this.resetValue();
      }
    } catch (error) {
      this.isLoading = false;
      this.$toast.add({
        severity: "error",
        detail: `Gagal mengirim pesan`,
        life: 5000,
        closable: false,
        editable: false
      });
    } finally {
      this.isLoading = false;
    }
  }

  async generateVideoThumbnail(file: File): Promise<string> {
    return await VideoUtils.generateVideoThumbnail(file);
  }
}
</script>
<style scoped>
/* Remove border & padding from Quill's inner editor */
.ql-container {
  border: none !important;
}
.ql-editor {
  padding: 0 !important;
  border: none !important;
}
::v-deep(.ql-toolbar button:hover .ql-stroke),
::v-deep(.ql-toolbar button.ql-active .ql-stroke),
::v-deep(.ql-toolbar button:hover .ql-fill),
::v-deep(.ql-toolbar button.ql-active .ql-fill),
::v-deep(.ql-toolbar button:hover .ql-stroke-miter),
::v-deep(.ql-toolbar button.ql-active .ql-stroke-miter),
::v-deep(.ql-toolbar select.ql-picker-label.ql-active),
::v-deep(.ql-toolbar select.ql-picker-label.ql-hover) {
  stroke: #b82025 !important;
  color: #b82025 !important;
}
:deep(#emoji-palette) {
  position: fixed !important;
  left: 260px !important;
  top: auto !important;
  bottom: 180px !important;
  box-shadow: none;
  border: none;
  max-width: 380px;
}
:deep(#tab-panel) {
  gap: 10px;
}
:deep(.emoji-tab.active) {
  transform: none;
}
:deep(#tab-toolbar .active) {
  border-bottom: #b82025 solid 3px;
}

#tab-toolbar ul li {
  list-style: none;
  padding-left: 0;
  margin: 0;
}
.scroll-smooth {
  -ms-overflow-style: none; /* Internet Explorer dan Edge */
  scrollbar-width: none; /* Firefox */
}

.scroll-smooth::-webkit-scrollbar {
  display: none; /* Chrome, Safari dan Opera */
}
</style>
