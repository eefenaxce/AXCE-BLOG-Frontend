<script setup lang="ts">
import {EnvelopeIcon} from "@heroicons/vue/24/solid";
import { getHitokoto } from "~/api/hitokoto";
import { useGlobalStore } from "~/store/globalStore";
import type { serverInfo } from "~/types/info";

const globalStore = useGlobalStore();

const serverInfo = ref({
  avatar: '',
  name: '',
  description: '',
  github: '',
  email: ''
});

// 获取服务器信息
onMounted(async () => {
  try {
    // 优先使用全局存储中的站点信息
    const siteInfoState = useState('siteInfo');
    let info = siteInfoState.value as serverInfo | null;
    
    // 如果没有全局状态，使用全局存储中的信息
    if (!info && globalStore.siteInfo) {
      info = globalStore.siteInfo;
    }
    
    if (info && info.author) {
      serverInfo.value = {
        avatar: info.author.avatar,
        name: info.author.name,
        description: info.author.description,
        github: info.author.github,
        email: info.author.email
      };
      
      // 如果没有描述，获取一言
      if (!info.author.description) {
        // 优先使用全局存储的侧边栏一言
        if (globalStore.sidebarHitokoto) {
          serverInfo.value.description = globalStore.sidebarHitokoto;
        } else {
          // 获取新的一言并存储到全局
          const hitokotoData = await getHitokoto();
          const newHitokoto = hitokotoData.hitokoto || '';
          serverInfo.value.description = newHitokoto;
          globalStore.setSidebarHitokoto(newHitokoto);
        }
      }
    }
  } catch (error) {
    console.error('Failed to fetch server info:', error);
  }
});
</script>
<template>
  <div class="author-info w-full flex flex-col justify-center">
    <div class="author-info__avatar">
      <img class="cover" :src="serverInfo.avatar" :alt="serverInfo.name">
    </div>
    <div>
      <div class="mt-3">
        <p class="font-size-large font-semibold text-center">{{ serverInfo.name }}</p>
        <p class="font-size-small my-2 text-center">{{ serverInfo.description }}</p>
      </div>
      <div v-if="serverInfo.github || serverInfo.email" class="author-info__social flex justify-center mt-4 font-size-x-small">
        <a v-if="serverInfo.github" class="inline-flex items-center"
           :href="serverInfo.github">
          <svg viewBox="0 0 24 24" class="w-5 h-5">
            <path fill-rule="evenodd" clip-rule="evenodd" d="M12 2C6.477 2 2 6.463 2 11.97c0 4.404 2.865 8.14 6.839 9.458.5.092.682-.216.682-.48 0-.236-.008-.864-.013-1.695-2.782.602-3.369-1.337-3.369-1.337-.454-1.151-1.11-1.458-1.11-1.458-.908-.618.069-.606.069-.606 1.003.07 1.531 1.027 1.531 1.027.892 1.524 2.341 1.084 2.91.828.092-.643.35-1.083.636-1.332-2.22-.251-4.555-1.107-4.555-4.927 0-1.088.39-1.979 1.029-2.675-.103-.252-.446-1.266.098-2.638 0 0 .84-.268 2.75 1.022A9.607 9.607 0 0 1 12 6.82c.85.004 1.705.114 2.504.336 1.909-1.29 2.747-1.022 2.747-1.022.546 1.372.202 2.386.1 2.638.64.696 1.028 1.587 1.028 2.675 0 3.83-2.339 4.673-4.566 4.92.359.307.678.915.678 1.846 0 1.332-.012 2.407-.012 2.734 0 .267.18.577.688.48 3.97-1.32 6.833-5.054 6.833-9.458C22 6.463 17.522 2 12 2Z"></path>
          </svg>
          <span class="ml-1">Github</span>
        </a>
        <a v-if="serverInfo.email" class="inline-flex items-center ml-3"
           :href="'mailto:'+ serverInfo.email">
          <EnvelopeIcon class="p-[1px]"/>
          <span class="ml-1">邮件</span>
        </a>
      </div>
    </div>
  </div>
</template>
<style lang="scss">

.author-info {
  padding: 2rem 1.25rem 1.35rem;
  border-radius: 0.75rem;
  background: linear-gradient(to bottom,
      rgba(var(--z-common-bg), .3) 0%,
      rgba(var(--z-common-bg), .6) 40%,
      rgba(var(--z-common-bg)) 57%,
      rgba(var(--z-common-bg))),
  url('https://bing.img.run/uhd.php') no-repeat center;
  background-size: cover;

  &__avatar {
    width: 77px;
    height: 77px;
    overflow: hidden;
    margin: 10px auto;

    .cover {
      border-radius: 50%;
    }
  }

  &__social {

    a {
      span {
        opacity: .7;
      }

      &:hover {
        color: rgb(var(--z-primary-color));
      }
    }

    svg {
      width: 20px;
      height: 20px;
    }
  }
}
</style>
