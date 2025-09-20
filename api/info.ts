import type { serverInfo } from "@/types/info";
import { useDefaultRequest } from "./request";

/**
 * 获取博客基础信息
 * @returns 博客信息对象
 */
export const getSiteInfo = async (): Promise<serverInfo> => {
  try {
    console.log("开始获取站点信息...");
    const res = await useDefaultRequest.get<serverInfo>("/server/info");
    console.log("获取站点信息成功:", res);
    return res;
  } catch (error) {
    console.log("获取站点信息失败:", error);
    return {} as serverInfo;
  }
};