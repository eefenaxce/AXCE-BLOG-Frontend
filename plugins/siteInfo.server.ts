import { getSiteInfo } from "@/api/info";

export default defineNuxtPlugin(async () => {
  try {
    // 获取站点信息并存储在全局状态中
    const siteInfo = await getSiteInfo();
    
    // 使用 useState 来确保服务端和客户端状态一致
    const siteInfoState = useState('siteInfo', () => siteInfo);
    siteInfoState.value = siteInfo;
  } catch (error) {
    console.error('获取站点信息失败:', error);
  }
})