import featureConfig from "./feature.config";

export default defineAppConfig({
    siteName: "加载中...",
    landingImg: "https://s.ahzoo.cn/picture/22436164.png",
    footer: "©2024 - 2025",
    icp: "当然是没有备案号的啦",
    icpLink: "http://beian.miit.gov.cn",
    feature:{
        ...featureConfig
    }
})
