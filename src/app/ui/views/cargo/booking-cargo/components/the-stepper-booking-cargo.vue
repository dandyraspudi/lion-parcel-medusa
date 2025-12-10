<template>
  <div class="relative flex justify-between w-11/12">
    <div
      v-for="(step, index) of steps"
      :key="`${index}`"
      class="flex flex-col justify-center whitespace-nowrap relative w-4/12"
    >
      <!--icon-->
      <div
        @click="switchStep(index)"
        class="rounded-full z-10 cursor-pointer border font-medium text-white p-3 flex justify-center items-center mb-3"
        :class="
          `${
            index === 0
              ? 'self-start'
              : index === steps.length - 1
              ? 'self-end'
              : 'self-center'
          } ${
            progress >= index
              ? 'bg-red-lp-300 border-red-lp-300 text-white'
              : index === progress + 1
              ? 'border-red-lp-300 bg-white text-gray-lp-300'
              : 'bg-gray-lp-1000 border-white text-gray-lp-300'
          }`
        "
      >
        <div
          v-if="progress >= index"
          :style="styleIconCheck(index)"
          class="absolute bg-white w-4 rounded-full flex justify-center items-center"
        >
          <Icons class="w-4 text-green-lp-100" name="check-circle" />
        </div>
        <Icons class="w-4" :name="step.icon" />
      </div>
      <div
        :class="
          `${
            index === 0
              ? 'self-start'
              : index === steps.length - 1
              ? 'self-end'
              : 'self-center'
          } ${progress >= index ? 'font-semibold' : 'font-normal'}`
        "
      >
        {{ step.label }}
      </div>
      <!--progress-->
      <div
        v-if="index < steps.length - 1"
        class="absolute flex justify-center items-center z-0"
        :class="
          `${
            progress >= index
              ? 'bg-red-lp-300'
              : 'border-t border-dashed border-gray-lp-1300'
          }`
        "
        style="top: 1.25rem; height: 0.2rem;"
        :style="styleWidthProgress(index)"
      ></div>
    </div>
  </div>
</template>

<script lang="ts">
import { Vue, Options } from "vue-class-component";
import { CargoController } from "@/app/ui/controllers/CargoController";
import { MainAppController } from "@/app/ui/controllers/MainAppController";
import { ModalMessageEntities } from "@/domain/entities/MainApp";

@Options({
  components: {}
})
export default class TheStepperBookingCargo extends Vue {
  steps = [
    {
      icon: "plus-circle-outline",
      label: "Tambah STT"
    },
    {
      icon: "cargo-configuration",
      label: "Cari Kargo"
    },
    {
      icon: "custom-process",
      label: "Proses Kargo"
    }
  ];

  styleIconCheck(index: number) {
    if (index === 0) {
      return {
        top: "1.75rem",
        left: "1.75rem"
      };
    }
    if (index === this.steps.length - 1) {
      return {
        top: "1.75rem",
        right: "-.25rem"
      };
    }
    return {
      top: "1.75rem",
      left: "52%"
    };
  }
  styleWidthProgress(index: number) {
    if (index === 0) {
      return {
        width: "150%",
        left: "0"
      };
    }
    return {
      width: "150%",
      left: "50%"
    };
  }

  resetSomeFormBookingCargo() {
    CargoController.form.vehicleNumber = "";
    CargoController.form.cargoNumber = "";
  }
  switchStep(index: number) {
    if (this.progress > index) {
      MainAppController.showMessageModal(
        new ModalMessageEntities({
          title: "Yakin Kembali ke Halaman Sebelumnya ?",
          image: "leaving-page-illustration",
          message:
            "Anda akan mengulang proses yang sebelumnya apabila anda kembali",
          textCancel: "Ya",
          textSuccess: "Tidak",
          onClose: () => {
            MainAppController.closeMessageModal();
            CargoController.setProgressValue(index);
            this.resetSomeFormBookingCargo();
          },
          onSubmit: () => {
            MainAppController.closeMessageModal();
          }
        })
      );
    }
  }

  get progress(): number {
    return CargoController.progressValue;
  }
}
</script>
