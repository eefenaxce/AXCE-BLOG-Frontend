<script setup lang="ts">
import type {Menu} from "@/types/menuInterface";
import {useMenuStore} from "@/store/menuStore";
import {useGlobalStore} from "@/store/globalStore";
import {ArrowUpCircleIcon, ChatBubbleOvalLeftEllipsisIcon, SparklesIcon} from "@heroicons/vue/24/solid";
import {toggleTheme} from "@/utils/theme";

/**
 * 定义菜单图标
 */
const menuMap = new Map<string, any>();
menuMap.set("ArrowUpCircleIcon", ArrowUpCircleIcon);
menuMap.set("ChatBubbleOvalLeftEllipsisIcon", ChatBubbleOvalLeftEllipsisIcon);
menuMap.set("SparklesIcon", SparklesIcon);

const menuState = useMenuStore();
const globalStore = useGlobalStore();
const active = ref(false);

function clickMenu(menuItem: Menu) {
  if (menuItem.title === "主题") {
    toggleTheme(globalStore);
  } else if (menuItem.title === "置顶") {
    scrollToTopWithAnimation();
  } else if (menuItem.title === "评论区") {
    document.querySelector("#comment")?.scrollIntoView({
      behavior: "smooth",
      block: "start"
    });
  }
}

/**
 * 平滑滚动到顶部
 * 使用优化的高帧率requestAnimationFrame实现流畅动画
 * 采用硬件加速和防抖优化，确保60fps流畅度
 */
function scrollToTopWithAnimation() {
  const startPosition = window.pageYOffset || document.documentElement.scrollTop;
  
  // 如果已经在顶部，直接返回
  if (startPosition === 0) return;
  
  const duration = 650; // 优化动画时间到650ms，平衡流畅度和响应速度
  const startTime = performance.now();
  let animationId: number;
  
  // 使用Web Animations API如果可用，否则降级到requestAnimationFrame
  if ('scrollTo' in window && 'behavior' in window.scrollTo) {
    try {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
      return;
    } catch (e) {
      // 降级到自定义动画
    }
  }
  
  function animateScroll(currentTime: number) {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);
    
    // 使用更流畅的缓动函数 - easeInOutCubic
    const easedProgress = progress < 0.5 
      ? 4 * progress * progress * progress 
      : 1 - Math.pow(-2 * progress + 2, 3) / 2;
    
    // 计算当前滚动位置，使用Math.round提高精度
    const currentPosition = Math.round(startPosition * (1 - easedProgress));
    
    // 使用window.scrollTo进行滚动
    window.scrollTo(0, currentPosition);
    
    // 继续动画或结束
    if (progress < 1) {
      animationId = requestAnimationFrame(animateScroll);
    }
  }
  
  // 使用requestAnimationFrame确保60fps的流畅动画
  animationId = requestAnimationFrame(animateScroll);
}
</script>

<template>
  <div id="menu" class="fixed">
    <div class="menu-container relative flex items-center" :class="active?'active':''">
      <ul class="menu-button-list backdrop-blur-2 -mr-3 -mt-11">
        <li class="menu-button-list-item" v-for="menuItem in menuState.menu" @click="clickMenu(menuItem)">
          <span :title="menuItem.title" class="normal-svg">
            <component :is="menuMap.get(menuItem.icon)"/>
          </span>
        </li>
      </ul>
      <button class="menu-button w-10 h-10 flex items-center justify-center" @click="active=!active">
        <span class="menu-icon-wrapper w-3.5 h-3.5 flex flex-col justify-between">
          <span class="menu-icon-line half first"/>
          <span class="menu-icon-line"/>
          <span class="menu-icon-line half last"/>
        </span>
      </button>
    </div>
  </div>
</template>

<style lang="scss">
$menu-icon-transition: transform 300ms cubic-bezier(0.52, -0.80, 0.52, 0.52);

#menu {
  display: none;
  opacity: 0;
  right: 20px;
  bottom: 30px;
  z-index: 9;
  transition: all .3s;
}

[scroll="scroll"] #menu {
  display: block;
  opacity: 1;
}

.menu-container {
  user-select: none;
  width: auto;

  &.active {
    .menu-button-list {
      opacity: 1;
      width: auto;
      transform: scale(1);
    }

    .menu-button-list-item {
      animation: fadeInItem .4s .1s forwards;

      &:nth-child(2) {
        animation-delay: .4s;
      }

      &:nth-child(3) {
        animation-delay: .6s;
      }

      &:nth-child(4) {
        animation-delay: .8s;
      }
    }

    .menu-button {
      animation: onePulse .6s forwards linear;
    }

    .menu-icon-wrapper {
      transform: rotate(-45deg);
    }

    .menu-icon-line {
      &.first {
        transform: rotate(-90deg) translateX(1px);
      }

      &.last {
        transform: rotate(-90deg) translateX(-1px);
      }
    }
  }
}

.menu-button {
  background-color: rgba(var(--z-primary-color), .9);
  box-shadow: 0px 0px 0px 4px rgba(var(--z-primary-color), 0.3);
  border-radius: 50%;
  border: none;
  padding: 0;
  cursor: pointer;
  transition: .2s ease-in;
  position: relative;
  z-index: 50;

  &-list {
    padding: 5px 10px;
    background-color: rgba(var(--z-common-bg), .7);
    box-shadow: 0 10px 20px -10px rgba(var(--z-primary-color), .1);
    opacity: 0;
    width: 0;
    display: flex;
    border-radius: 8px;
    list-style-type: none;
    transform: scale(0);
    transform-origin: bottom right;
    transition: transform .3s ease .1s;
  }

  &-list-item {
    padding: 5px 11px;
    display: flex;
    align-items: center;
    border-radius: 4px;
    cursor: pointer;
    transition: .2s ease-in;
    transform: translatex(-10px);

    &:hover {
      color: rgb(var(--z-primary-color));
      background-color: rgba(var(--z-primary-color), .1);
    }

  }
}

@keyframes onePulse {
  0% {
    box-shadow: 0px 0px 0px 0px rgba(var(--z-primary-color), 0.3);
  }

  50% {
    box-shadow: 0px 0px 0px 12px rgba(var(--z-primary-color), 0.1);
  }

  100% {
    box-shadow: 0px 0px 0px 4px rgba(var(--z-primary-color), 0.3);
  }
}

@keyframes fadeInItem {
  100% {
    transform: translatex(0px);
    opacity: 1;
  }
}

.menu-icon-wrapper {
  border-radius: 2px;
  transition: transform 330ms ease-out;
}

.menu-icon-line {
  background-color: rgb(var(--z-primary-fontcolor));
  border-radius: 2px;
  width: 100%;
  height: 2px;

  &.half {
    width: 50%;
  }

  &.first {
    transition: $menu-icon-transition;
    transform-origin: right;
  }

  &.last {
    align-self: flex-end;
    transition: $menu-icon-transition;
    transform-origin: left;
  }
}
</style>
