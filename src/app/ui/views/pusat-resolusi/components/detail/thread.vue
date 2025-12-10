<template>
  <div
    class="flex flex-col h-fit rounded-b-lg relative overflow-y-auto border bg-gray-lp-200 border-gray-lp-400 text-black-lp-300 gap-y-6 text-12px xxl:text-14px font-montserrat"
  >
    <div v-for="(data) of data.data" :key="data">
      <div :class="data.dfUpdatedActorRole === 'pos' ? `flex flex-row justify-end` :  `flex flex-row justify-start`">
        <div :class="data.dfUpdatedActorRole === 'pos' ? `bg-white py-4 px-8 rounded-2xl w-fit max-w-lg mx-8 my-8` : `bg-gray-lp-1000 py-4 px-8 rounded-2xl w-fit max-w-lg mx-8 my-4`">
          <div class="flex items-center w-full text-14px flex-nowrap">
            <div class="flex items-center flex-nowrap" 
              v-if="data.dfUpdatedActorRole === 'pos'">
              <span class="truncate font-semibold">{{ data.dfCreatedName.substring(0, 20) }}.. - </span>
              <div
                class="mx-1 font-medium whitespace-nowrap flex-shrink-0"
              >
                {{data.dfCreatedActorName.substring(0, 20) }}..
              </div>
            </div>
            <div class="flex items-center flex-nowrap" 
              v-else>
              <span class="truncate font-semibold">{{ data.dfCreatedName.substring(0, 20) }}..</span>
              <div
                class="mx-2 px-2 bg-gray-lp-200 font-medium whitespace-nowrap flex-shrink-0 rounded-lg"
              >
                {{data.dfCreatedActorName.substring(0, 20) }}..
              </div>
            </div>
          </div>
          <span
            class="justify-self-end text-gray-lp-600 whitespace-nowrap flex-grow text-right my-2 text-14px"
          >
            {{ formatDate(data.dfCreatedAt) }}
          </span>
          <div class="text-justify w-full my-4 text-14px">
            {{ data.dfDescription }}
          </div>
          <div
            class="flex flex-col gap-y-4 w-full"
            v-if="data.dfImageFiles.every(value => value === '')"
          >
          </div>
          <div
            class="flex flex-col gap-y-4 w-full"
            v-else
          >
            <span class="text-gray-lp-600 text-14px">Bukti Foto</span>
            <div class="flex gap-x-2">
              <div v-for="image of data.dfImageFiles" :key="image">
                <img
                  v-if="image"
                  :alt="image"
                  :src="image"
                  class="rounded-xl cursor-pointer object-cover"
                  style="width: 60px; height: 60px"
                  @click="() => onPreview(image)"
                />
              </div>
            </div>
          </div>
          <div v-if="data.dfAttachment.every(value => value === '')" class="flex flex-col gap-y-4 w-full mt-2">
          </div>
          <div v-else class="flex flex-col gap-y-4 w-full mt-2">
            <span class="text-gray-lp-600 text-14px">Lampiran</span>
            <div v-for="(file, index) of data.dfAttachment" :key="index" class="">
              <DownloadAttachment
                v-if="file"
                :name="`Lampiran ${index + 1}`"
                :url="file"
                :maxLength="25"
                :dash="false"
                linked
              />
            </div>
          </div>
        </div>
      </div>
    </div>
    <div v-if="!isSolved && isActorId" :class=" data.data.length > 0 ? 'bg-white flex flex-col w-full gap-y-6 p-8': 'bg-gray-lp-1100 flex flex-col w-full gap-y-6 p-8'">
      <div class="font-semibold text-gray-lp-300">Pesan Balasan <span class="text-red-lp-500">*</span></div>
      <LpInput
        type="textarea"
        placeholder="Tulis pesan balasan Anda disini"
        v-model="form.message"
        :maxLength="1000"
        :textAreaRows="rows"
        class="h-fit"
        :resizableTextarea="true"
        showMaxLength
      >
      <template #footer-textarea>
        <div class="flex flex-row items-center gap-2">
          <div v-for="(item, index) in imgName" :key="index">
            <ImagePreviewForum :modelValue="imgName" @click="deleteImage(item)" :image="item" />
          </div>
          <div v-for="(item, index) in fileName" :key="index">
            <FilePreviewForum :modelValue="fileName" @click="deleteFile(item)" :fileName="item" />
          </div>
        </div>
      </template>
      </LpInput>
      <div class="flex flex-col font-semibold gap-0">
        <p
          :class="errImg ? `text-12px text-red-lp-500` : `text-12px text-gray-lp-600`"
        > 
            Maksimal foto tidak lebih dari {{maxFileImg}} dan masing-masing ukuran adalah {{maxSize}}MB
        </p>
        <p
          :class="errFile ? `text-12px text-red-lp-500` : `text-12px text-gray-lp-600`"
        > 
            Maksimal ukuran file tidak lebih dari {{maxFileAttach}} dan masing-masing ukuran adalah {{maxSizeFile}}MB
        </p>
      </div>
      <div class="flex flex-row justify-between items-center">
        <data-wrapper label="Tambahkan Lampiran" optional>
            <div class="flex flex-row gap-3">
              <div class="flex flex-col gap-0 items-center">
                <UploadFileForum
                  allowed="image/png, image/jpg, image/jpeg"
                  name="Foto"
                  @change="convertImage"
                  :maxRows="100000"
                />
                <span class="text-xs">{{imgName.length}}/{{maxFileImg}}</span>
              </div>
              <div class="flex flex-col gap-0 items-center">
                <UploadFileForum
                  allowed=".pdf,.doc,.docx,.xls,.xlsx"
                  @change="convertFile"
                  name="File"
                  :maxRows="100000"
                />
                <span class="text-xs">{{fileName.length}}/{{maxFileAttach}}</span>
              </div>
            </div>
        </data-wrapper>
        <div class="flex justify-end">
          <lp-button
            title="Kirim"
            textColor="white"
            :disabled="!form.message.length"
            @click="() => onSubmit(data)"
          />
        </div>
      </div>
    </div>
  </div>
  <ImagePreview v-model="imagePreview" :data="imagePreviews" :image="image" />
</template>
<script lang="ts">
import { Vue, Options, prop } from "vue-class-component";
import { PusatResolusiController } from "@/app/ui/controllers/PusatResolusiController";
import {
  DetailForumPusatResolusi,
  ForumPusatResolusiList,
  PusatResolusiCommentData,
  PusatResolusiThreadData
} from "@/domain/entities/PusatResolusi";
import { formatDate, parsingErrorResponse } from "@/app/infrastructures/misc/Utils";
import Icons from "@/app/ui/components/icons/index.vue";
import DividerOthersThreads from "./divider-others-threads.vue";
import { CreateForumPusatResolusiRequest } from "@/data/payload/api/PusatResolusiApiRequest";
import { MainAppController } from "@/app/ui/controllers/MainAppController";
import { ModalMessageEntities } from "@/domain/entities/MainApp";

class Props {
  data = prop<DetailForumPusatResolusi>({
    required: true
  });
  dataForum = prop<ForumPusatResolusiList>({
    required: true
  });
  caseId = prop<string>({
    required: true
  });
  isSolved = prop<boolean>({
    default: false,
    type: Boolean
  });
  isActorId = prop<boolean>({
    default: false,
    type: Boolean
  });
}

@Options({
  components: {
    Icons,
    DividerOthersThreads
  },
  emits: ["clickImage"]
})
export default class Thread extends Vue.with(Props) {
  
  imgName: any = [];
  fileName: any = [];
  rows: any = "2";
  maxSize = 5;
  maxFileImg = 3;
  maxSizeFile = 16;
  maxFileAttach = 2;
  errImg = false;
  errFile = false;

  form = {
    caseId: "",
    message: "",
    attachmentImage: [] as any,
    attachmentFile: [] as any
  };

  convertImage(file: any) {
    if(this.imgName.length <= this.maxFileImg - 1) {
      if(file.target.files[0].size < 1024 * 1024 * 5) {
        this.imgName.push(URL.createObjectURL(file.target.files[0]))
        this.form.attachmentImage.push(file.target.files[0])
        this.rows = "14";
        this.errImg = false;
      } else {
        this.errImg = true
      }
    } else {
      this.errImg = true
    }
  }

  convertFile(file: any) {
    if(this.fileName.length <= this.maxFileAttach - 1) {
      if(file.target.files[0].size < 1024 * 1024 * 5) {
        this.fileName.push(URL.createObjectURL(file.target.files[0]))
        this.form.attachmentFile.push(file.target.files[0])
        this.rows = "14";
        this.errFile = false;
      } else {
        this.errFile = true
      }
    } else {
      this.errFile = true
    }
  }

  async onSubmit() {
    MainAppController.showLoading();
    try {
      const save = await PusatResolusiController.createForumPusatResolusi(new CreateForumPusatResolusiRequest({
        caseId: this.caseId,
        message: this.form.message,
        "imageFile_1": this.form.attachmentImage[0] ? this.form.attachmentImage[0] : "",
        "imageFile_2": this.form.attachmentImage[1] ? this.form.attachmentImage[1] : "",
        "imageFile_3": this.form.attachmentImage[2] ? this.form.attachmentImage[2] : "",
        "attachment_1": this.form.attachmentFile[0] ? this.form.attachmentFile[0] : "",
        "attachment_2": this.form.attachmentFile[1] ? this.form.attachmentFile[1] : ""
      }))
      if (save.success) {
        MainAppController.showMessageModal(
        new ModalMessageEntities({
          title: "Kendala Berhasil Dikirim",
          message: "Tim kami akan memproses kendala Anda",
          textSuccess: "OK",
          onSubmit: () => this.onCloseSuccess(),
          image: "image-modal-success"
        })
      );
      }
    } catch (error) {
      MainAppController.showErrorMessage(
        parsingErrorResponse(
          error,
          "Gagal menambahkan komentar",
          () => this.onSubmit()
        )
      );
    } finally {
      MainAppController.closeLoading();
    }
  }

  get ticketID(): any {
    return this.$route.query.params;
  }

  onCloseSuccess() {
    MainAppController.closeMessageModal();
    window.location.reload();
  }

  formatDate(date: string) {
    return formatDate(date);
  }

  deleteImage(img: any) {
    const index = this.imgName.indexOf(img);
    if (index !== -1) {
      this.imgName.splice(index, 1);
      this.form.attachmentImage.splice(index, 1);
    }
    if(this.form.attachmentImage.length === 0 && this.form.attachmentFile.length === 0) {
      this.rows = "4";
    }
  }

  deleteFile(file: any) {
    const index = this.fileName.indexOf(file);
    if (index !== -1) {
      this.fileName.splice(index, 1);
      this.form.attachmentFile.splice(index, 1);
    }
    if(this.form.attachmentFile.length === 0 && this.form.attachmentImage.length === 0) {
      this.rows = "4";
    }
  }

  imagePreview = false;
  image = "";
  onPreview(image: string) {
    this.image = image;
    this.imagePreview = true;
  }

  images = [] as any;
  get imagePreviews() {
    this.dataForum.data.forEach(detail => 
      detail.dfImageFiles.forEach((item: any) => {
        if(item !== '') {
          this.images.push({
            image: item,
            url: item
          }) 
        }
      })
    )
    return this.images;
  }
}
</script>