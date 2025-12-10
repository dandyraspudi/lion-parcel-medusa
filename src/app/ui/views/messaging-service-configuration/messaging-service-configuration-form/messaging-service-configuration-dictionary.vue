<template>
  <div style="width: 50vw">
    <template v-if="!loadingDictionary">
      <div class="flex gap-x-6 py-3">
        <lp-button
          v-bind="styleButton('tag_definition')"
          rounded
          compact
          custom-class="py-1 px-3"
          title="Definisi Tag"
          @click="activateTab('tag_definition')"
        />
        <lp-button
          v-bind="styleButton('tag_format')"
          rounded
          compact
          custom-class="py-1 px-3"
          title="Format Tag"
          @click="activateTab('tag_format')"
        />
      </div>
      <div class="py-3 overflow-y-auto" style="max-height: 60vh;">
        <template v-if="activeTab === 'tag_definition'">
          <div
            v-for="tagDefinition in dictionary.tagDefinition"
            :key="tagDefinition.tag"
            class="flex items-center py-3"
          >
            <chips class="w-4/12" color="gray-lp-400">
              <div class="py-2 px-2 font-semibold text-black-lp-300">
                {{ tagDefinition.tag }}
              </div>
            </chips>
            <div class="w-8/12">: {{ tagDefinition.value }}</div>
          </div>
        </template>
        <template v-if="activeTab === 'tag_format'">
          <div
            v-for="tagFormat in dictionary.tagFormat"
            :key="tagFormat.tag"
            class="flex items-center py-3"
          >
            <div class="flex w-4/12">
              <div
                class="text-black-lp-300 w-auto rounded-md border py-1 px-3 border-black-lp-300"
              >
                {{ tagFormat.tag }}
              </div>
            </div>
            <div class="w-8/12">
              {{ tagFormat.value.split(",").join(", ") }}
            </div>
          </div>
        </template>
      </div>
    </template>
    <template v-else>
      <div v-for="i in 8" :key="i" class="flex flex-row gap-x-16 py-3">
        <Skeleton width="20rem" height="2rem" />
        <Skeleton height="2rem" />
      </div>
    </template>
  </div>
</template>

<script lang="ts">
import { Options, Vue } from "vue-class-component";
import Skeleton from "@/app/ui/components/skeleton/index.vue";
import { MessageDictionary } from "@/domain/entities/MessagingServiceConfiguration";
import { MessagingServiceConfigurationController } from "@/app/ui/controllers/MessagingServiceConfigurationController";
@Options({
  components: {
    Skeleton
  }
})
export default class MessagingServiceConfigurationDictionary extends Vue {
  dictionary: MessageDictionary = new MessageDictionary();
  loadingDictionary = false;
  async mounted() {
    this.loadingDictionary = true;
    this.dictionary = await MessagingServiceConfigurationController.fetchMessageDictionary();
    this.loadingDictionary = false;
  }
  activeTab = "tag_definition";
  styleButton(tab: string) {
    if (tab === this.activeTab) {
      return {
        outline: false,
        textColor: "white"
      };
    }
    return {
      outline: true,
      textColor: "red-lp-300"
    };
  }
  activateTab(tab: string) {
    this.activeTab = tab;
  }
}
</script>
