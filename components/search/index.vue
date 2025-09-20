<script setup lang="ts">
import {useGlobalStore} from "@/store/globalStore";
import {useSearchStore} from "@/store/searchStore";
import {MagnifyingGlassIcon, XMarkIcon} from "@heroicons/vue/24/solid";
import {ref, watch, nextTick} from "vue";

const globalState = useGlobalStore();
const searchStore = useSearchStore();
const keyword = ref("");
const searchInput = ref<HTMLInputElement | null>(null);
const selectList = ["在标题中搜索", "在内容中搜索", "全文搜索"];

function closeSearch() {
  keyword.value = "";
  globalState.setShowSearch(false);
}

// 自动聚焦搜索框
watch(() => globalState.showSearch, (newVal) => {
  if (newVal) {
    nextTick(() => {
      searchInput.value?.focus();
    });
  }
});

function goSearch(item: string) {
  if (keyword.value) {
    if (item === "在标题中搜索") {
      searchStore.init(keyword.value, "title");
    } else if (item === "在内容中搜索") {
      searchStore.init(keyword.value, "content");
    } else if (item === "全文搜索") {
      searchStore.init(keyword.value, "all");
    }
    searchStore.setMarking(keyword.value);
    keyword.value = "";
    globalState.setShowSearch(false);
    navigateTo(`/search`);
  }
}
</script>

<template>
  <Teleport to="body">
    <Transition name="modal">
      <div class="modal-overlay fixed inset-0 bg-black bg-opacity-50 backdrop-blur-sm flex items-center justify-center z-50"
           v-if="globalState.showSearch" @click.self="closeSearch">
        <div class="modal-container bg-white dark:bg-gray-800 rounded-lg shadow-xl max-w-2xl w-full mx-4 transform transition-all"
             @click.stop>
          <div class="modal-header flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-700">
            <h3 class="text-lg font-medium text-gray-900 dark:text-gray-100">搜索</h3>
            <button @click="closeSearch" class="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors">
              <XMarkIcon class="w-6 h-6"/>
            </button>
          </div>
          
          <div class="modal-body p-6">
            <div class="search-input-container relative mb-4">
              <input 
                class="w-full pl-4 pr-10 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 placeholder-gray-500 dark:placeholder-gray-400 transition-all"
                v-model="keyword" 
                maxlength="15" 
                placeholder="输入搜索关键词..."
                @keyup.enter="goSearch('全文搜索')"
                ref="searchInput"
              />
              <MagnifyingGlassIcon class="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400"/>
            </div>
            
            <div class="search-options" v-if="keyword">
              <div class="text-sm text-gray-600 dark:text-gray-400 mb-2">选择搜索范围：</div>
              <div class="space-y-2">
                <button 
                  class="search-option-btn w-full text-left p-3 rounded-lg border border-gray-200 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 transition-all duration-200 relative group"
                  v-for="item in selectList"
                  @click="goSearch(item)"
                  :key="item"
                >
                  <div class="flex items-center justify-between">
                    <span class="text-gray-900 dark:text-gray-100">{{ item }}</span>
                    <span class="text-blue-600 dark:text-blue-400 font-medium">"{{ keyword }}"</span>
                  </div>
                  <div class="absolute bottom-0 left-0 w-0 h-0.5 bg-blue-500 group-hover:w-full transition-all duration-300"></div>
                </button>
              </div>
            </div>
            
            <div v-else class="text-center py-8 text-gray-500 dark:text-gray-400">
              <MagnifyingGlassIcon class="w-12 h-12 mx-auto mb-3 opacity-50"/>
              <p>输入关键词开始搜索</p>
            </div>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style lang="scss">
.modal-overlay {
  background-color: rgba(var(--z-common-bg), 0.8);
  backdrop-filter: blur(4px);
}

.modal-container {
  background-color: rgb(var(--z-common-bg));
  color: rgb(var(--z-fontcolor));
  box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04);
}

.modal-header {
  border-bottom-color: rgba(var(--z-fontcolor), 0.1);
}

.search-input-container input {
  background-color: rgb(var(--z-common-bg));
  color: rgb(var(--z-fontcolor));
  
  &::placeholder {
    color: rgba(var(--z-fontcolor), 0.5);
  }
}

.search-option-btn {
  background-color: rgba(var(--z-common-bg), 0.5);
  border-color: rgba(var(--z-fontcolor), 0.1);
  color: rgb(var(--z-fontcolor));
  
  &:hover {
    background-color: rgba(var(--z-primary-color), 0.1);
    border-color: rgba(var(--z-primary-color), 0.3);
  }
}

// 模态窗口动画
.modal-enter-active, .modal-leave-active {
  transition: all 0.3s ease;
}

.modal-enter-from, .modal-leave-to {
  opacity: 0;
}

.modal-enter-from .modal-container {
  transform: scale(0.9) translateY(-20px);
}

.modal-leave-to .modal-container {
  transform: scale(0.9) translateY(-20px);
}

// 响应式设计
@media (max-width: 640px) {
  .modal-container {
    margin: 1rem;
    max-width: calc(100% - 2rem);
  }
}
</style>
