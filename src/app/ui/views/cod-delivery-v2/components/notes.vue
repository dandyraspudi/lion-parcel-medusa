<template>
  <div class="relative w-full flex flex-col">
    <slot name="title">
      <div class="flex flex-row my-2 items-center">
        <img
          src="@/app/ui/assets/svg/notes-reconcile.svg"
          alt="notes"
          class="w-4 h-4 mr-1"
        />
        <label for="notes" class="block text-sm font-medium text-gray-700">
          Catatan
        </label>
      </div>
    </slot>

    <textarea
      :value="notes"
      @input="onNotesChange($event.target.value)"
      :disabled="isLoading"
      :maxlength="255"
      placeholder="Masukkan catatan"
      class="w-full min-h-[80px] p-3 border border-gray-300 rounded-md resize-none focus:outline-none focus:ring-1 focus:ring-red-500 focus:border-red-500"
    ></textarea>
    <div class="absolute bottom-2 right-2 text-xs text-gray-500">
      {{ notes.length }}/255
    </div>
  </div>
</template>

<script lang="ts">
import { Options, Vue } from "vue-class-component";

@Options({
  name: "NotesInput",
  emits: ["update:notes", "save"],
  props: {
    isLoading: {
      type: Boolean,
      default: false
    },
    notes: {
      type: String,
      default: ""
    },
  }
})
export default class NotesInput extends Vue {
  onNotesChange(newValue: string): void {
    this.$emit("update:notes", newValue);
  }
}
</script>
