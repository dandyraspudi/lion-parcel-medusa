<template>
  <div
    :class="
      `w-full flex flex-row gap-2 justify-between rounded-md text-12px xxl:text-14px items-center ${
        bordered ? 'border py-4 px-4' : ''
      } ${dash ? 'border-dashed' : ''}
      ${error ? 'border-red-lp-750' : 'border-gray-lp-400'}`
    "
  >
    <div class="flex flex-row items-center overflow-hidden">
      <img
        src="@/app/ui/assets/svg/attachment.svg"
        class="w-3 mr-3"
        alt="attachment"
      />
      <div id="attachment-name" class="text-gray-lp-300" :class="attachmentClassName">
        {{ shortNameFile(name, maxLength) }}
      </div>
    </div>
    <div class="flex">
      <a
        v-if="linked"
        :href="url"
        class="text-red-lp-100 font-medium cursor-pointer"
        target="_blank"
      >
        Download
      </a>
      <img
        v-else-if="img"
        src="@/app/ui/assets/svg/download.svg"
        alt=""
        @click="download(url, name)"
      />
      <a
        v-else
        @click="download(url, name)"
        target="_blank"
        class="text-red-lp-100 font-medium cursor-pointer"
        >Download</a
      >
    </div>
  </div>
  <div v-if="errorCaption" class="text-red-lp-100 py-1">{{ errorCaption }}</div>
</template>

<script lang="ts">
import { Options, prop, Vue } from "vue-class-component";
import { downloadFile } from "@/app/infrastructures/misc/Utils";

class Props {
  name = prop<string>({
    default: "",
    type: String
  });
  url = prop<string>({
    default: "",
    type: String
  });
  maxLength = prop<number>({
    default: 50,
    type: Number
  });
  error = prop<boolean>({
    default: false,
    type: Boolean
  });
  errorCaption = prop<string>({
    default: "",
    type: String
  });
  linked = prop<boolean>({
    default: false,
    type: Boolean
  });
  img = prop<boolean>({
    default: false,
    type: Boolean
  });
  bordered = prop<boolean>({
    default: true,
    type: Boolean
  });
  dash = prop<boolean>({
    default: true,
    type: Boolean
  });
  attachmentClassName = prop<string>({
    default: "",
    type: String
  });
}

@Options({
  name: "DownloadAttachment"
})
export default class DownloadAttachment extends Vue.with(Props) {
  shortNameFile(name: string, length: number) {
    const shortName = `${name.slice(0, length)}...`;
    return name.length > length ? shortName : name;
  }

  download(url: string, fileName: string) {
    const newFileName = fileName
      .split(".")
      .slice(0, -1)
      .join(".");
    const fileExt = fileName.split(".").pop();
    downloadFile(url, newFileName, `.${fileExt}`);
  }
}
</script>
