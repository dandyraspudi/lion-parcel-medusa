<template>
  <div
    class="w-full h-full items-center flex flex-col mx-auto text-14px xxl:text-14px overflow-hidden"
    :class="customClass"
  >

    <img 
        v-if="isLoading"
        class="h-36 w-36 mx-auto mt-12"
        alt="loading"
        src="@/app/ui/assets/gif/genesis-loading.gif"
      />
    <img
      v-else
      :src="require(`@/app/ui/assets/svg/${icon}.svg`)"
      class="mx-auto"
      :class="customIconClass"
      :alt="icon"
    />
    <span
      v-if="customHeaderMessage"
      class="text-black-lp-300 font-semibold pt-4"
    >
      {{ customHeaderMessage }}
    </span>
    <span
      v-if="customMessage"
      :class="`text-gray-lp-600 ${customHeaderMessage ? 'py-3' : 'py-2'}`"
    >
      {{ customMessage }}
    </span>
    <LpButton
      @click="$emit('action')"
      v-if="buttonAction"
      :title="buttonTitle"
      :iconLeft="buttonIconLeft"
      :textColor="buttonTextColor"
    />
  </div>
</template>

<script lang="ts">
import { Options, Vue, prop } from "vue-class-component";
import { AccountController } from "@/app/ui/controllers/AccountController";

class Props {
  // Custom message to display as content/text
  // Default: Empty string | Type: String
  customMessage = prop<string>({
    default: "",
    type: String
  });

  // Header text/message displayed above main content
  // Default: Empty string | Type: String
  customHeaderMessage = prop<string>({
    default: "",
    type: String
  });

  // Controls whether action button is visible/functional
  // Required: No | Default: undefined | Type: Boolean
  buttonAction = prop<boolean>({
    required: false,
    type: Boolean
  });

  // Icon identifier for displaying visual feedback (default is "noData_empty" state)
  // Default: "noData_empty" | Type: String
  icon = prop<string>({
    default: "noData_empty",
    type: String
  });

  // Additional CSS classes for custom styling container
  // Default: Empty string | Type: String
  customClass = prop<string>({
    default: "",
    type: String
  });

  // Loading state indicator (shows/hides loading animation)
  // Default: false | Type: Boolean
  isLoading = prop<boolean>({
    default: false,
    type: Boolean
  });

  // Text label for the action button
  // Default: Empty string | Type: String
  buttonTitle = prop<string>({
    default: "",
    type: String
  });

  // Left-aligned icon for the action button
  // Default: Empty string | Type: String
  buttonIconLeft = prop<string>({
    default: "",
    type: String
  });

  // Custom text color for the button (hex code or CSS color value)
  // Default: Empty string | Type: String
  buttonTextColor = prop<string>({
    default: "",
    type: String
  });

  // Additional CSS classes for customizing the icon
  // Default: Empty string | Type: String
  customIconClass = prop<string>({
    default: "",
    type: String
  });
}

@Options({
  emits: ["action"],
  components: {}
})
export default class EmptyList extends Vue.with(Props) {
  get accountIForeign() {
    return AccountController.accountData.accountIsForeign;
  }
}
</script>
