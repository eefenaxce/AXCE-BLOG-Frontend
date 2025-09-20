import {defineStore} from "pinia";
import type {SiteInfo} from "@/types/infoInterface";

export const useGlobalStore = defineStore("globalStoreId", {
    state: () => {
        return {
            showSearch: false,
            showComment: false,
            showFriendForm: false,
            showSidebar: false,
            theme: "light", // 主题状态
            siteInfo: null as SiteInfo | null, // 站点信息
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
        setSiteInfo(siteInfo: SiteInfo) {
            this.siteInfo = siteInfo;
        },
    },
    getters: {
        siteTitle(): string {
            // 优先使用 useState 中的站点信息
            const siteInfoState = useState('siteInfo');
            if (siteInfoState.value) {
                return siteInfoState.value.site?.title || useAppConfig().siteName;
            }
            return this.siteInfo?.site?.title || useAppConfig().siteName;
        },
        siteDescription(): string {
            // 优先使用 useState 中的站点信息
            const siteInfoState = useState('siteInfo');
            if (siteInfoState.value) {
                return siteInfoState.value.site?.description || useAppConfig().description;
            }
            return this.siteInfo?.site?.description || useAppConfig().description;
        },
    },
})
