import moment from "moment";
import { TranslateResult } from "vue-i18n";
import posthog from "posthog-js";

declare module "@vue/runtime-core" {
  export interface ComponentCustomProperties {
    $moment: typeof moment;
    $t: typeof TranslateResult;
    $posthog: ReturnType<typeof posthog.init>;
  }
}
