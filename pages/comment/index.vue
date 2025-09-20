<script setup lang="ts">
import Comment from "@/components/comment/index.vue";
import { useGlobalStore } from "@/store/globalStore";

const globalStore = useGlobalStore();

useSeoMeta({
  title: `留言 | ${globalStore.siteTitle}`,
  description: `留言页 | ${globalStore.siteTitle}`,
})
</script>

<template>
  <div class="comment-content w-full h-full mobile:px-5 px-8 py-8 mt-5 rounded-lg">
    <Comment/>
  </div>
</template>
<style scoped lang="scss">
.comment-content {
  background: rgba(var(--z-common-bg), .6);
}
</style>
