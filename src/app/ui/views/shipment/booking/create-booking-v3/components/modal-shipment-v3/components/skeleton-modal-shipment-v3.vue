<template>
  <div class="grid grid-cols-2 gap-2 w-full">
    <!-- stt manual -->
    <Card
      rounded="xl"
      class="grid grid-cols-2 gap-3 p-3 col-span-2"
      :isShadow="false"
    >
      <div class="flex flex-col gap-y-2 col-span-2">
        <Skeleton width="35%" height="1.2rem" />
        <Skeleton width="100%" height="2rem" />
      </div>

      <div class="flex flex-col gap-y-2">
        <Skeleton width="35%" height="1.2rem" />
        <Skeleton width="100%" height="2rem" />
      </div>

      <div class="flex flex-col gap-y-2">
        <Skeleton width="35%" height="1.2rem" />
        <Skeleton width="100%" height="2rem" />
      </div>
    </Card>

    <!-- sender -->
    <Card
      rounded="xl"
      class="grid grid-cols-2 gap-3 p-3 col-span-2"
      :isShadow="false"
    >
      <Skeleton width="35%" height="1.5rem" class="col-span-2" />

      <div class="flex flex-col gap-y-2">
        <Skeleton width="35%" height="1.2rem" />
        <Skeleton width="100%" height="2rem" />
      </div>

      <div class="flex flex-col gap-y-2">
        <Skeleton width="35%" height="1.2rem" />
        <Skeleton width="100%" height="2rem" />
      </div>

      <div class="flex flex-col gap-y-2 col-span-2">
        <Skeleton width="35%" height="1.2rem" />
        <Skeleton width="100%" height="3.5rem" />
      </div>

      <Skeleton width="35%" height="1.2rem" class="col-span-2" />
    </Card>

    <!-- receiver -->
    <Card
      rounded="xl"
      class="grid grid-cols-2 gap-3 p-3 col-span-2"
      :isShadow="false"
    >
      <Skeleton width="35%" height="1.5rem" class="col-span-2" />

      <div class="flex flex-col gap-y-2">
        <Skeleton width="35%" height="1.2rem" />
        <Skeleton width="100%" height="2rem" />
      </div>

      <div class="flex flex-col gap-y-2">
        <Skeleton width="35%" height="1.2rem" />
        <Skeleton width="100%" height="2rem" />
      </div>

      <div class="flex flex-col gap-y-2 col-span-2">
        <Skeleton width="35%" height="1.2rem" />
        <Skeleton width="100%" height="3.5rem" />
      </div>

      <div class="flex flex-col gap-y-2">
        <Skeleton width="35%" height="1.2rem" />
        <Skeleton width="100%" height="2rem" />
      </div>

      <div class="flex flex-col gap-y-2">
        <Skeleton width="35%" height="1.2rem" />
        <Skeleton width="100%" height="2rem" />
      </div>

      <div class="flex items-center gap-x-2">
        <Skeleton width="20%" height="1.2rem" />
        <Skeleton width="20%" height="1.2rem" />
      </div>

      <Skeleton width="35%" height="1.2rem" class="col-span-2" />
    </Card>

    <!-- commodity -->
    <Card rounded="xl" class="flex flex-col gap-3 p-3" :isShadow="false">
      <Skeleton width="55%" height="1.5rem" class="col-span-2" />

      <div class="flex flex-col gap-y-2">
        <Skeleton width="35%" height="1.2rem" />
        <Skeleton width="100%" height="2rem" />
      </div>
    </Card>

    <!-- service type -->
    <Card rounded="xl" class="flex flex-col gap-3 p-3" :isShadow="false">
      <Skeleton width="55%" height="1.5rem" class="col-span-2" />

      <div class="flex flex-col gap-y-2">
        <Skeleton width="35%" height="1.2rem" />
        <Skeleton width="100%" height="2rem" />
      </div>
    </Card>

    <!-- detail pieces -->
    <Card
      rounded="xl"
      class="grid grid-cols-2 gap-3 p-3 col-span-2"
      :isShadow="false"
    >
      <Skeleton width="35%" height="1.5rem" class="col-span-2" />

      <div class="flex flex-col gap-y-2">
        <Skeleton width="35%" height="1.2rem" />
        <Skeleton width="100%" height="2rem" />
      </div>

      <div class="flex flex-col gap-y-2">
        <Skeleton width="35%" height="1.2rem" />
        <Skeleton width="100%" height="2rem" />
      </div>
    </Card>
  </div>
</template>

<script lang="ts">
import { Vue } from "vue-class-component";

export default class SkeletonModalShipmentV3 extends Vue {}
</script>

<style scoped></style>
