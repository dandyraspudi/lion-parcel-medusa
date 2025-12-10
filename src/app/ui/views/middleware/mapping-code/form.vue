<template>
  <DetailLayout
    :onBack="goBack"
    :title="titlePage"
    full-page
    custom-class="px-0"
    :vertical-separator="false"
    v-model:leave-page-confirmation="leavePageConfirmation"
    @leave-page="onLeavePage"
    :loading="apiGetData.loading"
    :error="!!this.apiGetData.errorType"
    :errorType="this.apiGetData.errorType"
    :onTryAgain="fetchDetail"
  >
    <template #top-right>
      <div class="inline-flex">
        <lp-button
          text-color="white"
          customClass="w-full py-2.5"
          title="Simpan"
          @click="onSaveForm"
          :disabled="!isFormValid"
        />
      </div>
    </template>
    <template #data>
      <div class="w-full md:w-8/12">
        <div v-if="!isFormTypeAdd"  class="flex flex-row justify-between mt-4">
          <div class="w-1/2 pr-3">
            <DataWrapper label="ID" asterisk class="w-full">
              <LpInput
                v-model="form.id"
                disabled
                disableBackground
              />
            </DataWrapper>
          </div>
        </div>

        <div class="flex flex-row justify-between mt-4">
          <DataWrapper label="Nama Pengguna" asterisk class="w-full mr-4">
            <LpInput
              v-model="form.username"
              placeholder="Masukkan nama pengguna"
              maxLength="50"
            />
          </DataWrapper>
        </div>

        <div class="flex flex-row justify-between mt-4">
          <DataWrapper label="Kode Eksternal Klien Branch" asterisk class="w-full mr-4">
            <LpInput
              v-model="form.clientCode"
              placeholder="Masukkan kode eksternal klien branch"
              maxLength="20"
            />
          </DataWrapper>
          <DataWrapper label="Kode Klien Branch" asterisk class="w-full">
            <LpInput
              v-model="form.clientCodeGenesis"
              placeholder="Masukkan kode klien branch"
              maxLength="20"
            />
          </DataWrapper>
        </div>

        <div class="flex flex-row justify-between mt-4">
          <div class="w-1/2 pr-3">
            <DataWrapper label="Kode Klien Parent" asterisk class="w-full">
              <LpInput
                v-model="form.clientId"
                placeholder="Masukkan kode klien parent"
                maxLength="20"
              />
            </DataWrapper>
          </div>
        </div>

        <div class="flex flex-row justify-between mt-4">
          <DataWrapper label="Nama Klien Branch" asterisk class="w-full mr-4">
            <LpInput
              v-model="form.company"
              placeholder="Masukkan nama klien"
              maxLength="500"
            />
          </DataWrapper>
          <DataWrapper label="Kota Klien" asterisk class="w-full">
            <LpInput
              v-model="form.city"
              placeholder="Masukkan kota klien"
              maxLength="50"
            />
          </DataWrapper>
        </div>

        <div class="flex flex-row justify-between mt-4">
          <DataWrapper label="Apakah ini Klien Crossdock ?" class="w-full mr-4">
            <CheckboxV2
              label="YA"
              class="mt-4 mb-10 ml-1"
              :textSize="14"
              :value="form.isClientCrossdocking"
              @update:value="updateCrossDock"
              labelWeight="normal"
            />
          </DataWrapper>
        </div>

        <div class="flex flex-row justify-between">
          <DataWrapper label="Kode Kota Klien" optional class="w-full mr-4">
            <LpInput
              v-model="form.client3lc"
              placeholder="Masukkan kode kota klien"
              maxLength="20"
            />
          </DataWrapper>
          <DataWrapper label="ID Klien Branch" optional class="w-full">
            <LpInput
              v-model="form.clientIdGenesis"
              :format="formatNumber"
              placeholder="Masukkan id klien branch"
              maxLength="20"
            />
          </DataWrapper>
        </div>

        <div class="flex flex-row justify-between mt-4">
          <DataWrapper label="Webhook" optional class="w-full">
            <LpInput
              v-model="form.webhook"
              placeholder="Masukkan webhook"
              maxLength="500"
            />
          </DataWrapper>
        </div>

        <div class="flex flex-row justify-between mt-4">
          <DataWrapper label="Webhook Token" optional class="w-full">
            <LpInput
              v-model="form.webhookToken"
              placeholder="Masukkan webhook token"
              maxLength="1000"
            />
          </DataWrapper>
        </div>

      </div>
    </template>
  </DetailLayout>
</template>

<script lang="ts">
import { Vue, Options } from "vue-class-component";
import { MainAppController } from "@/app/ui/controllers/MainAppController";
import { ModalMessageEntities } from "@/domain/entities/MainApp";
import { MiddlewareController } from "@/app/ui/controllers/MiddlewareController";
import parsingErrorResponse from "@/app/infrastructures/misc/common-library/ParsingErrorResponse";
import { MiddlewareDetail } from "@/domain/entities/Middleware";
import { PayloadFormMiddleware } from "@/data/payload/api/MiddlewareApiRequest";
import { ApiStateData } from "@/domain/entities/Api";

@Options({
  beforeRouteLeave(to: any, from: any, next: any) {
    if (to.name === "login") {
      next();
    }
    if (this.answerLeavingPage) {
      next();
    } else {
      this.leavePageConfirmation = true;
      this.nextPath = to.path;
      next(false);
    }
  },
})
export default class MiddlewareAddForm extends Vue {
  get diction() {
    return this.isFormTypeAdd ? "Membuat" : "Mengubah";
  }

  apiGetData = new ApiStateData();
  mounted() {
    this.fetchDetail()
  }

  async fetchDetail() {
    if (!this.isFormTypeAdd) {
      this.apiGetData.loading = true;
      this.apiGetData.errorType = "";
      try {
        this.form = await MiddlewareController.getDetailMiddleware({
          type: "mapping-code",
          id: Number(this.$route.params.id)
        });
      } catch (err) {
        this.apiGetData.errorType = parsingErrorResponse(err).type;
      } finally {
        this.apiGetData.loading = false;
      }
    }
  }

  get titlePage() {
    return this.$route.meta.title;
  }

  leavePageConfirmation = false;
  saveConfirmation = false;
  nextPath = "";
  answerLeavingPage = false;
  goBack() {
    const path = "/admin/middleware/mapping-code";
    this.$router.push(path);
  }
  onLeavePage() {
    this.answerLeavingPage = true;
    this.$router.push(this.nextPath);
  }
  onCloseSuccess() {
    MainAppController.closeMessageModal();
    this.answerLeavingPage = true;
    this.goBack();
  }

  async onSaveForm() {
    MainAppController.closeMessageModal();
    MainAppController.closeErrorMessage();
    MainAppController.showLoading();
    try {
      await MiddlewareController.formMiddleware({
        method: this.isFormTypeAdd ? "post" : "put",
        type: "mapping-code",
        payload: new PayloadFormMiddleware({
          ...this.form,
          clientIdGenesis: Number(this.form.clientIdGenesis)
        })
      });
      MainAppController.showMessageModal(
        new ModalMessageEntities({
          title: `Berhasil ${this.diction} Mapping Code!`,
          textSuccess: "OK",
          onSubmit: () => this.onCloseSuccess(),
          image: "badge-success",
          imageWidth: "36",
        })
      );
    } catch (error) {
      MainAppController.showErrorMessage(
        parsingErrorResponse(error, `Gagal ${this.diction} Mapping Code`, () =>
          this.onSaveForm()
        )
      );
    } finally {
      MainAppController.closeLoading();
    }
  }

  form: MiddlewareDetail = new MiddlewareDetail();

  updateCrossDock(value: boolean) {
    this.form.isClientCrossdocking = value;
  }

  get isFormValid() {
    return !!this.form.username &&
      !!this.form.clientCode &&
      !!this.form.clientCodeGenesis &&
      !!this.form.clientId &&
      !!this.form.company &&
      !!this.form.city
  }

  get isFormTypeAdd() {
    return this.$route.meta.formType === "add";
  }

  formatNumber(value: string) {
    return value.replace(/[^0-9]+/g, "")
  }
}
</script>