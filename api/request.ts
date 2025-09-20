import {OuOMessage} from "@ahzoo/ouo";

const BASE_URL = "http://localhost:8080";
// const BASE_URL = "/api/blog";

type MethodType = "GET" | "POST" | "PUT" | "DELETE";

// 检查是否在浏览器环境中
const isClient = typeof window !== 'undefined';

const request = async (url: string, method: MethodType, params?: any, body?: string) => {
    return useFetch(url, {
        baseURL: BASE_URL,
        method,
        credentials: "include",
        params: {...params},
        body: method === "POST" ? body : undefined,
        onRequest({request, options}) {
        },
        onRequestError({request, options, error}) {
            console.log("request error:", request, error);
            if (isClient) {
                OuOMessage.error("请求出错");
            }
        },
        onResponse({request, response, options}) {
            return response._data;
        },
        onResponseError({request, response, options}) {
            console.log("response error:", response);
            if (isClient) {
                OuOMessage.error("内容获取失败");
            }
        }
    });
};

export const useDefaultRequest = {
    get: async <T>(url: string, params?: any): Promise<T> => {
        const res = await request(url, "GET", params);
        return formatResult(res, true);
    },
    post: async <T>(url: string, body: any, params?: any): Promise<T> => {
        const res = await request(url, "POST", params, JSON.stringify(body));
        return formatResult(res, false);
    },
    getRawData: async <T>(url: string, params?: any): Promise<T> => {
        const res = await request(url, "GET", params);
        return formatResult(res, false);
    }
};

function formatResult<T>(res: any, handle: boolean): T {
    try {
        const {pending, status, data, error} = res;
        
        // 如果请求还在进行中，返回空值
        if (pending.value) {
            console.log("请求未加载完成，status:", status.value);
            return "" as T;
        }
        
        // 如果请求有错误
        if (error.value) {
            console.log("请求错误:", error.value);
            if (isClient) {
                OuOMessage.error("请求失败，请稍后重试");
            }
            return "" as T;
        }
        
        // 获取数据
        const originData = unref(data);
        
        // 检查数据是否有效
        if (!originData) {
            console.log("未获取到有效数据，originData为null");
            // 只在客户端显示错误，避免服务端渲染时出现问题
            if (isClient) {
                OuOMessage.error("未获取到有效数据");
            }
            return "" as T;
        }
        
        // 检查数据结构
        if (typeof originData !== 'object') {
            console.log("数据格式错误，期望对象类型，实际:", typeof originData);
            return "" as T;
        }
        
        // 解构数据，确保有默认值
        const {code, data: responseData, msg, timestamp} = originData;
        
        // 根据code判断请求是否成功（200表示成功）
        if (code === 200) {
            return handle ? toRaw(responseData) : toRaw(originData);
        } else {
            const errorMsg = msg || "请求失败";
            console.log("请求失败, code:", code, "msg:", errorMsg);
            if (isClient) {
                OuOMessage.error(errorMsg);
            }
            return "" as T;
        }
        
    } catch (error: any) {
        console.log("处理响应数据时出错:", error.message);
        if (isClient) {
            OuOMessage.error("数据处理失败");
        }
        return "" as T;
    }
}
