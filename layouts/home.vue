<script setup lang="ts">
import "@/static/css/style.scss";
import _ from "lodash";
import "@ahzoo/ouo/style.css";
import "font-awesome/css/font-awesome.css";
import {setAttribute} from "@ahzoo/utils";
import {initializeTheme, watchSystemThemeChange} from "@/utils/theme";
import {useGlobalStore} from "@/store/globalStore";
import SidebarMobile from "@/components/sidebar/mobile.vue";

const {$viewport} = useNuxtApp();
const globalStore = useGlobalStore();
const show = ref(false);

function scrollHandler() {
  try {
    const landing = document.getElementById("landing");
    const column = document.getElementById("column-info");
    
    // 使用addEventListener而不是直接赋值，避免冲突
    const handleScroll = _.throttle(() => {
      // 滚动条向下
      if (window.scrollY > 30 || document.documentElement.scrollTop > 30) {
        setAttribute("scroll", "scroll");
      } else {
        // 滚动到顶部
        if (landing || column) {
          setAttribute("scroll", "primary");
        } else {
          setAttribute("scroll", "top");
        }
      }
    }, 16); // 降低到16ms（约60fps）以提高响应性
    
    window.addEventListener('scroll', handleScroll, { passive: true });
    
    // 清理函数
    onUnmounted(() => {
      window.removeEventListener('scroll', handleScroll);
    });
  } catch (e) {
    console.log(e);
  }
}

onMounted(() => {
  if (process.client) {
    show.value = true;
    // 初始化主题
    initializeTheme(globalStore);
    // 监听系统主题变化
    watchSystemThemeChange(globalStore);
    if ($viewport.isLessThan("lg")) {
      setAttribute("scroll", "scroll");
    } else {
      scrollHandler();
    }
  }
});
</script>
<template>
  <NuxtLoadingIndicator/>
  <div v-show="show" id="basic" class="font-size-medium w-full h-full flex flex-col relative">
    <div id="ahzoo" class="relative w-full overflow-y-scroll">
      <div class="w-full">
        <Header/>
      </div>
      <NuxtPage/>
      <SidebarMobile/>
      <Footer/>
    </div>
    <Menu/>
  </div>
</template>

<style lang="scss">
#basic {
  color: rgb(var(--z-fontcolor));
  transition: all .3s;
  background-image: url("/basic-bg.png");
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
}
</style>
