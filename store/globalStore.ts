import {defineStore} from "pinia";
import type {serverInfo} from "@/types/info";

export const useGlobalStore = defineStore("globalStoreId", {
    state: () => {
        return {
            showSearch: false,
            showComment: false,
            showFriendForm: false,
            showSidebar: false,
            theme: "light", // 主题状态
            siteInfo: null as serverInfo | null, // 站点信息
            welcomeHitokoto: "", // 欢迎区域的一言
            sidebarHitokoto: "", // 侧边栏的一言
        };
    },
    actions: {
        setShowSearch(showSearch: boolean) {
            this.showSearch = showSearch;
        },
        setShowComment(showComment: boolean) {
            this.showComment = showComment;
        },
        setShowFriendForm(showFriendForm: boolean) {
            this.showFriendForm = showFriendForm;
        },
        setShowSidebar(showSidebar: boolean){
            this.showSidebar = showSidebar;
        },
        setTheme(theme: string) {
            this.theme = theme;
            // 保存到localStorage
            if (process.client) {
                localStorage.setItem("theme", theme);
            }
        },
        setSiteInfo(siteInfo: serverInfo) {
            this.siteInfo = siteInfo;
        },
        setWelcomeHitokoto(hitokoto: string) {
            this.welcomeHitokoto = hitokoto;
        },
        setSidebarHitokoto(hitokoto: string) {
            this.sidebarHitokoto = hitokoto;
        },
    },
    getters: {
        siteTitle(): string {
            // 优先使用 useState 中的站点信息
            const siteInfoState = useState('siteInfo');
            if (siteInfoState.value) {
                return (siteInfoState.value as any)?.site?.title || useAppConfig().siteName;
            }
            return (this.siteInfo as any)?.site?.title || useAppConfig().siteName;
        },
        siteDescription(): string {
            // 优先使用 useState 中的站点信息
            const siteInfoState = useState('siteInfo');
            if (siteInfoState.value) {
                return (siteInfoState.value as any)?.site?.description || useAppConfig().description;
            }
            return (this.siteInfo as any)?.site?.description || useAppConfig().description;
        },
    },
})
