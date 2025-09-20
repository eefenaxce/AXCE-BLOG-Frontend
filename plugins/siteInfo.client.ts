import { getSiteInfo } from "@/api/info";
import { useGlobalStore } from "@/store/globalStore";

export default defineNuxtPlugin(async () => {
  const globalStore = useGlobalStore();
  
  // 检查服务端是否已经获取了站点信息
  const siteInfoState = useState('siteInfo');
  if (siteInfoState.value) {
    globalStore.setSiteInfo(siteInfoState.value);
    return;
  }
  
  // 如果已经有站点信息，直接返回
  if (globalStore.siteInfo) {
    return;
  }
  
  try {
    // 获取站点信息
    const siteInfo = await getSiteInfo();
    globalStore.setSiteInfo(siteInfo);
  } catch (error) {
    console.error('获取站点信息失败:', error);
  }
})