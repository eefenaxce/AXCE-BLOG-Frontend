/**
 * 主题管理工具
 * 用于检测浏览器主题偏好并管理主题切换
 */

import {useGlobalStore} from "@/store/globalStore";

/**
 * 检测系统主题偏好
 */
export function detectSystemTheme(): string {
  if (process.client) {
    // 检查系统主题偏好
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)');
    return prefersDark.matches ? 'dark' : 'light';
  }
  return 'light';
}

/**
 * 应用主题到DOM
 */
export function applyTheme(theme: string): void {
  if (process.client) {
    const html = document.documentElement;
    if (theme === 'dark') {
      html.setAttribute('data-theme', 'dark');
    } else {
      html.removeAttribute('data-theme');
    }
  }
}

/**
 * 获取当前主题
 */
export function getCurrentTheme(): string {
  if (process.client) {
    // 优先从localStorage获取用户手动设置的主题
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
      return savedTheme;
    }
    
    // 其次检查系统主题偏好
    return detectSystemTheme();
  }
  return 'light';
}

/**
 * 初始化主题
 * 在应用启动时调用
 * @param globalStore - 全局存储实例
 */
export function initializeTheme(globalStore: ReturnType<typeof useGlobalStore>): void {
  if (process.client) {
    const currentTheme = getCurrentTheme();
    
    // 应用主题
    applyTheme(currentTheme);
    
    // 同步到全局状态（不触发localStorage保存，因为已经保存过了）
    globalStore.theme = currentTheme;
  }
}

/**
 * 切换主题
 * @param globalStore - 全局存储实例
 */
export function toggleTheme(globalStore: ReturnType<typeof useGlobalStore>): void {
  if (process.client) {
    const currentTheme = globalStore.theme;
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';
    
    // 应用新主题
    applyTheme(newTheme);
    
    // 保存到全局状态和localStorage
    globalStore.setTheme(newTheme);
  }
}

/**
 * 监听系统主题变化
 * @param globalStore - 全局存储实例
 */
export function watchSystemThemeChange(globalStore: ReturnType<typeof useGlobalStore>): void {
  if (process.client) {
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)');
    
    prefersDark.addEventListener('change', (e) => {
      // 只有当用户没有手动设置主题时，才跟随系统主题变化
      const savedTheme = localStorage.getItem('theme');
      if (!savedTheme) {
        const newTheme = e.matches ? 'dark' : 'light';
        applyTheme(newTheme);
        // 同步到全局状态（不触发localStorage保存，因为是系统主题变化）
        globalStore.theme = newTheme;
      }
    });
  }
}