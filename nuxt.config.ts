import prismjs from "vite-plugin-prismjs";
import { defineNuxtConfig } from 'nuxt/config'

export default defineNuxtConfig({
    viewport: {
        breakpoints: {
            xs: 420,
            sm: 640,
            lg: 768
        }
    },
    app: {
        head: {
            title: "笨笨的星测o(╥﹏╥)o",
            htmlAttrs: {
                lang: "zh-CN"
            },
            meta: [
                {name: "keywords", content: "笨笨的星测o(╥﹏╥)o, 星测"},
                {name: "description", content: "笨笨的星测o(╥﹏╥)o - 一个可爱的龙龙捏"},
                {charset: "utf-8"},
                {name: "viewport", content: "width=device-width, initial-scale=1, viewport-fit=cover"}
            ],
            link: [
                {
                    rel: "stylesheet",
                    href: "https://npm.elemecdn.com/@fortawesome/fontawesome-free/css/all.min.css",
                    media: "all",
                    onload: "this.media='all'"
                }
            ]
        }
    },
    devtools: {enabled: true},
    postcss: {
        plugins: {
            tailwindcss: {},
            autoprefixer: {}
        }
    },
    modules: [
        "@pinia/nuxt",
        "nuxt-svgo",
        "nuxt-viewport",
        // "@nuxtjs/stylelint-module",
    ],
    svgo: {
        autoImportPath: "./static/svg/"
    },
    // baseUrl:,
    devServer: {
        port: 3200,
        host: "0.0.0.0"
    },
    nitro: {
        devProxy: {
            "/api": {
                target: "http://localhost:8080",
                changeOrigin: true,
                prependPath: true
            }
        }
    },
    // 代码高亮
    vite: {
        plugins: [
            prismjs({
                languages: [
                    "java",
                    "javascript",
                    "css",
                    "html",
                    "xml",
                    "yaml",
                    "shell"
                ],
                plugins: ["line-numbers", "show-language", "copy-to-clipboard"],
                theme: "tomorrow",
                css: true
            })
        ],
        server: {
            hmr: true,
            watch: {
                usePolling: true
            },
            proxy: {
                "/api": {
                    target: "http://localhost:8080",
                    changeOrigin: true,
                    rewrite: (path: string) => path.replace(/^\/api/, "")
                }
            }
        }
    }
})
