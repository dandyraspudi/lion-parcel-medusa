<template>
  <Dialog
    v-model="showPopupDimensionPieces"
    :onReset="resetPopupDetailPieces"
    persistent
    title="Ubah Dimensi Koli"
    customBody="py-3"
    showOverflow
  >
    <div
      style="width: 55rem; max-width: 80vw; max-height: 22rem"
      class="relative pt-6 edit-body overflow-y-auto"
    >
      <div class="flex flex-row items-center justify-center gap-x-6">
        <div class="w-3/20">
          <p class="text-20px font-normal text-left" style="margin-left: -1.7rem">
            Total Koli
          </p>
        </div>
        <div style="width: 51%">
          <lp-input
            v-if="!disabledPieces"
            :isErrorIconInput="false"
            :isErrorIconCaption="false"
            :error="isErrorInputNol.totalPieces"
            @change="setErrorIndex(formDetailPieces.dimensionPieces.length - 1)"
            v-model="formDetailPieces.totalPieces"
            :format="numberOnly"
          />
          <lp-input
            v-else
            :isErrorIconInput="false"
            :isErrorIconCaption="false"
            :error="isErrorInputNol.totalPieces"
            v-model="totalPiecesDisplay"
            :disabled="disabledPieces"
            :disableBackground="disabledPieces"
          />
        </div>
        <div class="">
          <div>
            <lp-button
              v-if="disabledPieces"
              @click="setDisabledPieces"
              title="Ubah"
              outline
              customClass="py-3 px-2"
              textColor="red-lp-100"
              iconLeft="icon-edit-dash"
            />
            <lp-button
              v-else
              textColor="white"
              title="Simpan"
              fontWeight="semibold"
              color="red-lp-100"
              customClass="py-3 px-5"
              @click="setDisabledPieces"
            />
          </div>
        </div>
      </div>
      <div class="my-6">
        <hr />
      </div>
      <div v-for="(form, index) in formDetailPieces.dimensionPieces" :key="index">
        <div class="flex flex-row items-center justify-center gap-4 gap-y-2">
          <DataWrapper label="Nilai Koli" asterisk class="w-1/5">
            <lp-input
              :isErrorIconInput="false"
              :isErrorIconCaption="false"
              :error="
                (errorMaxThanTotalPieces && errorIndex === index) ||
                isErrorInputNol.pieces && +form.pieces === 0
              "
              @change="setErrorIndex(index)"
              v-model="form.pieces"
              :format="numberOnly"
            />
          </DataWrapper>
          <DataWrapper label="Dimensi" suffix="P x L x T" asterisk class="w-6/20">
            <InputDimension
              class="my-1.5"
              @change="
                {
                }
              "
              v-model:length="form.length"
              v-model:width="form.width"
              v-model:height="form.height"
              @input="onCalculateVolumeWeight(index)"
              :error="isErrorInputNol.dimension && (+form.length === 0 || +form.width === 0 || +form.height === 0)"
              :withIcon="false"
            />
          </DataWrapper>
          <DataWrapper label="Berat Volume" asterisk class="w-1/5">
            <lp-input
              :isErrorIconInput="false"
              :isErrorIconCaption="false"
              @change="onResetAction"
              v-model="form.grossWeight"
              suffix="Kg"
              :format="numberOnly"
              :error="isErrorInputNol.volumeWeight && +form.grossWeight === 0"
            />
          </DataWrapper>
          <div
            :class="`pt-5 flex flex-row w-1/6 ${
              formDetailPieces.dimensionPieces.length > 1
                ? 'justify-center'
                : 'justify-start'
            }`"
          >
            <lp-button
              v-if="
                (index === formDetailPieces.dimensionPieces.length - 1 &&
                !errorMaxThanTotalPieces) &&
               +countPieces !== +formDetailPieces.totalPieces
              "
              @click="addPieces"
              title="Koli"
              outline
              customClass="py-3 px-0"
              textColor="red-lp-100"
              iconLeft="plus-square"
            />
            <Icons
              @click="removePieces(index)"
              v-if="formDetailPieces.dimensionPieces.length > 1"
              name="trash-concentrated"
              :class="`w-7 cursor-pointer ${
                index === formDetailPieces.dimensionPieces.length - 1 ||
                !errorMaxThanTotalPieces
                  ? 'ml-2'
                  : ''
              } text-red-lp-100`"
            />
          </div>
        </div>
        <div
          class="flex flex-row ml-8"
          v-if="errorMaxThanTotalPieces && errorIndex === index"
        >
          <img
            src="@/app/ui/assets/svg/exclamation-triangle-red.svg"
            class="w-4.5 max-w-none"
            alt="exclamation tiangle red"
          />
          <p class="text-red-lp-100 text-12px xxl:text-14px flex pl-1 gap-x-2">
            Nilai koli lebih besar dari total koli, ubah dan simpan dengan nilai yang sama
          </p>
        </div>
      </div>
    </div>
    <div class="mt-6">
      <hr />
    </div>
    <div
      :class="`w-full flex ${
        errorLessThanTotalPieces || errorInputNol ? 'justify-between ' : 'justify-end'
      } pr-6 pt-6 pb-4`"
    >
      <div
        v-if="errorLessThanTotalPieces || errorInputNol"
        class="flex flex-row ml-8 items-center"
      >
        <img
          src="@/app/ui/assets/svg/exclamation-triangle-red.svg"
          class="w-4 max-w-none"
          alt="exclamation tiangle red"
        />
        <p class="text-red-lp-100 text-12px xxl:text-14px flex pl-1 gap-x-2">
          {{
            errorLessThanTotalPieces
              ? "Nilai koli lebih kecil dari total koli, ubah dan simpan dengan nilai yang sama"
              : "Total Koli, Nilai Koli, Dimensi, dan Berat Volume harus diiisi"
          }}
        </p>
      </div>
      <lp-button
        textColor="white"
        title="Simpan"
        fontWeight="semibold"
        color="red-lp-100"
        customClass="py-2 px-8"
        @click="onSubmitPoupDetailPieces"
      />
    </div>
  </Dialog>
</template>

<script lang="ts">
import numberOnly from "@/app/infrastructures/misc/common-library/NumberOnly";
import { CargoController } from "@/app/ui/controllers/CargoController";
import { MainAppController } from "@/app/ui/controllers/MainAppController";
import { DimensionPieces } from "@/data/payload/api/CargoApiRequest";
import { ModalMessageEntities } from "@/domain/entities/MainApp";
import { prop, Vue } from "vue-class-component";
import { getConfigDimensionDivider } from "../../modules/cargo-module";
class Props {
  formDetailPieces = prop<{ totalPieces: number; dimensionPieces: DimensionPieces[] }>({
    default: {
      totalPieces: 0,
      dimensionPieces: [
        {
          pieces: 0,
          length: 30,
          width: 20,
          height: 10,
          grossWeight: 1,
        },
      ],
    },
    type: Object,
  });
}
export default class PopupDetailKoli extends Vue.with(Props) {
  mounted() {
    if (!this.isHaveBeenSubmitDetailPieces) {
      this.formDetailPieces.dimensionPieces[0].pieces = this.formActualPieces;
    }
  }
  get showPopupDimensionPieces() {
    return CargoController.showPopupDimensionPieces;
  }

  disabledPieces = true;
  errorIndex = -1;
  errorLessThanTotalPieces = false;
  isErrorInputNol = {
    totalPieces: false,
    dimension: false,
    volumeWeight: false,
    pieces: false,
  };
  errorInputNol = false;

  get isHaveBeenSubmitDetailPieces() {
    return CargoController.isHaveBeenSubmitDetailPieces;
  }

  get totalPiecesDisplay() {
    return `${this.formDetailPieces.totalPieces} Koli`;
  }

  setDisabledPieces() {
    this.disabledPieces = !this.disabledPieces;
  }

  setErrorIndex(index: number) {
    this.errorIndex = index;
    this.errorLessThanTotalPieces = false;
    this.onResetAction();
  }

  get countPieces() {
    return this.formDetailPieces.dimensionPieces
      .map((key: any) => +key.pieces)
      .reduce((a, b) => a + b);
  }

  get errorMaxThanTotalPieces() {
    return (
      this.formDetailPieces.totalPieces < this.countPieces || isNaN(this.countPieces)
    );
  }

  numberOnly(value: string) {
    return numberOnly(value);
  }

  addPieces() {
    this.formDetailPieces.dimensionPieces.push({
      pieces: 0,
      length: 30,
      width: 20,
      height: 10,
      grossWeight: 1,
    });
    this.onResetAction();
  }

  onResetAction() {
    this.errorLessThanTotalPieces = false;
    this.errorInputNol = false;
    this.isErrorInputNol.dimension = false;
    this.isErrorInputNol.pieces = false;
    this.isErrorInputNol.totalPieces = false;
    this.isErrorInputNol.volumeWeight = false;
    CargoController.setHaveBeenSubmit(false);
  }

  removePieces(index: number) {
    if (index > -1) {
      this.formDetailPieces.dimensionPieces.splice(index, 1);
    }
    if (this.errorMaxThanTotalPieces) {
      this.errorIndex = this.formDetailPieces.dimensionPieces.length - 1;
      return;
    }
    this.onResetAction();
  }

  onCalculateVolumeWeight(index: number) {
    const divider = getConfigDimensionDivider();
    this.errorLessThanTotalPieces = false;
    const total =
      (this.formDetailPieces.dimensionPieces[index].length *
        this.formDetailPieces.dimensionPieces[index].width *
        this.formDetailPieces.dimensionPieces[index].height) /
      divider;
    const result = total < 1 ? "1" : Math.round(total).toString();
    this.formDetailPieces.dimensionPieces[index].grossWeight = +result;
    this.onResetAction();
  }

  resetPopupDetailPieces() {
    CargoController.setShowPopupDimensionPieces(false);
    if (!this.isHaveBeenSubmitDetailPieces) {
      CargoController.setFormDetailPieces({
        totalPieces: 0,
        dimensionPieces: [
          {
            pieces: 0,
            length: 30,
            width: 20,
            height: 10,
            grossWeight: 1,
          },
        ],
      });
    }
  }

  onCheckInput() {
    let result = false;
    this.isErrorInputNol.pieces = this.formDetailPieces.dimensionPieces
      .map((key: any) => +key.pieces)
      .includes(0);
    this.isErrorInputNol.dimension =
      this.formDetailPieces.dimensionPieces.map((key: any) => +key.length).includes(0) ||
      this.formDetailPieces.dimensionPieces.map((key: any) => +key.width).includes(0) ||
      this.formDetailPieces.dimensionPieces.map((key: any) => +key.height).includes(0);
    this.isErrorInputNol.volumeWeight = this.formDetailPieces.dimensionPieces
      .map((key: any) => +key.grossWeight)
      .includes(0);
    this.isErrorInputNol.totalPieces = +this.formDetailPieces.totalPieces === 0;
    Object.entries(this.isErrorInputNol).forEach(([, value]) => {
      if (value) {
        result = value;
      }
    });
    this.errorInputNol = result;
  }

  onSubmitPoupDetailPieces() {
    this.onCheckInput();
    if (this.formDetailPieces.totalPieces > this.countPieces) {
      this.errorLessThanTotalPieces = true;
      return;
    }
    if (this.errorMaxThanTotalPieces) {
      return;
    }
    if (this.errorInputNol) {
      return;
    }
    this.onChangeTotalColi(this.formDetailPieces.totalPieces);
    CargoController.setShowPopupDimensionPieces(false);
    MainAppController.showMessageModal(
      new ModalMessageEntities({
        image: "image-modal-success",
        title: "Dimensi Koli Berhasil Disimpan",
        message: "Detail dimensi koli telah berhasil disimpan",
      })
    );
    CargoController.setHaveBeenSubmit(true);
    setTimeout(() => {
      MainAppController.closeMessageModal();
    }, 1000);
  }

  get formActualPieces() {
    return CargoController.form.actualTotalSTTPieces;
  }

  onChangeTotalColi(value: number) {
    CargoController.setOnChangeTotalColi(value);
  }
}
</script>
