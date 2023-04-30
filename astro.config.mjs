import { defineConfig } from 'astro/config'
import sassGlobImports from 'vite-plugin-sass-glob-import'
import relativeLinks from 'astro-relative-links'

export default defineConfig({

    base:  "",
    publicDir: 'public',
    server: {
        open: true,
        host: true,
        port: 3000
    },
    vite: {
        ssr: {
            external: ["@11ty/eleventy-img"],
        },
        
        plugins: [sassGlobImports()],
        build: {
            outDir: 'dist',
            rollupOptions: {
                input: ['src/assets/js/app.js'],
                
                output: {
                    entryFileNames: `assets/js/hoisted.js`,
                    chunkFileNames:  assetInfo => {
                        // if(assetInfo.name == "app"){
                        //     return `assets/js/[name].js`
                        // }
                        return `assets/js/[name].[hash].js`
                    },
                    assetFileNames: assetInfo => {
                        let extType = assetInfo.name.split('.').pop();
                        if (/ttf|oft|eot|woff|woff2/i.test(extType)) {
                            return `assets/webfonts/[name][extname]`;
                        }
                        // if (/png|webp|avif|jpe?g|svg|gif|tiff|bmp|ico/i.test(extType)) {
                        //     return `assets/img/[name][extname]`;
                        // }
                        if (/css/i.test(extType)) {
                            return `assets/css/styles.[hash][extname]`;
                        }
                        return `assets/${extType}/[name].[hash][extname]`;
                    }
                }
            }
        }
    },
    integrations: [
        // 相対パスにしたい場合は下記を有効にする
        relativeLinks(),
    ]
});
