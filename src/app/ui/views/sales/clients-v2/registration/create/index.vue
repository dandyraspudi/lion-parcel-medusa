<template>
  <Parent v-if="getFormType === 'parent'" />
  <Branch v-if="getFormType === 'branch'" />
</template>
<script lang="ts">
import { Options, Vue } from "vue-class-component";
import Parent from "./create-parent.vue";
import Branch from "./create-branch.vue";

@Options({
  components: {
    Parent, 
    Branch
  },
})
export default class AddClientRegistration extends Vue {

  get getFormType() {
    return this.$route.meta.form;
  }
}
</script>
