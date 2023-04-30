import { c as createAstro, a as createComponent, r as renderTemplate, b as renderSlot, d as renderHead, e as renderComponent, m as maybeRenderHead, s as spreadAttributes, u as unescapeHTML, F as Fragment } from '../astro.345bcaad.js';
import Image from '@11ty/eleventy-img';
/* empty css                         */import { createRequire } from 'module';
import { createHash } from 'crypto';
import { readFileSync, mkdir, writeFile } from 'fs';

var __freeze$1 = Object.freeze;
var __defProp$1 = Object.defineProperty;
var __template$1 = (cooked, raw) => __freeze$1(__defProp$1(cooked, "raw", { value: __freeze$1(raw || cooked.slice()) }));
var _a$1;
const $$Astro$j = createAstro();
const $$Doc = createComponent(async ($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro$j, $$props, $$slots);
  Astro2.self = $$Doc;
  const { title } = Astro2.props;
  return renderTemplate(_a$1 || (_a$1 = __template$1(['<html lang="ja">\n	<head>\n		<meta charset="UTF-8">\n        <meta name="viewport" content="width=device-width, initial-scale=1.0">\n		<title>', ' - Astro Bilerplate</title><link rel="preconnect" href="https://fonts.googleapis.com">\n        <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>\n        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=DM+Mono&family=DM+Sans:wght@400;700&DM+Mono&display=swap">        \n        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200">\n\n        \n        \n\n        <script src="https://cdn.jsdelivr.net/gh/highlightjs/cdn-release@11.5.1/build/highlight.min.js"><\/script>\n        \n        \n	', '</head>\n	<body data-barba="wrapper">\n        <div class="t-page">\n            <div class="t-sidebar">\n                <div class="t-sidebar-fixed" data-lenis-prevent>\n                    <a href="/" id="t-logo">\n                        <svg role="img" aria-label="Will Style Astro Boilerplate" width="200" height="68" viewBox="0 0 200 68" fill="none" xmlns="http://www.w3.org/2000/svg">\n                            <path d="M125.6 45.7L131.3 31.8L123.8 14.2H119.2V34.1H112.8V14.2H108.3V9H112.8V0H119.2V9H128.5L134.6 24.4L140.8 9H147.7L132.4 45.7H125.6ZM192.9 31.3C192.9 29.53 194.33 28.1 196.1 28.1C197.87 28.1 199.3 29.53 199.3 31.3C199.3 33.07 197.87 34.5 196.1 34.5C194.35 34.52 192.92 33.13 192.9 31.38C192.9 31.35 192.9 31.33 192.9 31.3ZM163.2 21.2C163.2 13.4 169 8.4 176 8.4C183 8.4 188.6 13.5 188.5 21.2C188.52 21.93 188.48 22.67 188.4 23.4H169.6C170 26.7 172.8 28.7 176.4 28.7C178.9 28.7 180.3 28.2 181.5 26.9L186.1 30.2C183.3 33.3 180.5 34.2 176 34.2C169.06 34.34 163.33 28.82 163.19 21.88C163.19 21.65 163.19 21.42 163.19 21.2H163.2ZM169.6 19.1H182.3C181.93 16 179.21 13.73 176.1 13.9C172.7 13.9 170.1 15.8 169.6 19.1ZM151.3 34.2V0.1H157.8V34.2H151.3ZM68.4 34.2V0.1H74.9V34.2H68.4ZM54.1 34.2V0.1H60.6V34.2H54.1ZM40.2 34.2V11.2H46.6V34.2H40.2ZM22.3 34.2L17.3 18.5L12.3 34.2H7.2L0 11.2H5.1L9.8 25.7L14.4 11.2H20.1L24.8 26L29.4 11.2H34.6L27.3 34.2H22.3ZM85.9 25.9H91.8C92 27.7 94 29.1 96.3 29C98.1 29 99.5 28 99.5 26.6C99.6 25.3 98.7 24.7 96.9 24.3L93.6 23.5C87.4 21.8 86.8 18.9 86.8 16.1C86.8 12.2 90.9 8.9 95.7 8.9C100.2 8.9 104.9 11 105.1 16.5H99.1C99 14.7 97.2 14 95.8 14C94.2 14 92.7 14.6 92.7 16.4C92.7 17.4 93.8 18 95.2 18.4L99.2 19.4C104.8 20.9 105.5 24.8 105.5 26.5C105.5 31.5 100.6 34 95.6 34C90.9 34 86 31.1 85.9 25.9ZM40.2 3.3C40.2 1.53 41.63 0.1 43.4 0.1C45.17 0.1 46.6 1.53 46.6 3.3C46.6 5.07 45.17 6.5 43.4 6.5C41.63 6.5 40.2 5.07 40.2 3.3ZM3.89 64.1L8.28 52.2H10.25L14.6 64.1H12.7L11.68 61.19H6.82L5.8 64.1H3.9H3.89ZM7.32 59.77H11.16L9.24 54.35L7.32 59.77ZM21.26 64.31C20.19 64.31 19.32 64.05 18.63 63.53C17.94 63.01 17.54 62.32 17.44 61.46H19.26C19.35 61.85 19.57 62.18 19.91 62.46C20.25 62.74 20.7 62.88 21.25 62.88C21.8 62.88 22.19 62.77 22.44 62.54C22.69 62.31 22.81 62.05 22.81 61.76C22.81 61.33 22.64 61.04 22.29 60.88C21.94 60.73 21.47 60.59 20.85 60.46C20.37 60.36 19.9 60.22 19.43 60.05C18.96 59.88 18.57 59.64 18.26 59.33C17.95 59.02 17.79 58.6 17.79 58.06C17.79 57.32 18.07 56.71 18.64 56.22C19.21 55.73 20 55.48 21.02 55.48C21.96 55.48 22.72 55.71 23.31 56.16C23.89 56.61 24.24 57.25 24.34 58.08H22.61C22.55 57.72 22.39 57.43 22.11 57.23C21.83 57.03 21.46 56.92 21 56.92C20.54 56.92 20.2 57.01 19.95 57.2C19.7 57.39 19.58 57.63 19.58 57.92C19.58 58.21 19.75 58.45 20.1 58.62C20.45 58.79 20.9 58.94 21.47 59.08C22.04 59.2 22.56 59.35 23.04 59.51C23.52 59.68 23.91 59.92 24.2 60.23C24.49 60.55 24.64 61.01 24.64 61.62C24.65 62.39 24.35 63.03 23.75 63.54C23.14 64.05 22.32 64.3 21.28 64.3L21.26 64.31ZM31.51 64.11C30.68 64.11 30.03 63.91 29.54 63.51C29.05 63.11 28.81 62.39 28.81 61.36V57.19H27.36V55.68H28.81L29.03 53.54H30.61V55.68H32.99V57.19H30.61V61.36C30.61 61.82 30.71 62.15 30.91 62.32C31.11 62.5 31.45 62.58 31.94 62.58H32.91V64.11H31.52H31.51ZM36.54 64.11V55.68H38.15L38.3 57.28C38.59 56.73 39.01 56.29 39.53 55.96C40.06 55.64 40.69 55.48 41.44 55.48V57.37H40.95C40.45 57.37 40.01 57.45 39.62 57.62C39.23 57.79 38.92 58.06 38.68 58.45C38.45 58.84 38.33 59.38 38.33 60.07V64.12H36.53L36.54 64.11ZM48.41 64.31C47.61 64.31 46.88 64.13 46.24 63.76C45.6 63.39 45.09 62.88 44.72 62.21C44.35 61.54 44.16 60.77 44.16 59.89C44.16 59.01 44.35 58.23 44.73 57.57C45.11 56.91 45.62 56.39 46.27 56.02C46.92 55.65 47.64 55.47 48.43 55.47C49.22 55.47 49.96 55.65 50.6 56.02C51.24 56.39 51.75 56.9 52.13 57.57C52.51 58.24 52.7 59.01 52.7 59.89C52.7 60.77 52.51 61.55 52.13 62.21C51.75 62.87 51.24 63.39 50.59 63.76C49.94 64.13 49.22 64.31 48.41 64.31ZM48.41 62.76C48.84 62.76 49.24 62.65 49.61 62.44C49.98 62.23 50.28 61.9 50.5 61.48C50.73 61.06 50.84 60.53 50.84 59.89C50.84 59.25 50.73 58.72 50.51 58.3C50.29 57.88 49.99 57.55 49.63 57.34C49.26 57.12 48.86 57.02 48.43 57.02C48 57.02 47.6 57.13 47.23 57.34C46.86 57.55 46.56 57.88 46.34 58.3C46.12 58.72 46 59.26 46 59.89C46 60.52 46.11 61.05 46.34 61.48C46.57 61.91 46.86 62.23 47.22 62.44C47.58 62.66 47.98 62.76 48.41 62.76ZM62.4 64.1V52.2H66.89C68.13 52.2 69.06 52.49 69.7 53.07C70.34 53.65 70.65 54.37 70.65 55.25C70.65 56.01 70.45 56.61 70.04 57.06C69.63 57.51 69.14 57.81 68.56 57.97C69.01 58.06 69.42 58.24 69.78 58.51C70.14 58.78 70.42 59.12 70.62 59.53C70.82 59.94 70.93 60.38 70.93 60.86C70.93 61.47 70.78 62.03 70.48 62.52C70.18 63.01 69.74 63.4 69.16 63.69C68.58 63.98 67.87 64.11 67.04 64.11H62.42L62.4 64.1ZM64.2 57.3H66.67C67.36 57.3 67.89 57.14 68.25 56.82C68.61 56.5 68.79 56.05 68.79 55.49C68.79 54.93 68.61 54.49 68.25 54.16C67.89 53.83 67.35 53.67 66.63 53.67H64.2V57.31V57.3ZM64.2 62.62H66.78C67.51 62.62 68.07 62.45 68.47 62.11C68.87 61.77 69.07 61.29 69.07 60.68C69.07 60.07 68.86 59.58 68.44 59.23C68.02 58.87 67.45 58.69 66.74 58.69H64.19V62.62H64.2ZM78.46 64.3C77.66 64.3 76.93 64.12 76.29 63.75C75.65 63.38 75.14 62.87 74.77 62.2C74.4 61.53 74.21 60.76 74.21 59.88C74.21 59 74.4 58.22 74.78 57.56C75.16 56.9 75.67 56.38 76.32 56.01C76.97 55.64 77.69 55.46 78.48 55.46C79.27 55.46 80.01 55.64 80.65 56.01C81.29 56.38 81.8 56.89 82.18 57.56C82.56 58.23 82.75 59 82.75 59.88C82.75 60.76 82.56 61.54 82.18 62.2C81.8 62.86 81.29 63.38 80.64 63.75C79.99 64.12 79.27 64.3 78.46 64.3ZM78.46 62.75C78.89 62.75 79.29 62.64 79.66 62.43C80.03 62.22 80.33 61.89 80.55 61.47C80.78 61.05 80.89 60.52 80.89 59.88C80.89 59.24 80.78 58.71 80.56 58.29C80.34 57.87 80.04 57.54 79.68 57.33C79.31 57.11 78.91 57.01 78.48 57.01C78.05 57.01 77.65 57.12 77.28 57.33C76.91 57.54 76.61 57.87 76.39 58.29C76.17 58.71 76.05 59.25 76.05 59.88C76.05 60.51 76.16 61.04 76.39 61.47C76.62 61.9 76.91 62.22 77.27 62.43C77.63 62.65 78.03 62.75 78.46 62.75ZM87.42 54.06C87.08 54.06 86.8 53.96 86.58 53.75C86.36 53.54 86.25 53.28 86.25 52.96C86.25 52.64 86.36 52.38 86.58 52.17C86.8 51.96 87.08 51.86 87.42 51.86C87.76 51.86 88.04 51.97 88.26 52.17C88.48 52.38 88.59 52.64 88.59 52.96C88.59 53.28 88.48 53.54 88.26 53.75C88.04 53.96 87.76 54.06 87.42 54.06ZM86.52 64.09V55.66H88.32V64.09H86.52ZM92.4 64.09V51.85H94.2V64.09H92.4ZM102.12 64.29C101.29 64.29 100.56 64.11 99.92 63.74C99.28 63.37 98.78 62.86 98.42 62.2C98.06 61.54 97.88 60.78 97.88 59.91C97.88 59.04 98.06 58.25 98.42 57.58C98.78 56.91 99.28 56.39 99.92 56.02C100.56 55.65 101.31 55.46 102.15 55.46C102.99 55.46 103.7 55.64 104.31 56.01C104.92 56.38 105.4 56.87 105.74 57.48C106.08 58.09 106.25 58.77 106.25 59.5C106.25 59.61 106.25 59.74 106.25 59.87C106.25 60 106.23 60.15 106.22 60.3H99.66C99.72 61.12 99.99 61.74 100.47 62.16C100.95 62.58 101.51 62.8 102.14 62.8C102.65 62.8 103.08 62.68 103.42 62.45C103.76 62.22 104.02 61.9 104.19 61.51H105.99C105.76 62.3 105.31 62.97 104.64 63.5C103.96 64.03 103.13 64.3 102.13 64.3L102.12 64.29ZM102.12 56.93C101.52 56.93 100.99 57.11 100.52 57.47C100.06 57.83 99.77 58.36 99.67 59.08H104.43C104.4 58.42 104.16 57.9 103.73 57.52C103.3 57.14 102.76 56.94 102.11 56.94L102.12 56.93ZM109.8 64.09V55.66H111.42L111.57 57.26C111.86 56.71 112.28 56.27 112.8 55.94C113.33 55.62 113.96 55.46 114.71 55.46V57.35H114.22C113.72 57.35 113.28 57.43 112.89 57.6C112.5 57.77 112.19 58.04 111.95 58.43C111.72 58.82 111.6 59.36 111.6 60.05V64.1H109.8V64.09ZM117.96 67.83V55.66H119.58L119.77 56.97C120.04 56.57 120.42 56.22 120.89 55.92C121.37 55.61 121.98 55.46 122.73 55.46C123.55 55.46 124.27 55.65 124.89 56.04C125.51 56.42 126 56.95 126.36 57.62C126.72 58.29 126.9 59.05 126.9 59.9C126.9 60.75 126.72 61.51 126.36 62.17C126 62.83 125.51 63.35 124.89 63.73C124.27 64.11 123.54 64.3 122.71 64.3C122.05 64.3 121.47 64.17 120.97 63.91C120.47 63.65 120.07 63.28 119.77 62.8V67.83H117.97H117.96ZM122.4 62.73C123.17 62.73 123.81 62.47 124.3 61.94C124.8 61.41 125.05 60.72 125.05 59.87C125.05 59.31 124.94 58.82 124.71 58.39C124.48 57.96 124.17 57.62 123.78 57.38C123.38 57.14 122.92 57.01 122.4 57.01C121.63 57.01 121 57.28 120.5 57.81C120.01 58.34 119.76 59.03 119.76 59.87C119.76 60.71 120.01 61.41 120.5 61.94C120.99 62.47 121.62 62.73 122.4 62.73ZM130.54 64.09V51.85H132.34V64.09H130.54ZM139.18 64.29C138.47 64.29 137.88 64.17 137.41 63.93C136.95 63.69 136.6 63.38 136.37 62.99C136.14 62.6 136.03 62.17 136.03 61.71C136.03 60.89 136.35 60.25 136.98 59.77C137.61 59.29 138.52 59.06 139.7 59.06H141.91V58.91C141.91 58.25 141.73 57.76 141.37 57.43C141.01 57.1 140.55 56.94 139.98 56.94C139.48 56.94 139.05 57.06 138.68 57.31C138.31 57.55 138.09 57.91 138.01 58.39H136.21C136.27 57.78 136.47 57.25 136.83 56.82C137.19 56.38 137.64 56.05 138.19 55.82C138.74 55.59 139.34 55.47 140 55.47C141.18 55.47 142.09 55.78 142.74 56.4C143.39 57.02 143.71 57.86 143.71 58.93V64.11H142.15L142 62.66C141.76 63.12 141.42 63.52 140.96 63.83C140.51 64.15 139.91 64.31 139.17 64.31L139.18 64.29ZM139.54 62.83C140.03 62.83 140.44 62.71 140.77 62.48C141.1 62.25 141.36 61.94 141.55 61.55C141.74 61.17 141.85 60.74 141.9 60.28H139.89C139.18 60.28 138.67 60.4 138.37 60.65C138.07 60.9 137.92 61.21 137.92 61.58C137.92 61.95 138.06 62.27 138.35 62.49C138.64 62.71 139.03 62.82 139.53 62.82L139.54 62.83ZM150.9 64.09C150.07 64.09 149.42 63.89 148.93 63.49C148.44 63.09 148.2 62.37 148.2 61.34V57.17H146.76V55.66H148.2L148.42 53.52H150V55.66H152.38V57.17H150V61.34C150 61.8 150.1 62.13 150.3 62.3C150.5 62.48 150.84 62.56 151.33 62.56H152.3V64.09H150.91H150.9ZM159.66 64.29C158.83 64.29 158.1 64.11 157.46 63.74C156.82 63.37 156.32 62.86 155.96 62.2C155.6 61.54 155.42 60.78 155.42 59.91C155.42 59.04 155.6 58.25 155.96 57.58C156.32 56.91 156.82 56.39 157.46 56.02C158.1 55.65 158.85 55.46 159.7 55.46C160.55 55.46 161.25 55.64 161.86 56.01C162.47 56.38 162.95 56.87 163.29 57.48C163.63 58.09 163.8 58.77 163.8 59.5C163.8 59.61 163.8 59.74 163.8 59.87C163.8 60 163.79 60.15 163.77 60.3H157.21C157.27 61.12 157.54 61.74 158.02 62.16C158.5 62.58 159.06 62.8 159.69 62.8C160.2 62.8 160.63 62.68 160.97 62.45C161.31 62.22 161.57 61.9 161.74 61.51H163.54C163.31 62.3 162.86 62.97 162.19 63.5C161.52 64.03 160.68 64.3 159.68 64.3L159.66 64.29ZM159.66 56.93C159.06 56.93 158.53 57.11 158.06 57.47C157.6 57.83 157.31 58.36 157.21 59.08H161.97C161.94 58.42 161.7 57.9 161.27 57.52C160.84 57.14 160.3 56.94 159.65 56.94L159.66 56.93Z" fill="#242631"></path>\n                        </svg>                                    \n                    </a>\n                    <h3 class="t-side__heading">Getting started</h3>\n                    <ul class="t-side__nav">\n                        <li><a href="/overview/">Overview</a></li>\n                        <li><a href="/config/">Config</a></li>\n                        <li><a href="/variables">Variables</a></li>\n                        <li><a href="/fontsize/">FontSize</a></li>\n                        <li><a href="/easing/">Easing</a></li>\n                        <li><a href="/icons/">Icons</a></li>\n                        <li><a href="/accessibility/">Accessibility</a></li>\n                    </ul>\n                    <h3 class="t-side__heading">Layout</h3>\n                    <ul class="t-side__nav">\n                        <li><a href="/breakpoints/">Breakpoints</a></li>\n                        <li><a href="/grid/">Grid System</a></li>\n                        <li><a href="/container/">Container</a></li>\n                    </ul>\n\n                    <h3 class="t-side__heading">Content</h3>\n                    <ul class="t-side__nav">\n                        <li><a href="/image/">Image</a></li>\n                        <li><a href="/table/">Table</a></li>\n                        <li><a href="/list/">List</a></li>\n                        <li><a href="/form/">Form</a></li>\n                    </ul>\n                    \n                    <h3 class="t-side__heading">Components</h3>\n                    <ul class="t-side__nav">\n                        <li><a href="/pagination/">Pagination</a></li>\n                        <li><a href="/breadcrumb/">Breadcrumb</a></li>\n                        <li><a href="/drawer/">Drawer</a></li>\n                        <li><a href="/tab/">Tab</a></li>\n                        <li><a href="/accordion/">Accordion</a></li>\n                        <li><a href="/dropdown/">Dropdown</a></li>\n                    </ul>\n        \n                    <h3 class="t-side__heading">Utility</h3>\n                    <ul class="t-side__nav">\n                        <li><a href="/flexbox/">Flexbox</a></li>\n                        <li><a href="/text/">Text</a></li>\n                        <li><a href="/hide/">Hide</a></li>\n                        <li><a href="/spacing/">Spacing</a></li>\n                    </ul>\n\n                    <h3 class="t-side__heading">WP</h3>\n                    <ul class="t-side__nav">\n                        <li><a href="/wp-blocks/">WP Blocks</a></li>\n                        <li><a href="/mw-form/">MW Form</a></li>\n                    </ul>\n    \n                    <h3 class="t-side__heading">Libraries</h3>\n                    <ul class="t-side__nav">\n                        <!-- <li><a href="/barba/">Barba</a></li>\n                        <li><a href="/scroll-trigger/">ScrollTrigger</a></li>\n                        <li><a href="/smooth-scrolll/">SmoothScrolll</a></li>\n                        <li><a href="/micro-modal/">MicroModal</a></li>\n                        <li><a href="/new-window/">NewWindow</a></li>\n                        <li><a href="/date-picker/">DatePicker</a></li>\n                        <li><a href="/lightbox/">Lightbox</a></li> -->\n                    </ul>\n    \n                    <ul class="t-side__nav">\n                        <li><a href="/playground/">Playground</a></li>\n                    </ul>\n                    <p class="t-copy">\n                        <small>\xA9<span data-copyright-year="2022"></span> Will Style Inc.</small><br>\n                        <small>Ver </small>\n                    </p>\n                </div>\n            </div> \n            <div class="t-main" data-barba="container" data-barba-namespace="loading-disabled">\n                <div class="container pb-40">\n                    ', "\n                </div>\n            </div>\n        </div>\n	</body></html>"])), title, renderHead($$result), renderSlot($$result, $$slots["default"]));
}, "/Users/mineo/Workspace/CODE/A/astro-demo/src/layouts/Doc.astro");

const $$Astro$i = createAstro();
const $$Index = createComponent(async ($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro$i, $$props, $$slots);
  Astro2.self = $$Index;
  return renderTemplate`${renderComponent($$result, "Layout", $$Doc, { "title": "Welcome to Astro." }, { "default": ($$result2) => renderTemplate`
${maybeRenderHead($$result2)}<h1 class="t-page__title">Breakpoints</h1>

<section class="t-section">
    <h3 class="t-section__heading">Overview</h3>
    <p>
        Breakpointのデフォルトは以下の表の通りです。
    </p>
    
    <table class="t-table">
        <thead>
            <tr>
                <th>Breakpoint</th>
                <th>Class infix</th>
                <th>Dimensions</th>
            </tr>
        </thead>
        <tbody>
            <tr>
                <td>Extra extra small</td>
                <td><code>xxs</code></td>
                <td><span class="em">≥375px</span></td>
            </tr>
            <tr>
                <td>Extra small</td>
                <td><code>xs</code></td>
                <td><span class="em">≥414px</span></td>
            </tr>
            <tr>
                <td>Small</td>
                <td><code>sm</code></td>
                <td><span class="em">≥576px</span></td>
            </tr>
            <tr>
                <td>Medium</td>
                <td><code>md</code></td>
                <td><span class="em">≥768px</span></td>
            </tr>
            <tr>
                <td>Large</td>
                <td><code>lg</code></td>
                <td><span class="em">≥992px</span></td>
            </tr>
            <tr>
                <td>Extra large</td>
                <td><code>xl</code></td>
                <td><span class="em">≥1200px</span></td>
            </tr>
            <tr>
                <td>Extra extra large</td>
                <td><code>xxl</code></td>
                <td><span class="em">≥1400px</span></td>
            </tr>
        </tbody>
    </table>

</section>
<section class="t-section">
    <h3 class="t-section__heading">Variables</h3>
    <p>細かく変更したい場合は <span class="em">src/scss/Boilerplate/global/variables.scss</span> の値を変更してください。</p>
<pre class="code"><code class="SCSS">// src/scss/Boilerplate/global/variables.scss
$grid-breakpoints: (
    min: 0,
    xxs: 375px,
    xs:  414px,
    sm:  576px,
    md:  768px,
    lg:  992px,
    xl:  1200px,
    xxl: 1400px
);</code></pre>
</section>

<section class="t-section">
    <h3 class="t-section__heading">Mixin</h3>
    <p>メディアクエリのmixinを使用する場合は下記のようにします。</p>

<h4 class="t-section__heading-4 mb-0">Min</h4>
<p class="my-0">Breakpoint以上に適用させたい場合</p>
<pre class="code"><code class="SCSS">// ※mixinや変数の使用にはファイルの先頭に下記が必須です
&#064;use "../global" as *;

.foo&#123;
    &#064;include media-min(lg)&#123;
        ...
    &#125;
&#125;

// 992px以上に適用
&#064;media(min-width:992px)&#123;
    .foo&#123;
        ...
    &#125;
&#125;
</code></pre>

<h4 class="t-section__heading-4 mb-0">Max</h4>
<p class="my-0">Breakpoint以下に適用させたい場合</p>
<pre class="code"><code class="SCSS">&#064;use "../global" as *;

.foo&#123;
    &#064;include media-max(lg)&#123;
        ...
    &#125;
&#125;

// 991px以下に適用
&#064;media(max-width:991.98px)&#123;
    .foo&#123;
        ...
    &#125;
&#125;
</code></pre>

<h4 class="t-section__heading-4 mb-0">Only</h4>
<p class="my-0">Breakpointのときだけに適用させたい場合</p>
<pre class="code"><code class="SCSS">&#064;use "../global" as *;

.foo&#123;
    &#064;include media-only(md)&#123;
        ...
    &#125;
&#125;

// 768px〜991pxまでの間に適用
&#064;media(min-width: 768px) and (max-width: 991.98px) &#123;
    .foo&#123;
        ...
    &#125;
&#125;
</code></pre>

<h4 class="t-section__heading-4 mb-0">Between</h4>
<p class="my-0">指定したBreakpointの間だけに適用させたい場合</p>
<pre class="code"><code class="SCSS">&#064;use "../global" as *;

.foo&#123;
    &#064;include media-between(md, xl)&#123;
        ...
    &#125;
&#125;

// 768px〜1199pxまでの間に適用
&#064;media (min-width: 768px) and (max-width: 1199.98px) &#123;
    .foo&#123;
        ...
    &#125;
&#125;
</code></pre>
</section>


` })}`;
}, "/Users/mineo/Workspace/CODE/A/astro-demo/src/pages/index.astro");

const $$file$g = "/Users/mineo/Workspace/CODE/A/astro-demo/src/pages/index.astro";
const $$url$g = "";

const _page0 = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
    __proto__: null,
    default: $$Index,
    file: $$file$g,
    url: $$url$g
}, Symbol.toStringTag, { value: 'Module' }));

const $$Astro$h = createAstro();
const $$Breakpoints = createComponent(async ($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro$h, $$props, $$slots);
  Astro2.self = $$Breakpoints;
  return renderTemplate`${renderComponent($$result, "Layout", $$Doc, { "title": "Breakpoints" }, { "default": ($$result2) => renderTemplate`
${maybeRenderHead($$result2)}<h1 class="t-page__title">Breakpoints</h1>

<section class="t-section">
    <h3 class="t-section__heading">Overview</h3>
    <p>
        Breakpointのデフォルトは以下の表の通りです。
    </p>
    
    <table class="t-table">
        <thead>
            <tr>
                <th>Breakpoint</th>
                <th>Class infix</th>
                <th>Dimensions</th>
            </tr>
        </thead>
        <tbody>
            <tr>
                <td>Extra small</td>
                <td><code>xs</code></td>
                <td><span class="em">≥414px</span></td>
            </tr>
            <tr>
                <td>Small</td>
                <td><code>sm</code></td>
                <td><span class="em">≥576px</span></td>
            </tr>
            <tr>
                <td>Medium</td>
                <td><code>md</code></td>
                <td><span class="em">≥768px</span></td>
            </tr>
            <tr>
                <td>Large</td>
                <td><code>lg</code></td>
                <td><span class="em">≥1024px</span></td>
            </tr>
            <tr>
                <td>Extra large</td>
                <td><code>xl</code></td>
                <td><span class="em">≥1280px</span></td>
            </tr>
            <tr>
                <td>2 Extra large</td>
                <td><code>2xl</code></td>
                <td><span class="em">≥1400px</span></td>
            </tr>
            <tr>
                <td>3 Extra large</td>
                <td><code>3xl</code></td>
                <td><span class="em">≥1600px</span></td>
            </tr>
        </tbody>
    </table>

</section>
<section class="t-section">
    <h3 class="t-section__heading">Variables</h3>
    <p>細かく変更したい場合は <span class="em">src/assets/scss/global/_variables.scss</span> の値を変更してください。</p>
<pre class="code language-SCSS" data-file-path="src/assets/scss/global/_variables.scss"><code class="SCSS">$grid-breakpoints: (
    'min': 0,
    'xs': 414px,
    'sm': 576px,
    'md': 768px,
    'lg': 1024px,
    'xl': 1280px,
    '2xl': 1400px,
    '3xl': 1600px
);</code></pre>
</section>

<section class="t-section">
    <h3 class="t-section__heading">Mixins</h3>
    <p>メディアクエリのmixinを使用する場合は下記のようにします。</p>

<h4 class="t-section__title">Min</h4>
<p class="mt-10">Breakpoint以上に適用させたい場合</p>
<pre class="code"><code class="SCSS">// ※mixinや変数の使用にはファイルの先頭に下記が必須です
&#064;use "../global" as *;

.foo&#123;
    &#064;include mq-up(lg)&#123;
        ...
    &#125;
&#125;

// 1024px以上に適用
&#064;media(min-width:1024px)&#123;
    .foo&#123;
        ...
    &#125;
&#125;
</code></pre>

<h4 class="t-section__title">Max</h4>
<p class="mt-10">Breakpoint以下に適用させたい場合</p>
<pre class="code"><code class="SCSS">.foo&#123;
    &#064;include mq-max(lg)&#123;
        ...
    &#125;
&#125;

// 1023.98px以下に適用
&#064;media(max-width:1023.98px)&#123;
    .foo&#123;
        ...
    &#125;
&#125;
</code></pre>

<h4 class="t-section__title">Only</h4>
<p class="mt-10">Breakpointのときだけに適用させたい場合</p>
<pre class="code"><code class="SCSS">.foo&#123;
    &#064;include mq-only(md)&#123;
        ...
    &#125;
&#125;

// 768px〜1023.98pxまでの間に適用
&#064;media(min-width: 768px) and (max-width: 1023.98px) &#123;
    .foo&#123;
        ...
    &#125;
&#125;
</code></pre>

<h4 class="t-section__title">Between</h4>
<p class="mt-10">指定したBreakpointの間だけに適用させたい場合</p>
<pre class="code"><code class="SCSS">.foo&#123;
    &#064;include mq-between(md, xl)&#123;
        ...
    &#125;
&#125;

// 768px〜1279.98pxまでの間に適用
&#064;media (min-width: 768px) and (max-width: 1279.98px) &#123;
    .foo&#123;
        ...
    &#125;
&#125;
</code></pre>
</section>


` })}`;
}, "/Users/mineo/Workspace/CODE/A/astro-demo/src/pages/breakpoints.astro");

const $$file$f = "/Users/mineo/Workspace/CODE/A/astro-demo/src/pages/breakpoints.astro";
const $$url$f = "/breakpoints";

const _page1 = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
    __proto__: null,
    default: $$Breakpoints,
    file: $$file$f,
    url: $$url$f
}, Symbol.toStringTag, { value: 'Module' }));

const $$Astro$g = createAstro();
const $$Breadcrumb = createComponent(async ($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro$g, $$props, $$slots);
  Astro2.self = $$Breadcrumb;
  return renderTemplate`${renderComponent($$result, "Layout", $$Doc, { "title": "Breadcrumb" }, { "default": ($$result2) => renderTemplate`
${maybeRenderHead($$result2)}<h1 class="t-page__title">Breadcrumb</h1>

<section class="t-section">
    <h3 class="t-section__heading">Config</h3>
    <p><span class="em">src/scss/global/config.scss</span>ファイルでパンくずリストを使用するかどうかを設定可能です。</p>
<pre class="code"><code class="SCSS">// src/scss/global/config.scss
$enable-breadcrumb:true;</code></pre>
</section>


<section class="t-section">
    <h3 class="t-section__heading">Usage</h3>
    <nav aria-label="breadcrumb">
        <ol class="c-breadcrumb">
            <li class="c-breadcrumb-item"><a href="#">Home</a></li>
            <li class="c-breadcrumb-item">Library</li>
            <li class="c-breadcrumb-item" aria-current="page">Single</li>
        </ol>
    </nav>
<pre class="code"><code class="html">&lt;nav aria-label=&quot;breadcrumb&quot;&gt;
    &lt;ol class=&quot;c-breadcrumb&quot;&gt;
        &lt;li class=&quot;c-breadcrumb-item&quot;&gt;&lt;a href=&quot;#&quot;&gt;Home&lt;/a&gt;&lt;/li&gt;
        &lt;li class=&quot;c-breadcrumb-item&quot;&gt;Library&lt;/li&gt;
        &lt;li class=&quot;c-breadcrumb-item&quot; aria-current=&quot;page&quot;&gt;Single&lt;/li&gt;
    &lt;/ol&gt;
&lt;/nav&gt;</code></pre>
</section>

<section class="t-section">
    <h3 class="t-section__heading">Variables</h3>
    
    <p>
        下記のように変数を上書きし、拡張させることも可能です。
    </p>
    
    <pre class="code"><code class="SCSS">.c-breadcrumb__ex&#123;
    --breadcrumb-justify-content:flex-end;
    --breadcrumb-padding-x: .4rem;
    --breadcrumb-padding-y: .4rem;
    --breadcrumb-bg: #f5faff;
    --breadcrumb-border-radius: 3px;
    --breadcrumb-divider: "-";
&#125;
</code></pre>

<pre class="code"><code class="html">&lt;nav aria-label=&quot;breadcrumb&quot;&gt;
    &lt;ol class=&quot;c-breadcrumb c-breadcrumb__ex&quot;&gt;
        &lt;li class=&quot;c-breadcrumb-item&quot;&gt;&lt;a href=&quot;#&quot;&gt;Home&lt;/a&gt;&lt;/li&gt;
        &lt;li class=&quot;c-breadcrumb-item&quot;&gt;Library&lt;/li&gt;
        &lt;li class=&quot;c-breadcrumb-item&quot; aria-current=&quot;page&quot;&gt;Single&lt;/li&gt;
    &lt;/ol&gt;
&lt;/nav&gt;</code></pre>

<nav aria-label="breadcrumb">
    <ol class="c-breadcrumb c-breadcrumb__ex" style="
    --breadcrumb-justify-content:flex-end;
    --breadcrumb-padding-x: .4rem;
    --breadcrumb-padding-y: .4rem;
    --breadcrumb-bg: #f5faff;
    --breadcrumb-border-radius: 3px;
    --breadcrumb-divider: '-';
">
        <li class="c-breadcrumb-item"><a href="/accordion">Home</a></li>
        <li class="c-breadcrumb-item">Library</li>
        <li class="c-breadcrumb-item" aria-current="page">Single</li>
    </ol>
</nav>
<p>
    <span class="em">src/scss/global/root.scss</span>ファイルで細かなスタイリングが可能です。
</p>
<pre class="code"><code class="SCSS">/**
* Breadcrumbs
*/
--breadcrumb-justify-content:flex-start;
--breadcrumb-padding-x: 0;
--breadcrumb-padding-y: 0;
--breadcrumb-margin-bottom: 0;
--breadcrumb-font-size: calc(13 / 16 * 1rem);
--breadcrumb-bg: transparent;
--breadcrumb-border-radius: 0;
--breadcrumb-divider: "/";
--breadcrumb-divider-color: #999;
--breadcrumb-item-padding-x: .5rem;
--breadcrumb-item-active-color:#65689f;</code></pre>

</section>
` })}`;
}, "/Users/mineo/Workspace/CODE/A/astro-demo/src/pages/breadcrumb.astro");

const $$file$e = "/Users/mineo/Workspace/CODE/A/astro-demo/src/pages/breadcrumb.astro";
const $$url$e = "/breadcrumb";

const _page2 = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
    __proto__: null,
    default: $$Breadcrumb,
    file: $$file$e,
    url: $$url$e
}, Symbol.toStringTag, { value: 'Module' }));

const $$Astro$f = createAstro();
const $$Pagination = createComponent(async ($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro$f, $$props, $$slots);
  Astro2.self = $$Pagination;
  return renderTemplate`${renderComponent($$result, "Layout", $$Doc, { "title": "Pagination" }, { "default": ($$result2) => renderTemplate`
${maybeRenderHead($$result2)}<h1 class="t-page__title">Pagination</h1>

<section class="t-section">
    <h3 class="t-section__heading">Config</h3>
    <p><span class="em">src/assets/scss/global/config.scss</span>ファイルでページネーションを使用するかどうかを設定可能です。</p>
<pre class="code"><code class="SCSS">// src/scss/global/config.scss
$enable-pagination:true;</code></pre>
</section>

<section class="t-section">
    <h3 class="t-section__heading">Usage</h3>
    <nav aria-label="Page navigation">
        <ul class="c-pagination">
            <li class="c-pagination__item"><span class="pages">1 / 4</span></li>
            <li class="c-pagination__item"><a class="first" aria-label="First Page" href="#">« 先頭</a></li>
            <li class="c-pagination__item"><a class="previouspostslink" rel="prev" href="#">«</a></li>
            <li class="c-pagination__item"><a class="page larger" href="#">1</a></li>
            <li class="c-pagination__item"><span class="current">2</span></li>
            <li class="c-pagination__item"><a class="page larger" href="#">3</a></li>
            <li class="c-pagination__item"><a class="page larger" href="#">4</a></li>
            <li class="c-pagination__item"><span class="extend">...</span></li>
            <li class="c-pagination__item"><a class="page larger" href="#">33</a></li>
            <li class="c-pagination__item"><a class="page larger" href="#">333</a></li>
            <li class="c-pagination__item"><a class="nextpostslink" rel="next" href="#">»</a></li>
            <li class="c-pagination__item"><a class="last" aria-label="Last Page" href="#">最後 »</a></li>
        </ul>
    </nav>
<pre class="code mt-20"><code class="html">&lt;nav aria-label=&quot;Page navigation&quot;&gt;
    &lt;ul class=&quot;c-pagination&quot;&gt;
        &lt;li class=&quot;c-pagination__item&quot;&gt;&lt;a class=&quot;first&quot; aria-label=&quot;First Page&quot; href=&quot;#&quot;&gt;« 先頭&lt;/a&gt;&lt;/li&gt;
        &lt;li class=&quot;c-pagination__item&quot;&gt;&lt;span class=&quot;pages&quot;&gt;1 / 4&lt;/span&gt;&lt;/li&gt;
        &lt;li class=&quot;c-pagination__item&quot;&gt;&lt;a class=&quot;previouspostslink&quot; rel=&quot;prev&quot; href=&quot;#&quot;&gt;«&lt;/a&gt;&lt;/li&gt;
        &lt;li class=&quot;c-pagination__item&quot;&gt;&lt;a class=&quot;page larger&quot; href=&quot;#&quot;&gt;1&lt;/a&gt;&lt;/li&gt;
        &lt;li class=&quot;c-pagination__item&quot;&gt;&lt;span class=&quot;current&quot;&gt;2&lt;/span&gt;&lt;/li&gt;
        &lt;li class=&quot;c-pagination__item&quot;&gt;&lt;a class=&quot;page larger&quot; href=&quot;#&quot;&gt;3&lt;/a&gt;&lt;/li&gt;
        &lt;li class=&quot;c-pagination__item&quot;&gt;&lt;a class=&quot;page larger&quot; href=&quot;#&quot;&gt;4&lt;/a&gt;&lt;/li&gt;
        &lt;li class=&quot;c-pagination__item&quot;&gt;&lt;span class=&quot;extend&quot;&gt;...&lt;/span&gt;&lt;/li&gt;
        &lt;li class=&quot;c-pagination__item&quot;&gt;&lt;a class=&quot;page larger&quot; href=&quot;#&quot;&gt;33&lt;/a&gt;&lt;/li&gt;
        &lt;li class=&quot;c-pagination__item&quot;&gt;&lt;a class=&quot;page larger&quot; href=&quot;#&quot;&gt;333&lt;/a&gt;&lt;/li&gt;
        &lt;li class=&quot;c-pagination__item&quot;&gt;&lt;a class=&quot;nextpostslink&quot; rel=&quot;next&quot; href=&quot;#&quot;&gt;»&lt;/a&gt;&lt;/li&gt;
        &lt;li class=&quot;c-pagination__item&quot;&gt;&lt;a class=&quot;last&quot; aria-label=&quot;Last Page&quot; href=&quot;#&quot;&gt;最後 »&lt;/a&gt;&lt;/li&gt;
    &lt;/ul&gt;
&lt;/nav&gt;</code></pre>

<p>
    WP Pagenaviにスタイルを当てるためにはfunctions.phpに下記のコードを指定してください。
</p>

<pre class="code mt-20"><code class="PHP">add_filter( &#039;wp_pagenavi&#039;, function($html)&#123;
    $html = trim(preg_replace(&#039;/&lt;\\/?div([^&gt;]*)?&gt;/u&#039;, &#039;&#039;, $html));
    $html = preg_replace(&#039;/(&lt;a[^&gt;]*&gt;[^&lt;]*&lt;\\/a&gt;)/u&#039;, &#039;&lt;li&gt;$1&lt;/li&gt;&#039;, $html);
    $html = preg_replace_callback(&#039;/&lt;span([^&gt;]*?)&gt;[^&lt;]*&lt;\\/span&gt;/u&#039;, function($matches)&#123;
        $current = &#039;&#039;;
        if( false !== strpos($matches[1], &#039;current&#039;) )&#123;
            $current = &#039;aria-current=&quot;page&quot;&#039;;
        &#125;
        return &quot;&lt;li class=\\&quot;c-pagination__item\\&quot;&#123;$current&#125;&gt;&#123;$matches[0]&#125;&lt;/li&gt;&quot;;
    &#125;, $html);
    
    return &lt;&lt;&lt;HTML
&lt;div aria-label=&quot;Page navigation&quot;&gt;
    &lt;ul class=&quot;c-pagination&quot;&gt;&#123;$html&#125;&lt;/ul&gt;
&lt;/div&gt;
HTML;
&#125;, 10, 2 );</code></pre>
</section>

<section class="t-section">
    <h3 class="t-section__heading">Variables</h3>
    
    <p>
        下記のように変数を上書きし、拡張させることも可能です。
    </p>
    
    <pre class="code mt-20"><code class="SCSS">.c-pagination__ex&#123;
    --pagination-justify-content:center;
    --pagination-border-radius:30px;
    --pagination-padding-top:6px;
    --pagination-padding-bottom:5px;
    --pagination-min-width:35px;
    --pagination-font-size:calc(13 / 16 * 1rem);
    --pagination-color:#fff;
    --pagination-bg-color:#666;
    --pagination-border-color:#666;
    --pagination-current-bg-color:#000;
    --pagination-current-border-color:#000;
    --pagination-link-color:#fff;
    --pagination-link-hover-bg-color:#000;
    --pagination-link-hover-border-color:#000;
&#125;
</code></pre>

<pre class="code mt-20"><code class="html">&lt;nav aria-label=&quot;Page navigation&quot;&gt;
    &lt;ul class=&quot;c-pagination c-pagination__ex&quot;&gt;
        &lt;li class=&quot;c-pagination__item&quot;&gt;&lt;span class=&quot;pages&quot;&gt;1 / 4&lt;/span&gt;&lt;/li&gt;
        &lt;li class=&quot;c-pagination__item&quot;&gt;&lt;a class=&quot;previouspostslink&quot; rel=&quot;prev&quot; href=&quot;#&quot;&gt;«&lt;/a&gt;&lt;/li&gt;
        &lt;li class=&quot;c-pagination__item&quot;&gt;&lt;a class=&quot;page larger&quot; href=&quot;#&quot;&gt;1&lt;/a&gt;&lt;/li&gt;
        &lt;li class=&quot;c-pagination__item&quot;&gt;&lt;span class=&quot;current&quot;&gt;2&lt;/span&gt;&lt;/li&gt;
        &lt;li class=&quot;c-pagination__item&quot;&gt;&lt;a class=&quot;page larger&quot; href=&quot;#&quot;&gt;3&lt;/a&gt;&lt;/li&gt;
        &lt;li class=&quot;c-pagination__item&quot;&gt;&lt;a class=&quot;page larger&quot; href=&quot;#&quot;&gt;4&lt;/a&gt;&lt;/li&gt;
        &lt;li class=&quot;c-pagination__item&quot;&gt;&lt;span class=&quot;extend&quot;&gt;...&lt;/span&gt;&lt;/li&gt;
        &lt;li class=&quot;c-pagination__item&quot;&gt;&lt;a class=&quot;page larger&quot; href=&quot;#&quot;&gt;33&lt;/a&gt;&lt;/li&gt;
        &lt;li class=&quot;c-pagination__item&quot;&gt;&lt;a class=&quot;page larger&quot; href=&quot;#&quot;&gt;333&lt;/a&gt;&lt;/li&gt;
        &lt;li class=&quot;c-pagination__item&quot;&gt;&lt;a class=&quot;nextpostslink&quot; rel=&quot;next&quot; href=&quot;#&quot;&gt;»&lt;/a&gt;&lt;/li&gt;
    &lt;/ul&gt;
&lt;/nav&gt;</code></pre>

<nav aria-label="Page navigation">
    <ul class="c-pagination" style="
        --pagination-justify-content:center;
        --pagination-border-radius:30px;
        --pagination-padding-top:6px;
        --pagination-padding-bottom:5px;
        --pagination-min-width:35px;
        --pagination-font-size:calc(13 / 16 * 1rem);
        --pagination-color:#fff;
        --pagination-bg-color:#666;
        --pagination-border-color:#666;
        --pagination-current-bg-color:#000;
        --pagination-current-border-color:#000;
        --pagination-link-color:#fff;
        --pagination-link-hover-bg-color:#000;
        --pagination-link-hover-border-color:#000;
    ">
        <li class="c-pagination__item"><span class="pages">1 / 4</span></li>
        <li class="c-pagination__item"><a class="first" aria-label="First Page" href="#">« 先頭</a></li>
        <li class="c-pagination__item"><a class="previouspostslink" rel="prev" href="#">«</a></li>
        <li class="c-pagination__item"><a class="page larger" href="#">1</a></li>
        <li class="c-pagination__item"><span class="current">2</span></li>
        <li class="c-pagination__item"><a class="page larger" href="#">3</a></li>
        <li class="c-pagination__item"><a class="page larger" href="#">4</a></li>
        <li class="c-pagination__item"><span class="extend">...</span></li>
        <li class="c-pagination__item"><a class="page larger" href="#">33</a></li>
        <li class="c-pagination__item"><a class="page larger" href="#">333</a></li>
        <li class="c-pagination__item"><a class="nextpostslink" rel="next" href="#">»</a></li>
        <li class="c-pagination__item"><a class="last" aria-label="Last Page" href="#">最後 »</a></li>
    </ul>
</nav>

<pre class="code mt-20">    <code class="css">--pagination-justify-content:center;
--pagination-border-radius:6px;
--pagination-padding-top:6px;
--pagination-padding-bottom:5px;
--pagination-min-width:35px;
--pagination-font-size:calc(13 / 16 * 1rem);
--pagination-color:var(--color);
--pagination-bg-color:transparent;
--pagination-border-color:transparent;
--pagination-link-color:var(--color);
--pagination-link-hover-color:var(--color);
--pagination-link-hover-bg-color:#f2f2f2;
--pagination-link-hover-border-color:#f2f2f2;</code></pre>
<nav aria-label="Page navigation">
    <ul class="c-pagination" style="
        --pagination-justify-content:center;
        --pagination-border-radius:6px;
        --pagination-padding-top:6px;
        --pagination-padding-bottom:5px;
        --pagination-min-width:35px;
        --pagination-font-size:calc(13 / 16 * 1rem);
        --pagination-color:var(--color);
        --pagination-bg-color:transparent;
        --pagination-border-color:transparent;
        --pagination-link-color:var(--color);
        --pagination-link-hover-color:var(--color);
        --pagination-link-hover-bg-color:#f2f2f2;
        --pagination-link-hover-border-color:#f2f2f2;
    ">
        <li class="c-pagination__item"><span class="pages">1 / 4</span></li>
        <li class="c-pagination__item"><a class="first" aria-label="First Page" href="#">« 先頭</a></li>
        <li class="c-pagination__item"><a class="previouspostslink" rel="prev" href="#">«</a></li>
        <li class="c-pagination__item"><a class="page larger" href="#">1</a></li>
        <li class="c-pagination__item"><span class="current">2</span></li>
        <li class="c-pagination__item"><a class="page larger" href="#">3</a></li>
        <li class="c-pagination__item"><a class="page larger" href="#">4</a></li>
        <li class="c-pagination__item"><span class="extend">...</span></li>
        <li class="c-pagination__item"><a class="page larger" href="#">33</a></li>
        <li class="c-pagination__item"><a class="page larger" href="#">333</a></li>
        <li class="c-pagination__item"><a class="nextpostslink" rel="next" href="#">»</a></li>
        <li class="c-pagination__item"><a class="last" aria-label="Last Page" href="#">最後 »</a></li>
    </ul>
</nav>


<p class="mt-20">
    <span class="em">src/scss/global/root.scss</span>ファイルで細かなスタイリングが可能です。
</p>
<pre class="code mt-20"><code class="SCSS">/**
*   Pagenantion
*/
--pagination-wrapper-margin:0;
--pagination-wrapper-padding:1rem 0 0;

--pagination-justify-content:flex-start;

--pagination-gap:8px;

--pagination-padding-top:2px;
--pagination-padding-bottom:2px;
--pagination-padding-x:10px;

--pagination-border-color:#dfdfdf;
--pagination-border-radius:3px;

--pagination-min-width:34px;
--pagination-font-size:1rem;

--pagination-color:var(--color);
--pagination-bg-color:var(--background-color);

--pagination-link-color:var(--link-color);
--pagination-link-hover-color:var(--background-color);
--pagination-link-hover-bg-color:var(--link-color);
--pagination-link-hover-border-color:var(--link-color);

// 現在ページの設定
--pagination-current-color:#fff;
--pagination-current-border-color:var(--link-color);
--pagination-current-bg-color:var(--link-color);

// [...]マークの設定
--pagination-omission-padding-x:0;
--pagination-omission-padding-x:0;
--pagination-omission-color:var(--color);
--pagination-omission-border-color:transparent;
--pagination-omission-bg:transparent;

// 矢印アイコンのサイズ
--pagination-arrow-size: calc(15 / 16 * 1rem);
--pagination-first-last-size: calc(15 / 16 * 1rem);

// 最初リンクの矢印
--pagination-arrow-first: "\\f100";

// 前へリンクの矢印
--pagination-arrow-prev: "\\f104";

// 次へリンクの矢印
--pagination-arrow-next: "\\f105";

// 最後リンクの矢印
--pagination-arrow-last: "\\f101";</code></pre>
</section>

` })}`;
}, "/Users/mineo/Workspace/CODE/A/astro-demo/src/pages/pagination.astro");

const $$file$d = "/Users/mineo/Workspace/CODE/A/astro-demo/src/pages/pagination.astro";
const $$url$d = "/pagination";

const _page3 = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
    __proto__: null,
    default: $$Pagination,
    file: $$file$d,
    url: $$url$d
}, Symbol.toStringTag, { value: 'Module' }));

var __freeze = Object.freeze;
var __defProp = Object.defineProperty;
var __template = (cooked, raw) => __freeze(__defProp(cooked, "raw", { value: __freeze(raw || cooked.slice()) }));
var _a;
const $$Astro$e = createAstro();
const $$DocNotSide = createComponent(async ($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro$e, $$props, $$slots);
  Astro2.self = $$DocNotSide;
  const { title } = Astro2.props;
  return renderTemplate(_a || (_a = __template(['<html lang="ja">\n	<head>\n		<meta charset="UTF-8">\n        <meta name="viewport" content="width=device-width, initial-scale=1.0">\n		<title>', '</title><link rel="preconnect" href="https://fonts.googleapis.com">\n        <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>\n        <link href="https://fonts.googleapis.com/css2?family=DM+Mono&family=DM+Sans:wght@400;700&Source+Code+Pro&display=swap" rel="stylesheet">        \n        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200">\n\n        <script src="https://cdn.jsdelivr.net/gh/highlightjs/cdn-release@11.5.1/build/highlight.min.js"><\/script>\n        \n        \n        \n        \n	', '</head>\n	<body data-barba="wrapper">\n        <div style="--sidebar-width:0px">\n            <div data-barba="container">\n                ', "\n            </div>\n        </div>\n	</body></html>"])), title, renderHead($$result), renderSlot($$result, $$slots["default"]));
}, "/Users/mineo/Workspace/CODE/A/astro-demo/src/layouts/Doc-NotSide.astro");

const $$Astro$d = createAstro();
const $$Playground = createComponent(async ($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro$d, $$props, $$slots);
  Astro2.self = $$Playground;
  return renderTemplate`${renderComponent($$result, "Layout", $$DocNotSide, { "title": "Test" }, { "default": ($$result2) => renderTemplate`
    ${maybeRenderHead($$result2)}<div class="container">
        <h1 class="t-page__title">Test</h1>
    </div>

    <section class="t-section" id="container">
        <div class="container">
            <h3 class="t-section__heading">:Container</h3>
        </div>
        <div class="container mb-5">
            <div class="t-dummy"><span class="class-name">.container</span></div>
        </div>
        <div class="container-overflow-right mb-5">
            <div class="t-dummy"><span class="class-name">.container-overflow-right</span></div>
        </div>
        <div class="container-overflow-left mb-5">
            <div class="t-dummy"><span class="class-name">.container-overflow-left</span></div>
        </div>
        <div class="container-fluid mb-5">
            <div class="t-dummy"><span class="class-name">.container-fluid</span></div>
        </div>

        <div class="test-overflow-right mt-10">
        </div>
        <div class="test-overflow-left mt-10">
        </div>
    </section>

    <section class="t-section" id="pagination">
        <div class="container">
            <h3 class="t-section__heading">Pagination</h3>
            <nav aria-label="Page navigation">
                <ul class="c-pagination">
                    <li class="c-pagination__item"><a class="first" aria-label="First Page" href="#">« 先頭</a></li>
                    <li class="c-pagination__item"><span class="pages">1 / 4</span></li>
                    <li class="c-pagination__item"><a class="previouspostslink" rel="prev" href="#">«</a></li>
                    <li class="c-pagination__item"><a class="page larger" href="#">1</a></li>
                    <li class="c-pagination__item"><span class="current">2</span></li>
                    <li class="c-pagination__item"><a class="page larger" href="#">3</a></li>
                    <li class="c-pagination__item"><a class="page larger" href="#">4</a></li>
                    <li class="c-pagination__item"><span class="extend">...</span></li>
                    <li class="c-pagination__item"><a class="page larger" href="#">33</a></li>
                    <li class="c-pagination__item"><a class="page larger" href="#">333</a></li>
                    <li class="c-pagination__item"><a class="nextpostslink" rel="next" href="#">»</a></li>
                    <li class="c-pagination__item"><a class="last" aria-label="Last Page" href="#">最後 »</a></li>
                </ul>
            </nav>

            <nav aria-label="Page navigation">
                <ul class="c-pagination" style="
                    --pagination-justify-content:center;
                    --pagination-border-radius:30px;
                    --pagination-padding-top:6px;
                    --pagination-padding-bottom:5px;
                    --pagination-min-width:35px;
                    --pagination-font-size:calc(13 / 16 * 1rem);
                    --pagination-color:#fff;
                    --pagination-bg-color:#666;
                    --pagination-border-color:#666;
                    --pagination-link-color:#fff;
                    --pagination-current-bg-color:#000;
                    --pagination-link-hover-bg-color:#000;
                    --pagination-link-hover-border-color:#000;
                    
                ">
                    <li class="c-pagination__item"><span class="pages">1 / 4</span></li>
                    <li class="c-pagination__item"><a class="previouspostslink" rel="prev" href="#">«</a></li>
                    <li class="c-pagination__item"><a class="page larger" href="#">1</a></li>
                    <li class="c-pagination__item"><span class="current">2</span></li>
                    <li class="c-pagination__item"><a class="page larger" href="#">3</a></li>
                    <li class="c-pagination__item"><a class="page larger" href="#">4</a></li>
                    <li class="c-pagination__item"><span class="extend">...</span></li>
                    <li class="c-pagination__item"><a class="page larger" href="#">33</a></li>
                    <li class="c-pagination__item"><a class="page larger" href="#">333</a></li>
                    <li class="c-pagination__item"><a class="nextpostslink" rel="next" href="#">»</a></li>
                </ul>
            </nav>
        </div>
    </section>

    <section class="t-section" id="breadcrumb">
        <div class="container">
            <h3 class="t-section__heading">Breadcrumb</h3>
            <nav aria-label="breadcrumb">
                <ol class="c-breadcrumb">
                    <li class="c-breadcrumb-item"><a href="#">Home</a></li>
                    <li class="c-breadcrumb-item">Library</li>
                    <li class="c-breadcrumb-item">Library</li>
                    <li class="c-breadcrumb-item" aria-current="page">Library</li>
                </ol>
            </nav>
        </div>
    </section>


    
` })}`;
}, "/Users/mineo/Workspace/CODE/A/astro-demo/src/pages/playground.astro");

const $$file$c = "/Users/mineo/Workspace/CODE/A/astro-demo/src/pages/playground.astro";
const $$url$c = "/playground";

const _page4 = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
    __proto__: null,
    default: $$Playground,
    file: $$file$c,
    url: $$url$c
}, Symbol.toStringTag, { value: 'Module' }));

const $$Astro$c = createAstro();
const $$Accordion = createComponent(async ($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro$c, $$props, $$slots);
  Astro2.self = $$Accordion;
  return renderTemplate`${renderComponent($$result, "Layout", $$Doc, { "title": "Welcome to Astro." }, { "default": ($$result2) => renderTemplate`
${maybeRenderHead($$result2)}<h1 class="t-page__title"></h1>

<section class="t-section">
    <h3 class="t-section__heading">Default</h3>
    <div data-accordion class="c-accordion">
        <details data-accordion-details open>
            <summary class="c-accordion__summary" data-accordion-summary>Accordion01</summary>
            <div id="accordion-1" data-accordion-content class="c-accordion__content">
                <div class="c-accordion__inner">
                    Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptates est harum atque sapiente corporis, quis ullam laboriosam debitis veritatis, animi ab omnis placeat temporibus facilis? Cumque excepturi nulla cum earum!
                </div>
            </div>
        </details>
        <details data-accordion-details>
            <summary class="c-accordion__summary" data-accordion-summary>Accordion02</summary>
            <div id="accordion-2" data-accordion-content class="c-accordion__content">
                <div class="c-accordion__inner">
                    Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptates est harum atque sapiente corporis, quis ullam laboriosam debitis veritatis, animi ab omnis placeat temporibus facilis? Cumque excepturi nulla cum earum!
                </div>
            </div>
        </details>
    </div>
    <div class="pt-20">
        <p>
            <code class="em">[data-accordion]</code>ごとに<code class="em">details[data-accordion-details]</code>でwrapした要素内にある<code class="em">[data-accordion-summary]</code>をトリガーとし、<code class="em">[data-accordion-summary]</code>の次に来る<code class="em">[data-accordion-content]</code>要素を開閉します。<br>
            初期で開いたままにしておきたい場合はに<code class="em">[data-accordion-details]</code>に<code class="em">open</code>属性を付与します。
        </p>
    </div>
<pre class="code"><code class="html">&lt;div data-accordion&gt;
    &lt;details data-accordion-details open&gt;
        &lt;summary data-accordion-summary&gt;Accordion01&lt;/summary&gt;
        &lt;div id=&quot;accordion-1&quot; data-accordion-content&gt;
            &lt;div&gt;
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptates est harum atque sapiente corporis, quis ullam laboriosam debitis veritatis, animi ab omnis placeat temporibus facilis? Cumque excepturi nulla cum earum!
            &lt;/div&gt;
        &lt;/div&gt;
    &lt;/details&gt;
    &lt;details data-accordion-details&gt;
        &lt;summary data-accordion-summary&gt;Accordion02&lt;/summary&gt;
        &lt;div id=&quot;accordion-2&quot; data-accordion-content&gt;
            &lt;div&gt;
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptates est harum atque sapiente corporis, quis ullam laboriosam debitis veritatis, animi ab omnis placeat temporibus facilis? Cumque excepturi nulla cum earum!
            &lt;/div&gt;
        &lt;/div&gt;
    &lt;/details&gt;
&lt;/div&gt;</code></pre>
</section>

<section class="t-section">
    <h3 class="t-section__heading">Toggle</h3>
    
    <div class="c-accordion" data-accordion="true">
        <details data-accordion-details open>
            <summary class="c-accordion__summary" data-accordion-summary>Accordion.A</summary>
            <div id="accordion-a" data-accordion-content class="c-accordion__content">
                <div class="c-accordion__inner">
                    Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptates est harum atque sapiente corporis, quis ullam laboriosam debitis veritatis, animi ab omnis placeat temporibus facilis? Cumque excepturi nulla cum earum!
                </div>
            </div>
        </details>
        <details data-accordion-details>
            <summary class="c-accordion__summary" data-accordion-summary>Accordion.B</summary>
            <div id="accordion-b" data-accordion-content class="c-accordion__content">
                <div class="c-accordion__inner">
                    Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptates est harum atque sapiente corporis, quis ullam laboriosam debitis veritatis, animi ab omnis placeat temporibus facilis? Cumque excepturi nulla cum earum!
                </div>
            </div>
        </details>
    </div>
    <p>
        data-accordionにtrueを入れるとアコーディオンがToggleします。
    </p>
<pre class="code"><code class="html">&lt;div class=&quot;c-accordion&quot; data-accordion=&quot;true&quot;&gt;</code></pre>
</section>
<section class="t-section">
    <div class="mb-20">
        <h3 class="t-section__heading">Duraion</h3>
        <div class="c-accordion" data-accordion data-duration=".8">
            <details data-accordion-details open>
                <summary class="c-accordion__summary" data-accordion-summary>Accordion.A</summary>
                <div id="accordion-c" data-accordion-content class="c-accordion__content">
                    <div class="c-accordion__inner">
                        Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptates est harum atque sapiente corporis, quis ullam laboriosam debitis veritatis, animi ab omnis placeat temporibus facilis? Cumque excepturi nulla cum earum!
                    </div>
                </div>
            </details>
            <details data-accordion-details>
                <summary class="c-accordion__summary" data-accordion-summary>Accordion.B</summary>
                <div id="accordion-d" data-accordion-content class="c-accordion__content">
                    <div class="c-accordion__inner">
                        Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptates est harum atque sapiente corporis, quis ullam laboriosam debitis veritatis, animi ab omnis placeat temporibus facilis? Cumque excepturi nulla cum earum!
                    </div>
                </div>
            </details>
        </div>
    </div>
<pre class="code"><code class="html">&lt;div class=&quot;c-accordion&quot; data-accordion data-duration=".8"&gt;</code></pre>
</section>

` })}`;
}, "/Users/mineo/Workspace/CODE/A/astro-demo/src/pages/accordion.astro");

const $$file$b = "/Users/mineo/Workspace/CODE/A/astro-demo/src/pages/accordion.astro";
const $$url$b = "/accordion";

const _page5 = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
    __proto__: null,
    default: $$Accordion,
    file: $$file$b,
    url: $$url$b
}, Symbol.toStringTag, { value: 'Module' }));

const $$Astro$b = createAstro();
const $$Container = createComponent(async ($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro$b, $$props, $$slots);
  Astro2.self = $$Container;
  return renderTemplate`${renderComponent($$result, "Layout", $$Doc, { "title": "Container" }, { "default": ($$result2) => renderTemplate`
${maybeRenderHead($$result2)}<h1 class="t-page__title">Container</h1>

<section class="t-section">
    <h2 class="t-section__heading">Configuration</h2>
    <p><span class="em">src/assets/scss/global/_config.scss</span>ファイルでSpacingを使用するかどうかを設定可能です。</p>
    <pre class="code" data-file-path="src/assets/scss/global/_config.scss"><code class="SCSS">// Spacing Utility を使うかどうか（.mb-10等...）
$enable-spacing: true;</code></pre>

    <p><span class="em">src/assets/scss/global/_variables.scss</span>で細かい設定が可能です。Key（左側の値）に指定した名前がそのままClass名に使用されます。</p>
    <pre class="code" data-file-path="src/assets/scss/global/_variables.scss"><code class="SCSS">// Spacingを使う際の設定 keyがClass名になる
$spacers: (
    0: 0,
    5: 5px,
    10: 10px,
    15: 15px,
    20: 20px,
    25: 25px,
    30: 30px,
    35: 35px,
    40: 40px,
    45: 45px,
    50: 50px,
    60: 60px,
    70: 70px,
    80: 80px,
    90: 90px,
    100: 100px,
    120: 120px,
    140: 140px,
    160: 160px,
    180: 180px,
    200: 200px,
);</code></pre>
   
</section>
<section class="t-section">
    <h2 class="t-section__heading">Usage</h2>
    <p><span class="em">.m(margin)|p(padding)(t|r|b|l x|y)-[number]</span>を指定することで余白を指定できます。<br>
    <small class="t-note">※xとｙは左右、上下に指定することができます。</small></p>
<pre class="code language-HTML"><code>&lt;div class=&quot;mt-20&quot;&gt;&lt;/div&gt;
&lt;!-- margin-top:20px; --&gt;

&lt;div class=&quot;ml-20&quot;&gt;&lt;/div&gt;
&lt;!-- margin-left:20px; --&gt;

&lt;div class=&quot;pr-20&quot;&gt;&lt;/div&gt;
&lt;!-- padding-right:20px; --&gt;

&lt;div class=&quot;pb-20&quot;&gt;&lt;/div&gt;
&lt;!-- padding-bottom:20px; --&gt;

&lt;div class=&quot;my-20&quot;&gt;&lt;/div&gt;
&lt;!-- margin-top:20px; margin-bottom:20px; --&gt;

&lt;div class=&quot;mx-20&quot;&gt;&lt;/div&gt;
&lt;!-- margin-left:20px; margin-right:20px; --&gt;

&lt;div class=&quot;m-20&quot;&gt;&lt;/div&gt;
&lt;!-- margin:20px; --&gt;</code></pre>
<p class="mt-20"><span class="em">.m(t|r|b|l x|y)-auto</span>を指定することでmarginがautoになります。</p>
<pre class="code language-HTML"><code>&lt;div class=&quot;mr-auto&quot;&gt;&lt;/div&gt;
&lt;!-- margin-right:auto; --&gt;

&lt;div class=&quot;ml-auto&quot;&gt;&lt;/div&gt;
&lt;!-- margin-left:auto; --&gt;

&lt;div class=&quot;mx-auto&quot;&gt;&lt;/div&gt;
&lt;!-- margin-left:auto; margin-right:auto; --&gt;

&lt;div class=&quot;my-auto&quot;&gt;&lt;/div&gt;
&lt;!-- margin-top:auto; margin-bottom:auto; --&gt;

&lt;div class=&quot;m-auto&quot;&gt;&lt;/div&gt;
&lt;!-- margin:auto; --&gt;</code></pre>

<h3 class="t-section__title">Responsive</h3>

<p class="mt-20"><span class="em">.(xs|sm|md|lg|xl|2xl|3xl):(m|p)(t|r|b|l x|y)-(number|auto)</span>を指定することでレスポンシブに対応可能です。</p>
<pre class="code language-HTML"><code>&lt;div class=&quot;lg:mb-20&quot;&gt;&lt;/div&gt;
&lt;!-- 1024px以上でmargin-bottom:20px; --&gt;

&lt;div class=&quot;xl:py-40&quot;&gt;&lt;/div&gt;
&lt;!-- 1280px以上でpadding-top:40px;padding-bottom:40px; --&gt;</code></pre>
</section>

` })}`;
}, "/Users/mineo/Workspace/CODE/A/astro-demo/src/pages/container.astro");

const $$file$a = "/Users/mineo/Workspace/CODE/A/astro-demo/src/pages/container.astro";
const $$url$a = "/container";

const _page6 = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
    __proto__: null,
    default: $$Container,
    file: $$file$a,
    url: $$url$a
}, Symbol.toStringTag, { value: 'Module' }));

const $$Astro$a = createAstro();
const $$Flexbox = createComponent(async ($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro$a, $$props, $$slots);
  Astro2.self = $$Flexbox;
  return renderTemplate`${renderComponent($$result, "Layout", $$Doc, { "title": "Flexbox" }, { "default": ($$result2) => renderTemplate`
${maybeRenderHead($$result2)}<h1 class="t-page__title">Flexbox</h1>

<section class="t-section">
    <h2 class="t-section__heading">Configuration</h2>
    <p><span class="em">src/assets/scss/global/_config.scss</span>ファイルでHideを使用するかどうかを設定可能です。</p>
    <pre class="code" data-file-path="src/assets/scss/global/_config.scss"><code class="SCSS">// Text Utility を使うかどうか
$enable-text: true;</code></pre>
   
</section>
<section class="t-section">
    <div class="flex -lg:flex-column lg:justify-content-between">
        <div class="t-dummy" style="width: 100px;"></div>
        <div class="t-dummy" style="width: 100px;"></div>
    </div>
    <h3 class="t-section__title">Text alignment</h3>
    <p><span class="em">.(xs|sm|md|lg|xl|2xl|3xl):text-(left|center|right|justify)</span>で指定可能です。</p>
    <pre class="code language-HTML mt-10"><code>&lt;div class=&quot;text-center&quot;&gt;text-center&lt;/div&gt;
&lt;!-- 常にtext-align:center --&gt;

&lt;div class=&quot;xs:text-center&quot;&gt;xs:text-center&lt;/div&gt;
&lt;!-- 414px以上でtext-align:center --&gt;

&lt;div class=&quot;sm:text-center&quot;&gt;sm:text-center&lt;/div&gt;
&lt;!-- 576px以上でtext-align:center --&gt;

&lt;div class=&quot;md:text-center&quot;&gt;md:text-center&lt;/div&gt;
&lt;!-- 768px以上でtext-align:center --&gt;

&lt;div class=&quot;lg:text-center&quot;&gt;lg:text-center&lt;/div&gt;
&lt;!-- 1024px以上でtext-align:center --&gt;

&lt;div class=&quot;xl:text-center&quot;&gt;xl:text-center&lt;/div&gt;
&lt;!-- 1280px以上でtext-align:center --&gt;

&lt;div class=&quot;2xl:text-center&quot;&gt;2xl:text-center&lt;/div&gt;
&lt;!-- 1300px以上でtext-align:center --&gt;

&lt;div class=&quot;3xl:text-center&quot;&gt;3xl:text-center&lt;/div&gt;
&lt;!-- 1500px以上でtext-align:center --&gt;</code></pre>

    <div class="text-center">text-center</div>
    <div class="xs:text-center">xs:text-center</div>
    <div class="sm:text-center">sm:text-center</div>
    <div class="md:text-center">md:text-center</div>
    <div class="lg:text-center">lg:text-center</div>
    <div class="xl:text-center">xl:text-center</div>
    <div class="2xl:text-center">2xl:text-center</div>
    <div class="3xl:text-center">3xl:text-center</div>

    <h3 class="t-section__title">指定したWindow幅以下で適用させたい場合</h3>
    <p>指定したWindow幅以下で適用させたい場合は<span class="em">.-(xs|sm|md|lg|xl|2xl|3xl):text-(left|center|right|justify)</span>で指定可能です。</p>
    
    <pre class="code language-HTML mt-10"><code>&lt;div class=&quot;-xs:text-right&quot;&gt;-xs:text-right&lt;/div&gt;
&lt;!-- 413.98px以下でtext-align:right --&gt;

&lt;div class=&quot;-sm:text-right&quot;&gt;-sm:text-right&lt;/div&gt;
&lt;!-- 575.98px以下でtext-align:right --&gt;

&lt;div class=&quot;-md:text-right&quot;&gt;-md:text-right&lt;/div&gt;
&lt;!-- 767.98px以下でtext-align:right --&gt;

&lt;div class=&quot;-lg:text-right&quot;&gt;-lg:text-right&lt;/div&gt;
&lt;!-- 1023.98px以下でtext-align:right --&gt;

&lt;div class=&quot;-xl:text-right&quot;&gt;-xl:text-right&lt;/div&gt;
&lt;!-- 1279.98px以下でtext-align:right --&gt;

&lt;div class=&quot;-2xl:text-right&quot;&gt;-2xl:text-right&lt;/div&gt;
&lt;!-- 1399.98px以下でtext-align:right --&gt;

&lt;div class=&quot;-3xl:text-right&quot;&gt;-3xl:text-right&lt;/div&gt;
&lt;!-- 1599.98px以下でtext-align:right --&gt;</code></pre>

<div class="-xs:text-right">-xs:text-right</div>
<div class="-sm:text-right">-sm:text-right</div>
<div class="-md:text-right">-md:text-right</div>
<div class="-lg:text-right">-lg:text-right</div>
<div class="-xl:text-right">-xl:text-right</div>
<div class="-2xl:text-right">-2xl:text-right</div>
<div class="-3xl:text-right">-3xl:text-right</div>

    <h3 class="t-section__title">Text transform</h3>
    <p>英字の大文字・小文字・単語の先頭を大文字にするには.text-(upper|lower|cap)を指定します。</p>
    <pre class="code language-HTML mt-10"><code>&lt;div class=&quot;text-upper&quot;&gt;Text Transform Uppercase&lt;/div&gt;
&lt;div class=&quot;text-lower&quot;&gt;Text Transform Lowercase&lt;/div&gt;
&lt;div class=&quot;text-cap&quot;&gt;text transform capitalize&lt;/div&gt;</code></pre>
    <div class="text-upper">Text Transform Uppercase</div>
    <div class="text-lower">Text Transform Lowercase</div>
    <div class="text-cap">text transform capitalize</div>

</section>

` })}`;
}, "/Users/mineo/Workspace/CODE/A/astro-demo/src/pages/flexbox.astro");

const $$file$9 = "/Users/mineo/Workspace/CODE/A/astro-demo/src/pages/flexbox.astro";
const $$url$9 = "/flexbox";

const _page7 = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
    __proto__: null,
    default: $$Flexbox,
    file: $$file$9,
    url: $$url$9
}, Symbol.toStringTag, { value: 'Module' }));

const $$Astro$9 = createAstro();
const $$Spacing = createComponent(async ($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro$9, $$props, $$slots);
  Astro2.self = $$Spacing;
  return renderTemplate`${renderComponent($$result, "Layout", $$Doc, { "title": "Spacing" }, { "default": ($$result2) => renderTemplate`
${maybeRenderHead($$result2)}<h1 class="t-page__title">Spacing</h1>

<section class="t-section">
    <h2 class="t-section__heading">Configuration</h2>
    <p><span class="em">src/assets/scss/global/_config.scss</span>ファイルでSpacingを使用するかどうかを設定可能です。</p>
    <pre class="code" data-file-path="src/assets/scss/global/_config.scss"><code class="SCSS">// Spacing Utility を使うかどうか（.mb-10等...）
$enable-spacing: true;</code></pre>

    <p><span class="em">src/assets/scss/global/_variables.scss</span>で細かい設定が可能です。Key（左側の値）に指定した名前がそのままClass名に使用されます。</p>
    <pre class="code" data-file-path="src/assets/scss/global/_variables.scss"><code class="SCSS">// Spacingを使う際の設定 keyがClass名になる
$spacers: (
    0: 0,
    5: 5px,
    10: 10px,
    15: 15px,
    20: 20px,
    25: 25px,
    30: 30px,
    35: 35px,
    40: 40px,
    45: 45px,
    50: 50px,
    60: 60px,
    70: 70px,
    80: 80px,
    90: 90px,
    100: 100px,
    120: 120px,
    140: 140px,
    160: 160px,
    180: 180px,
    200: 200px,
);</code></pre>
   
</section>
<section class="t-section">
    <h2 class="t-section__heading">Usage</h2>
    <p><span class="em">.m(margin)|p(padding)(t|r|b|l x|y)-[number]</span>を指定することで余白を指定できます。<br>
    <small class="t-note">※xとｙは左右、上下に指定することができます。</small></p>
<pre class="code language-HTML"><code>&lt;div class=&quot;mt-20&quot;&gt;&lt;/div&gt;
&lt;!-- margin-top:20px; --&gt;

&lt;div class=&quot;ml-20&quot;&gt;&lt;/div&gt;
&lt;!-- margin-left:20px; --&gt;

&lt;div class=&quot;pr-20&quot;&gt;&lt;/div&gt;
&lt;!-- padding-right:20px; --&gt;

&lt;div class=&quot;pb-20&quot;&gt;&lt;/div&gt;
&lt;!-- padding-bottom:20px; --&gt;

&lt;div class=&quot;my-20&quot;&gt;&lt;/div&gt;
&lt;!-- margin-top:20px; margin-bottom:20px; --&gt;

&lt;div class=&quot;mx-20&quot;&gt;&lt;/div&gt;
&lt;!-- margin-left:20px; margin-right:20px; --&gt;

&lt;div class=&quot;m-20&quot;&gt;&lt;/div&gt;
&lt;!-- margin:20px; --&gt;</code></pre>
<p class="mt-20"><span class="em">.m(t|r|b|l x|y)-auto</span>を指定することでmarginがautoになります。</p>
<pre class="code language-HTML"><code>&lt;div class=&quot;mr-auto&quot;&gt;&lt;/div&gt;
&lt;!-- margin-right:auto; --&gt;

&lt;div class=&quot;ml-auto&quot;&gt;&lt;/div&gt;
&lt;!-- margin-left:auto; --&gt;

&lt;div class=&quot;mx-auto&quot;&gt;&lt;/div&gt;
&lt;!-- margin-left:auto; margin-right:auto; --&gt;

&lt;div class=&quot;my-auto&quot;&gt;&lt;/div&gt;
&lt;!-- margin-top:auto; margin-bottom:auto; --&gt;

&lt;div class=&quot;m-auto&quot;&gt;&lt;/div&gt;
&lt;!-- margin:auto; --&gt;</code></pre>

<h3 class="t-section__title">Responsive</h3>

<p class="mt-20"><span class="em">.(xs|sm|md|lg|xl|2xl|3xl):(m|p)(t|r|b|l x|y)-(number|auto)</span>を指定することでレスポンシブに対応可能です。</p>
<pre class="code language-HTML"><code>&lt;div class=&quot;lg:mb-20&quot;&gt;&lt;/div&gt;
&lt;!-- 1024px以上でmargin-bottom:20px; --&gt;

&lt;div class=&quot;xl:py-40&quot;&gt;&lt;/div&gt;
&lt;!-- 1280px以上でpadding-top:40px;padding-bottom:40px; --&gt;</code></pre>
</section>

` })}`;
}, "/Users/mineo/Workspace/CODE/A/astro-demo/src/pages/spacing.astro");

const $$file$8 = "/Users/mineo/Workspace/CODE/A/astro-demo/src/pages/spacing.astro";
const $$url$8 = "/spacing";

const _page8 = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
    __proto__: null,
    default: $$Spacing,
    file: $$file$8,
    url: $$url$8
}, Symbol.toStringTag, { value: 'Module' }));

const $$Astro$8 = createAstro();
const $$Easing = createComponent(async ($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro$8, $$props, $$slots);
  Astro2.self = $$Easing;
  return renderTemplate`${renderComponent($$result, "Layout", $$Doc, { "title": "Easing" }, { "default": ($$result2) => renderTemplate`
${maybeRenderHead($$result2)}<h1 class="t-page__title">Easing</h1>
    
<div class="t-wrapper">
    <div class="mb-20">
        <h3 class="t-section__heading">Summary</h3>
        <p>
            EasingはMixinとCSS Animation用の関数を用意しています。
        </p>
        <table class="t-table">
            <thead>
                <tr>
                    <th>Name</th>
                    <th width="60%">Animation</th>
                </tr>
            </thead>
            <tbody>
                <tr>
                    <th>easeInSine</th>
                    <td><div class="ball easeInSine"></div></td>
                </tr>
                <tr>
                    <th>easeOutSine</th>
                    <td><div class="ball easeOutSine"></div></td>
                </tr>
                <tr>
                    <th>easeInOutSine</th>
                    <td><div class="ball easeInOutSine"></div></td>
                </tr>
                <tr>
                    <th>easeInQuad</th>
                    <td><div class="ball easeInQuad"></div></td>
                </tr>
                <tr>
                    <th>easeOutQuad</th>
                    <td><div class="ball easeOutQuad"></div></td>
                </tr>
                <tr>
                    <th>easeInOutQuad</th>
                    <td><div class="ball easeInOutQuad"></div></td>
                </tr>
                <tr>
                    <th>easeInCubic</th>
                    <td><div class="ball easeInCubic"></div></td>
                </tr>
                <tr>
                    <th>easeOutCubic</th>
                    <td><div class="ball easeOutCubic"></div></td>
                </tr>
                <tr>
                    <th>easeInOutCubic</th>
                    <td><div class="ball easeInOutCubic"></div></td>
                </tr>
                <tr>
                    <th>easeInQuart</th>
                    <td><div class="ball easeInQuart"></div></td>
                </tr>
                <tr>
                    <th>easeOutQuart</th>
                    <td><div class="ball easeOutQuart"></div></td>
                </tr>
                <tr>
                    <th>easeInOutQuart</th>
                    <td><div class="ball easeInOutQuart"></div></td>
                </tr>
                <tr>
                    <th>easeInQuint</th>
                    <td><div class="ball easeInQuint"></div></td>
                </tr>
                <tr>
                    <th>easeOutQuint</th>
                    <td><div class="ball easeOutQuint"></div></td>
                </tr>
                <tr>
                    <th>easeInOutQuint</th>
                    <td><div class="ball easeInOutQuint"></div></td>
                </tr>
                <tr>
                    <th>easeInExpo</th>
                    <td><div class="ball easeInExpo"></div></td>
                </tr>
                <tr>
                    <th>easeOutExpo</th>
                    <td><div class="ball easeOutExpo"></div></td>
                </tr>
                <tr>
                    <th>easeInOutExpo</th>
                    <td><div class="ball easeInOutExpo"></div></td>
                </tr>
                <tr>
                    <th>easeInCirc</th>
                    <td><div class="ball easeInCirc"></div></td>
                </tr>
                <tr>
                    <th>easeOutCirc</th>
                    <td><div class="ball easeOutCirc"></div></td>
                </tr>
                <tr>
                    <th>easeInOutCirc</th>
                    <td><div class="ball easeInOutCirc"></div></td>
                </tr>
                <tr>
                    <th>easeInBack</th>
                    <td><div class="ball easeInBack"></div></td>
                </tr>
                <tr>
                    <th>easeOutBack</th>
                    <td><div class="ball easeOutBack"></div></td>
                </tr>
                <tr>
                    <th>easeInOutBack</th>
                    <td><div class="ball easeInOutBack"></div></td>
                </tr>
            </tbody>
        </table>
    </div>

    <div class="mb-40">

        <h3 class="t-section__heading">Usage</h3>
        <p>
            第2引数以降はカンマ区切りでtransition-propertyを指定できます。<br>
            allの場合はallと指定してください。
        </p>
        
    </div>
</div>
` })}`;
}, "/Users/mineo/Workspace/CODE/A/astro-demo/src/pages/easing.astro");

const $$file$7 = "/Users/mineo/Workspace/CODE/A/astro-demo/src/pages/easing.astro";
const $$url$7 = "/easing";

const _page9 = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
    __proto__: null,
    default: $$Easing,
    file: $$file$7,
    url: $$url$7
}, Symbol.toStringTag, { value: 'Module' }));

const $$Astro$7 = createAstro();
const $$Check = createComponent(async ($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro$7, $$props, $$slots);
  Astro2.self = $$Check;
  return renderTemplate`${renderComponent($$result, "Layout", $$DocNotSide, {}, { "default": ($$result2) => renderTemplate`
    ${maybeRenderHead($$result2)}<div id="top" class="container py-40">
    <h1 class="t-page__title">Check</h1>
        <article id="text__headings">
            <header>
                <h1 data-scroll-trigger>Headings</h1>
            </header>
            <div>
                <h1>Heading 1</h1>
                <h2>Heading 2</h2>
                <h3>Heading 3</h3>
                <h4>Heading 4</h4>
                <h5>Heading 5</h5>
                <h6>Heading 6</h6>
            </div>
            <a href="/check/" target="_blank" data-window-open>Open window</a>
            <a href="/check/" data-hover-animation>
                <span data-hover-animation-target>Link Hover Animation</span>
            </a>

            <a href="/check/" data-hover-animation>
                <span data-hover-animation-target>Link Hover Animation</span>
            </a>
        </article>
        <article id="text__paragraphs">
        <header><h1>Paragraphs</h1></header>
        <div>
            <p>A paragraph (from the Greek paragraphos, “to write beside” or “written beside”) is a self-contained unit of a discourse in writing dealing with a particular point or idea. A paragraph consists of one or more sentences. Though not required by the syntax of any language, paragraphs are usually an expected part of formal writing, used to organize longer prose.</p>
        </div>
        
        </article>
        <article id="text__paragraphs">
        <header><h1>Address</h1></header>
        <div>
            <address>
            Contact the Author here<br>
            <a href="mailto:test@test.com">test@test.com</a>
            </address>
        </div>
        
        </article>
        <article id="text__blockquotes">
        <header><h1>Blockquotes</h1></header>
        <div>
            <blockquote>
            <p>A block quotation (also known as a long quotation or extract) is a quotation in a written document, that is set off from the main text as a paragraph, or block of text.</p>
            <p>It is typically distinguished visually using indentation and a different typeface or smaller size quotation. It may or may not include a citation, usually placed at the bottom.</p>
            <cite><a href="#!">Said no one, ever.</a></cite>
            </blockquote>
        </div>
        
        </article>
        <article id="text__lists">
        <header><h1>Lists</h1></header>
        <div>
            <h3>Definition list</h3>
            <dl>
            <dt>Definition List Title</dt>
            <dd>This is a definition list division.</dd>
            </dl>
            <h3>Ordered List</h3>
            <ol>
            <li>List Item 1</li>
            <li>List Item 2</li>
            <li>List Item 3</li>
            </ol>
            <h3>Unordered List</h3>
            <ul>
            <li>List Item 1</li>
            <li>List Item 2</li>
            <li>List Item 3</li>
            </ul>
        </div>
        
        </article>
        <article id="text__hr">
        <header><h1>Horizontal rules</h1></header>
        <div>
            <hr>
        </div>
        
        </article>
        <article id="text__tables">
        <header><h1>Tabular data</h1></header>
        <table>
            <tbody>
            <tr>
                <td>Table Heading 1</td>
                <td>Table Heading 2</td>
            </tr>
            </tbody>
        </table>
        <div class="table-responsive">
            <table>
                <caption>Table Caption</caption>
                <thead>
                <tr>
                    <th>Table Heading 1</th>
                    <th>Table Heading 2</th>
                    <th>Table Heading 3</th>
                    <th>Table Heading 4</th>
                    <th>Table Heading 5</th>
                </tr>
                </thead>
                <tfoot>
                <tr>
                    <th>Table Footer 1</th>
                    <th>Table Footer 2</th>
                    <th>Table Footer 3</th>
                    <th>Table Footer 4</th>
                    <th>Table Footer 5</th>
                </tr>
                </tfoot>
                <tbody>
                <tr>
                    <td rowspan="2">Table Cell 1</td>
                    <td>Table Cell 2</td>
                    <td>Table Cell 3</td>
                    <td>Table Cell 4</td>
                    <td>Table Cell 5</td>
                </tr>
                <tr>
                    <td>Table Cell 1</td>
                    <td>Table Cell 2</td>
                    <td>Table Cell 3</td>
                    <td>Table Cell 4</td>
                </tr>
                <tr>
                    <td>Table Cell 1</td>
                    <td>Table Cell 2</td>
                    <td>Table Cell 3</td>
                    <td>Table Cell 4</td>
                    <td>Table Cell 5</td>
                </tr>
                <tr>
                    <td>Table Cell 1</td>
                    <td>Table Cell 2</td>
                    <td>Table Cell 3</td>
                    <td>Table Cell 4</td>
                    <td>Table Cell 5</td>
                </tr>
                </tbody>
            </table>
        </div>
        
        </article>
        <article id="text__code">
        <header><h1>Code</h1></header>
        <div>
            <p><strong>Keyboard input:</strong> <kbd>Cmd</kbd></p>
            <p><strong>Inline code:</strong> <code>&lt;div&gt;code&lt;/div&gt;</code></p>
            <p><strong>Sample output:</strong> <samp>This is sample output from a computer program.</samp></p>
            <h2>Pre-formatted text</h2>
            <pre></pre>
        </div>
        
        </article>
        <article id="text__inline">
        <header><h1>Inline elements</h1></header>
        <div>
            <p><a href="#!">This is a text link</a>.</p>
            <p><strong>Strong is used to indicate strong importance.</strong></p>
            <p><em>This text has added emphasis.</em></p>
            <p>The <b>b element</b> is stylistically different text from normal text, without any special importance.</p>
            <p>The <i>i element</i> is text that is offset from the normal text.</p>
            <p>The <u>u element</u> is text with an unarticulated, though explicitly rendered, non-textual annotation.</p>
            <p><del>This text is deleted</del> and <ins>This text is inserted</ins>.</p>
            <p><s>This text has a strikethrough</s>.</p>
            <p>Superscript<sup>®</sup>.</p>
            <p>Subscript for things like H<sub>2</sub>O.</p>
            <p><small>This small text is small for for fine print, etc.</small></p>
            <p>Abbreviation: <abbr title="HyperText Markup Language">HTML</abbr></p>
            <p><q cite="https://developer.mozilla.org/en-US/docs/HTML/Element/q">This text is a short inline quotation.</q></p>
            <p><cite>This is a citation.</cite></p>
            <p>The <dfn>dfn element</dfn> indicates a definition.</p>
            <p>The <mark>mark element</mark> indicates a highlight.</p>
            <p>The <var>variable element</var>, such as <var>x</var> = <var>y</var>.</p>
            <p>The time element: <time datetime="2013-04-06T12:32+00:00">2 weeks ago</time></p>
        </div>
        
        </article>
        <article id="text__comments">
        <header><h1>HTML Comments</h1></header>
        <div>
            <p>There is comment here: <!--This comment should not be displayed--></p>
            <p>There is a comment spanning multiple tags and lines below here.</p>
            <!--<p><a href="#!">This is a text link. But it should not be displayed in a comment</a>.</p>
            <p><strong>Strong is used to indicate strong importance. But, it should not be displayed in a comment</strong></p>
            <p><em>This text has added emphasis. But, it should not be displayed in a comment</em></p>-->
        </div>
        
        </article>
    
    <section id="embedded">
        <header><h1>Embedded content</h1></header>
        <article id="embedded__images">
        <header><h2>Images</h2></header>
        <div>
            <h3>No <code>&lt;figure&gt;</code> element</h3>
            <p><img src="//placekitten.com/480/480" alt="Image alt text"></p>
            <h3>Wrapped in a <code>&lt;figure&gt;</code> element, no <code>&lt;figcaption&gt;</code></h3>
            <figure><img src="//placekitten.com/420/420" alt="Image alt text"></figure>
            <h3>Wrapped in a <code>&lt;figure&gt;</code> element, with a <code>&lt;figcaption&gt;</code></h3>
            <figure>
            <img src="//placekitten.com/420/420" alt="Image alt text">
            <figcaption>Here is a caption for this image.</figcaption>
            </figure>
        </div>
        
        </article>
        <article id="embedded__audio">
        <header><h2>Audio</h2></header>
        <div><audio controls="">audio</audio></div>
        
        </article>
        <article id="embedded__video">
        <header><h2>Video</h2></header>
        <div><video controls="">video</video></div>
        
        </article>
        <article id="embedded__canvas">
        <header><h2>Canvas</h2></header>
        <div><canvas>canvas</canvas></div>
        
        </article>
        
        <article id="embedded__svg">
        <header><h2>Inline SVG</h2></header>
        <div><svg width="100px" height="100px"><circle cx="100" cy="100" r="100" fill="#1fa3ec"></circle></svg></div>
        
        </article>
        <article id="embedded__iframe">
        <header><h2>IFrame</h2></header>
        <div><iframe src="../"></iframe></div>
        
        </article>
    </section>
    <section id="forms">
        <header><h1>Form elements</h1></header>
        <form>
        <fieldset id="forms__input">
            <legend>Input fields</legend>
            <div class="grid gap-5 lg:gap-20 align-items-center">
                <label for="input__text_1" class="lg:col-2 lg:text-right">Text Input</label>
                <input id="input__text_1" type="text" placeholder="Text Input" class="lg:col-6">
            </div>
            <p>
            <label for="input__text">Text Input</label>
            <input id="input__text" type="text" placeholder="Text Input">
            </p>
            <p>
            <label for="input__password">Password</label>
            <input id="input__password" type="password" placeholder="Type your Password">
            </p>
            <p>
            <label for="input__webaddress">Web Address</label>
            <input id="input__webaddress" type="url" placeholder="http://yoursite.com">
            </p>
            <p>
            <label for="input__emailaddress">Email Address</label>
            <input id="input__emailaddress" type="email" placeholder="name@email.com">
            </p>
            <p>
            <label for="input__phone">Phone Number</label>
            <input id="input__phone" type="tel" placeholder="(999) 999-9999">
            </p>
            <p>
            <label for="input__search">Search</label>
            <input id="input__search" type="search" placeholder="Enter Search Term">
            </p>
            <p>
            <label for="input__text2">Number Input</label>
            <input id="input__text2" type="number" placeholder="Enter a Number">
            </p>
            <p>
            <label for="input__text3" class="error">Error</label>
            <input id="input__text3" class="is-error" type="text" placeholder="Text Input">
            </p>
            <p>
            <label for="input__text4" class="valid">Valid</label>
            <input id="input__text4" class="is-valid" type="text" placeholder="Text Input">
            </p>
            <p>
            <label for="input__disabled" class="valid">Disabled</label>
            <input id="input__disabled" disabled type="text" placeholder="Disabled Input">
            </p>
            <p>
            <label for="input__file" class="valid">File</label>
            <input id="input__file" type="File" placeholder="File Input">
            </p>
        </fieldset>
        
        <a href="#top">Top</a>
        <fieldset id="forms__select">
            <legend>Select menus</legend>
            <p>
            <label for="select">Select</label>
            <select id="select">
                <optgroup label="Option Group">
                <option>Option One</option>
                <option>Option Two</option>
                <option>Option Three</option>
                </optgroup>
            </select>
            </p>
        </fieldset>
        
        <fieldset id="forms__checkbox">
            <legend>Checkboxes</legend>
            <ul class="list list--bare">
            <li><label for="checkbox1"><input id="checkbox1" name="checkbox" type="checkbox" checked="checked"> Choice A</label></li>
            <li><label for="checkbox2"><input id="checkbox2" name="checkbox" type="checkbox"> Choice B</label></li>
            <li><label for="checkbox3"><input id="checkbox3" name="checkbox" type="checkbox"> Choice C</label></li>
            </ul>
        </fieldset>
        
        <fieldset id="forms__radio">
            <legend>Radio buttons</legend>
            <ul class="list list--bare">
            <li><label for="radio1"><input id="radio1" name="radio" type="radio" class="radio" checked="checked"> Option 1</label></li>
            <li><label for="radio2"><input id="radio2" name="radio" type="radio" class="radio"> Option 2</label></li>
            <li><label for="radio3"><input id="radio3" name="radio" type="radio" class="radio"> Option 3</label></li>
            </ul>
        </fieldset>
        
        <fieldset id="forms__textareas">
            <legend>Textareas</legend>
            <p>
            <label for="textarea">Textarea</label>
            <textarea id="textarea" rows="8" cols="48" placeholder="Enter your message here"></textarea>
            </p>
        </fieldset>
        
        <fieldset id="forms__html5">
            <legend>HTML5 inputs</legend>
            <p>
            <label for="ic">Color input</label>
            <input type="color" id="ic" value="#000000">
            </p>
            <p>
            <label for="in">Number input</label>
            <input type="number" id="in" min="0" max="10" value="5">
            </p>
            <p>
            <label for="ir">Range input</label>
            <input type="range" id="ir" value="10">
            </p>
            <p>
            <label for="idd">Date input</label>
            <input type="date" id="idd" value="1970-01-01">
            </p>
            <p>
            <label for="idm">Month input</label>
            <input type="month" id="idm" value="1970-01">
            </p>
            <p>
            <label for="idw">Week input</label>
            <input type="week" id="idw" value="1970-W01">
            </p>
            <p>
            <label for="idt">Datetime input</label>
            <input type="datetime" id="idt" value="1970-01-01T00:00:00Z">
            </p>
            <p>
            <label for="idtl">Datetime-local input</label>
            <input type="datetime-local" id="idtl" value="1970-01-01T00:00">
            </p>
            <p>
            <label for="it">Time input</label>
            <input type="time" id="it">
            </p>
        </fieldset>
        
        <fieldset id="forms__action">
            <legend>Action buttons</legend>
            <p>
            <input type="submit" value="input type=submit">
            <input type="button" value="input type=button">
            <input type="reset" value="input type=reset">
            <input type="submit" value="input disabled" disabled>
            </p>
            <p>
            <button type="submit">button type=submit</button>
            <button type="button">button type=button</button>
            <button type="reset">button type=reset</button>
            <button type="button" disabled>button disabled</button>
            </p>
        </fieldset>
        
        </form>
    </section></div>
` })}`;
}, "/Users/mineo/Workspace/CODE/A/astro-demo/src/pages/check.astro");

const $$file$6 = "/Users/mineo/Workspace/CODE/A/astro-demo/src/pages/check.astro";
const $$url$6 = "/check";

const _page10 = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
    __proto__: null,
    default: $$Check,
    file: $$file$6,
    url: $$url$6
}, Symbol.toStringTag, { value: 'Module' }));

const $$Astro$6 = createAstro();
const $$Table = createComponent(async ($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro$6, $$props, $$slots);
  Astro2.self = $$Table;
  return renderTemplate`${renderComponent($$result, "Layout", $$Doc, { "title": "Table" }, { "default": ($$result2) => renderTemplate`

${maybeRenderHead($$result2)}<h1 class="t-page__title">Table</h1>

    <div class="t-wrapper">
        <div class="mb-20">
            <h3 class="t-page__heading">Default</h3>
            <table>
                <thead>
                    <tr>
                        <th>A</th>
                        <th>B</th>
                        <th>C</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>Apple</td>
                        <td>Banana</td>
                        <td>Cake</td>
                    </tr>
                </tbody>
            </table>
        </div>


        <div class="mb-20">
            <h3 class="t-page__heading">Border less</h3>
            <table data-border="none" data-background="none">
                <thead>
                    <tr>
                        <th>A</th>
                        <th>B</th>
                        <th>C</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>Apple</td>
                        <td>Banana</td>
                        <td>Cake</td>
                    </tr>
                </tbody>
            </table>
        </div>

        <div class="mb-20">
            <h3 class="t-page__heading">Background transparent</h3>
            <table data-background="none">
                <thead>
                    <tr>
                        <th>A</th>
                        <th>B</th>
                        <th>C</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>Apple</td>
                        <td>Banana</td>
                        <td>Cake</td>
                    </tr>
                </tbody>
            </table>
        </div>

        <div class="mb-20">
            <h3 class="t-page__heading">Table Responsive</h3>
            <div data-table-responsive="xl">
                <table>
                    <thead>
                        <tr>
                            <th>A</th>
                            <th>B</th>
                            <th>C</th>
                            <th>D</th>
                            <th>E</th>
                            <th>F</th>
                            <th>G</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td>Lorem ipsum dolor sit amet consectetur adipisicing elit.</td>
                            <td>Lorem ipsum dolor sit amet consectetur adipisicing elit.</td>
                            <td>Lorem ipsum dolor sit amet consectetur adipisicing elit.</td>
                            <td>Lorem ipsum dolor sit amet consectetur adipisicing elit.</td>
                            <td>Lorem ipsum dolor sit amet consectetur adipisicing elit.</td>
                            <td>Lorem ipsum dolor sit amet consectetur adipisicing elit.</td>
                            <td>Lorem ipsum dolor sit amet consectetur adipisicing elit.</td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>
    </div>

` })}`;
}, "/Users/mineo/Workspace/CODE/A/astro-demo/src/pages/table.astro");

const $$file$5 = "/Users/mineo/Workspace/CODE/A/astro-demo/src/pages/table.astro";
const $$url$5 = "/table";

const _page11 = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
    __proto__: null,
    default: $$Table,
    file: $$file$5,
    url: $$url$5
}, Symbol.toStringTag, { value: 'Module' }));

const defaultOptions$1 = {
  outputDir: "public/assets/images",
  urlPath: "/assets/images"
};
async function generateImage(src, options) {
  const settings = Object.assign(defaultOptions$1, options);
  return await Image(src, settings);
}

const cjs = createRequire(import.meta.url);
const sharp = cjs("sharp");
const DataURIParser = cjs("datauri/parser");
const cache = {};
const defaultOptions = {
  quality: 60,
  outputDir: "src/assets/placeholders"
};
async function generatePlaceholder(src, options = defaultOptions) {
  const mergedOptions = Object.assign({}, defaultOptions, options);
  mergedOptions.outputDir = mergedOptions.outputDir.endsWith("/") ? mergedOptions.outputDir : mergedOptions.outputDir + "/";
  const hash = getHash({ path: src, options: mergedOptions });
  try {
    const existingFile = readFileSync(mergedOptions.outputDir + hash + ".placeholder", {
      encoding: "utf-8"
    });
    return JSON.parse(existingFile);
  } catch (err) {
    if (err.code === "ENOENT") {
      return await getDataURI(src, hash, mergedOptions);
    }
    throw err;
  }
}
function getHash(options) {
  const hash = createHash("sha256");
  hash.update(JSON.stringify(options));
  return hash.digest("base64url").substring(0, 5);
}
async function getDataURI(src, hash, options) {
  if (cache[src] && cache[src].quality === options.quality) {
    return cache[src];
  }
  const image = await sharp(src);
  const imageMetadata = await image.metadata();
  const imageWidth = imageMetadata.width ?? 0;
  const imageHeight = imageMetadata.height ?? 0;
  const placeholderDimension = getBitmapDimensions(imageWidth, imageHeight, options.quality);
  const buffer = await image.rotate().resize(placeholderDimension.width, placeholderDimension.height).png().toBuffer();
  const parser = new DataURIParser();
  const data = {
    dataURI: parser.format(".png", buffer).content ?? "",
    width: imageWidth,
    height: imageHeight,
    quality: options.quality
  };
  cache[src] = data;
  mkdir(options.outputDir, { recursive: true }, (err) => {
    if (err) {
      console.error(err);
    }
    writeFile(options.outputDir + hash + ".placeholder", JSON.stringify(data), (err2) => {
      if (err2) {
        console.error(err2);
      }
    });
  });
  return data;
}
function getBitmapDimensions(imgWidth, imgHeight, pixelTarget) {
  const ratioWH = imgWidth / imgHeight;
  let bitmapHeight = pixelTarget / ratioWH;
  bitmapHeight = Math.sqrt(bitmapHeight);
  const bitmapWidth = pixelTarget / bitmapHeight;
  return { width: Math.round(bitmapWidth), height: Math.round(bitmapHeight) };
}

const $$Astro$5 = createAstro();
const $$Image = createComponent(async ($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro$5, $$props, $$slots);
  Astro2.self = $$Image;
  const { src, alt, caption, options = {}, sizes = "", classes = void 0, quality = 90, placeholderOptions = {} } = Astro2.props;
  const image = await generateImage(
    src,
    Object.assign(options, {
      widths: [null],
      formats: ["avif", "webp", "png"],
      sharpWebpOptions: {
        quality
      },
      sharpAvifOptions: {
        quality
      }
    })
  );
  const placeHolder = await generatePlaceholder(src, placeholderOptions);
  const imageAttributes = {
    alt,
    sizes,
    loading: "lazy",
    decoding: "async",
    style: `background-size: cover;background-image:url(${placeHolder?.dataURI})`,
    onload: `this.style.backgroundImage='none'`
  };
  const html = Image.generateHTML(image, imageAttributes);
  const props = {
    class: classes
  };
  return renderTemplate`${maybeRenderHead($$result)}<figure${spreadAttributes(props)}>
	${renderComponent($$result, "Fragment", Fragment, {}, { "default": ($$result2) => renderTemplate`${unescapeHTML(html)}` })}
	${caption && renderTemplate`<figcaption>${caption}</figcaption>`}
</figure>`;
}, "/Users/mineo/Workspace/CODE/A/astro-demo/node_modules/astro-eleventy-img/src/Image.astro");

const $$Astro$4 = createAstro();
const $$Blog = createComponent(async ($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro$4, $$props, $$slots);
  Astro2.self = $$Blog;
  return renderTemplate`${renderComponent($$result, "Layout", $$DocNotSide, { "title": "Test" }, { "default": ($$result2) => renderTemplate`
    ${maybeRenderHead($$result2)}<div class="container">
        <h1 class="t-page__title">Test</h1>
    </div>
    <div class="container">
        <div class="c-blog-content c-blog__single--body">
            
            <h2>「てのりの」を始めるきっかけと導入の決め手</h2>
            <p>行事はすべて全力投球のひより保育園。取材に伺った1月半ばは、倉庫や部屋が発表会一色になっていました。準備のために実際の劇場に足を運んで脚本や道具づくりを行っているという先生方。</p>
            
            
            
            <p>「たいへんですけど、楽しくてこだわってつくってしまうんです。先生が楽しいと、子どもも保護者もノリがよくなって、みんなで楽しんでいます」</p>
            
            <p>
                先生方のダンスや結婚式など、子どもの枠を超えて、先生も保護者も一緒に行事を楽しみ合う文化があるひより保育園。こうしたものを配信するためにも「てのりの」はとてもありがたい存在と語ってくれました。
            </p>
            
            <p>
                元々コミュニケーションが活発だった同園が動画配信を始めたきっかけは、コロナ禍で保護者が園に入れなくなったこと。これまでは、保護者が園内に入ってリアルの雰囲気を感じることができていましたが、それができなくなってしまいました。
            </p>
            <p>
                <strong>「どうしたら以前と同じようにもっと保護者に園の雰囲気を感じてもらえるのか？」</strong>
            </p>
            
            
            <figure class="is-layout-flex wp-block-gallery-1 wp-block-gallery has-nested-images columns-default is-cropped">
            <figure class="wp-block-image size-large"><a href="">${renderComponent($$result2, "Image", $$Image, { "decoding": "async", "loading": "lazy", "data-id": "447", "src": "src/assets/images/dummy.jpg", "alt": "", "class": "wp-image-447" })}</a></figure>
            
            
            ${renderComponent($$result2, "Image", $$Image, { "src": "./src/assets/images/main/icon.jpeg", "alt": "", "width": "657", "height": "657" }, { "default": ($$result3) => renderTemplate`
            <figure class="wp-block-image size-large"><a href="src/assets/images/dummy.jpg">${renderComponent($$result3, "Image", $$Image, { "decoding": "async", "loading": "lazy", "width": "600", "height": "600", "data-id": "446", "src": "src/assets/images/dummy.jpg", "alt": "", "class": "wp-image-446" })}</a></figure>
            ` })}</figure>
            
            
            <ul>
            <li>aaaa</li>
            
            
            
            <li>aaa</li>
            
            
            
            <li>aaa
            <ul>
            <li>aaa
            <ul>
            <li></li>
            </ul>
            </li>
            </ul>
            </li>
            </ul>
            
            
            
            <ol>
            <li>あああ</li>
            
            
            
            <li>いいい</li>
            
            
            
            <li>ううう</li>
            </ol>
            
            
            
            <div class="is-layout-flex wp-block-buttons">
            <div class="wp-block-button has-custom-font-size is-style-fill has-medium-font-size"><a class="wp-block-button__link has-pale-pink-background-color has-background wp-element-button" style="border-radius:100px">ssdddsegee</a></div>
            </div>
            
            
            
            <blockquote class="wp-block-quote">
            <p>「保護者が園に入れないから始めたものだったけれど、動画を投稿し始めて、送迎の時間だけでは感じられないものを保護者と共有できる喜びを感じています。日常を切り出して成長や生活の積み重ねを残していけることは歴史であり宝物。これからもたくさん日々を投稿していきたいです！」</p></blockquote>
            
            
            <blockquote class="wp-block-quote">
                <ol>
                    <li>あああ</li>
                    
                    
                    
                    <li>いいい</li>
                    
                    
                    
                    <li>ううう</li>
                    </ol>
            </blockquote>
<pre class="wp-block-code"><code class="no-hljs">import Layout from '/src/layouts/Doc-NotSide.astro';
import Image  from 'astro-eleventy-img';import Layout from '/src/layouts/Doc-NotSide.astro';
import Image  from 'astro-eleventy-img';import Layout from '/src/layouts/Doc-NotSide.astro';
import Image  from 'astro-eleventy-img';import Layout from '/src/layouts/Doc-NotSide.astro';import Image  from 'astro-eleventy-img';import Layout from '/src/layouts/Doc-NotSide.astro';import Image  from 'astro-eleventy-img';import Layout from '/src/layouts/Doc-NotSide.astro';import Image  from 'astro-eleventy-img';
</code></pre>
            
            
            
            <figure class="wp-block-pullquote"><blockquote><p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Omnis cupiditate ad nesciunt culpa eius debitis, nihil, accusamus aspernatur illo accusantium sint officiis nostrum vero quis minima dolore consequatur nisi sed.</p><cite>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Quisquam tempore, delectus quis et non id magnam. Corporis, possimus? Culpa eaque, sapiente deserunt amet natus voluptatem laboriosam dolorum animi necessitatibus nulla.</cite></blockquote></figure>
            
            
            
            <div class="wp-block-cover is-light"><span aria-hidden="true" class="wp-block-cover__background has-background-dim"></span>${renderComponent($$result2, "Image", $$Image, { "decoding": "async", "loading": "lazy", "width": "713", "height": "403", "class": "wp-block-cover__image-background wp-image-274", "alt": "", "src": "src/assets/images/dummy.jpg", "data-object-fit": "cover" }, { "default": ($$result3) => renderTemplate`<div class="wp-block-cover__inner-container">
            <p class="has-text-align-center has-large-font-size">aaaaaa</p>
            </div>` })}</div>
            
            
            ${renderComponent($$result2, "Image", $$Image, { "src": "src/assets/images/dummy.jpg", "alt": "" }, { "default": ($$result3) => renderTemplate`

            <figure class="wp-block-embed is-type-video is-provider-youtube wp-block-embed-youtube wp-embed-aspect-16-9 wp-has-aspect-ratio"><div class="wp-block-embed__wrapper">
            <iframe loading="lazy" title="【4人実況】全員ぶっ壊れた狂気の頭くるくるくるりん - 完全クリア編 -" width="500" height="281" src="https://www.youtube.com/embed/MEgvPnPnU7E?feature=oembed" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen=""></iframe>
            </div></figure>
            
            
            
            <figure class="wp-block-embed is-type-wp-embed is-provider-てのりの-園と保護者の保育動画アプリ wp-block-embed-てのりの-園と保護者の保育動画アプリ"><div class="wp-block-embed__wrapper">
            <blockquote class="wp-embedded-content" data-secret="JorFxXq9pq" style="display: none;"><a href="https://tenorino.local.localhost/case/test/">test</a></blockquote><iframe class="wp-embedded-content" sandbox="allow-scripts" security="restricted" title="“test” — てのりの - 園と保護者の保育動画アプリ" src="https://tenorino.local.localhost/case/test/embed/#?secret=Ko3ObsLjpK#?secret=JorFxXq9pq" data-secret="JorFxXq9pq" width="500" height="200" frameborder="0" marginwidth="0" marginheight="0" scrolling="no"></iframe>
            </div></figure>
        ` })}
        
    </div>
</div>` })}`;
}, "/Users/mineo/Workspace/CODE/A/astro-demo/src/pages/blog.astro");

const $$file$4 = "/Users/mineo/Workspace/CODE/A/astro-demo/src/pages/blog.astro";
const $$url$4 = "/blog";

const _page12 = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
    __proto__: null,
    default: $$Blog,
    file: $$file$4,
    url: $$url$4
}, Symbol.toStringTag, { value: 'Module' }));

const $$Astro$3 = createAstro();
const $$Grid = createComponent(async ($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro$3, $$props, $$slots);
  Astro2.self = $$Grid;
  return renderTemplate`${renderComponent($$result, "Layout", $$Doc, { "title": "Grid System" }, { "default": ($$result2) => renderTemplate`
    ${maybeRenderHead($$result2)}<h1 class="t-page__title">Grid System</h1>
    <h2 class="t-section__heading">Configuration</h2>
    <p><span class="em">src/assets/scss/global/_config.scss</span>ファイルでGrid Systemを使用するかどうかを設定可能です。</p>
    <pre class="code" data-file-path="src/assets/scss/global/_config.scss"><code class="SCSS">// Grid System Utility を使うかどうか
$enable-grid: true;</code></pre>

    <p><span class="em">src/assets/scss/global/_variables.scss</span>ファイルでグリッドのカラム数やグリッドのデフォルトのGapを設定可能です。</p>
    <pre class="code" data-file-path="src/assets/scss/global/_variables.scss"><code class="SCSS">// グリッドのカラム数
$grid-columns: 12;
// グリッドの縦Gap
$grid-rows-gap: 15px;
// グリッドの横Gap
$grid-columns-gap: 15px;
</code></pre>

    <section class="t-section">
        <h2 class="t-section__heading">Cols</h2>
          
        <p class="mt-10">
            <span class="em">.grid.cols-[number]</span>で子要素を横並びにできます。
        </p>
        <section>
            <h3 class="t-section__title">2つ横並び</h3>
            <pre class="code mt-10"><code>&lt;div class=&quot;grid cols-2&quot;&gt;
    &lt;div&gt;1&lt;/div&gt;
    &lt;div&gt;2&lt;/div&gt;
&lt;/div&gt;</code></pre>
            <div class="grid cols-2 gap-20">
                <div class="t-dummy">1</div>
                <div class="t-dummy">2</div>
            </div>
        </section>

        <section>
            <h3 class="t-section__title">5つ横並び</h3>
            <pre class="code mt-10 language-html"><code>&lt;div class=&quot;grid cols-5&quot;&gt;
    &lt;div&gt;1&lt;/div&gt;
    &lt;div&gt;2&lt;/div&gt;
    &lt;div&gt;3&lt;/div&gt;
    &lt;div&gt;4&lt;/div&gt;
    &lt;div&gt;5&lt;/div&gt;
&lt;/div&gt;</code></pre>
            <div class="grid cols-5 gap-20">
                <div class="t-dummy">1</div>
                <div class="t-dummy">2</div>
                <div class="t-dummy">3</div>
                <div class="t-dummy">4</div>
                <div class="t-dummy">5</div>
            </div>
        </section>


        <section>
            <h3 class="t-section__title">最大12カラム</h3>
            <pre class="code mt-10 language-html"><code>&lt;div class=&quot;grid cols-12&quot;&gt;
    &lt;div&gt;1&lt;/div&gt;
    &lt;div&gt;2&lt;/div&gt;
    &lt;div&gt;3&lt;/div&gt;
    &lt;div&gt;4&lt;/div&gt;
    &lt;div&gt;5&lt;/div&gt;
    &lt;div&gt;6&lt;/div&gt;
    &lt;div&gt;7&lt;/div&gt;
    &lt;div&gt;8&lt;/div&gt;
    &lt;div&gt;9&lt;/div&gt;
    &lt;div&gt;10&lt;/div&gt;
    &lt;div&gt;11&lt;/div&gt;
    &lt;div&gt;12&lt;/div&gt;
&lt;/div&gt;</code></pre>
            <div class="grid cols-12 mt-20">
                <div class="t-dummy">1</div>
                <div class="t-dummy">2</div>
                <div class="t-dummy">3</div>
                <div class="t-dummy">4</div>
                <div class="t-dummy">5</div>
                <div class="t-dummy">6</div>
                <div class="t-dummy">7</div>
                <div class="t-dummy">8</div>
                <div class="t-dummy">9</div>
                <div class="t-dummy">10</div>
                <div class="t-dummy">11</div>
                <div class="t-dummy">12</div>
            </div>
        </section>

        <section>
            <h3 class="t-section__title">CSS変数対応</h3>
            <p>style属性に直接変数を指定することでカラム数を変更することができます。<br>
            <small class="t-note">※デフォルトでは.colsが12カラム分のclassしか存在しないことに注意してください。</small></p>
            <pre class="code mt-10 language-html"><code>&lt;div class=&quot;grid cols-6&quot; style=&quot;--grid-columns:6&quot;&gt;
    &lt;div&gt;1&lt;/div&gt;
    &lt;div&gt;2&lt;/div&gt;
    &lt;div&gt;3&lt;/div&gt;
    &lt;div&gt;4&lt;/div&gt;
    &lt;div&gt;5&lt;/div&gt;
    &lt;div&gt;6&lt;/div&gt;
&lt;/div&gt;</code></pre>
            <div class="grid cols-6 mt-20" style="--grid-columns:6">
                <div class="t-dummy">1</div>
                <div class="t-dummy">2</div>
                <div class="t-dummy">3</div>
                <div class="t-dummy">4</div>
                <div class="t-dummy">5</div>
                <div class="t-dummy">6</div>
            </div>
        </section>
        
        <section>
            <h3 class="t-section__title">レスポンシブ対応</h3>
                <p class="mt-10">
                    <span class="em">.(xs|sm|md|lg|xl|2xl|3xl):cols-[number]</span>で対応したブレイクポイント以上で横並びにできます。
                </p>
                <pre class="code language-html"><code>&lt;!-- 768px以上で2つ、1280px以上で4つの横並び --&gt;
&lt;div class=&quot;grid md:cols-2 xl:cols-4&quot;&gt;
    &lt;div&gt;1&lt;/div&gt;
    &lt;div&gt;2&lt;/div&gt;
    &lt;div&gt;3&lt;/div&gt;
    &lt;div&gt;4&lt;/div&gt;
&lt;/div&gt;</code></pre>
        <div class="grid md:cols-2 xl:cols-4">
            <div class="t-dummy">1</div>
            <div class="t-dummy">2</div>
            <div class="t-dummy">3</div>
            <div class="t-dummy">4</div>
        </div>
        </section>
    </section>
    
    <section class="t-section">
        <h3 class="t-section__heading">Col / Row</h3>
        <p class="mt-10">
            従来のGrid System同様、子要素に12分割のいくつ分を使用するかを指定することでサイズを指定することができます。
        </p>

        <pre class="code language-html"><code>&lt;div class=&quot;grid&quot;&gt;
    &lt;div class=&quot;col-2&quot;&gt;1&lt;/div&gt;
    &lt;div class=&quot;col-4&quot;&gt;2&lt;/div&gt;
    &lt;div class=&quot;col-6&quot;&gt;3&lt;/div&gt;
&lt;/div&gt;</code></pre>

        <div class="grid mt-20">
            <div class="t-dummy col-2">1</div>
            <div class="t-dummy col-4">2</div>
            <div class="t-dummy col-6">3</div>
        </div>

        <pre class="code language-html mt-40"><code>&lt;!-- 1024px以上で 4/12 と 8/12 の横並び --&gt;
&lt;div class=&quot;grid&quot;&gt;
    &lt;div class=&quot;lg:col-4&quot;&gt;1&lt;/div&gt;
    &lt;div class=&quot;lg:col-8&quot;&gt;
        &lt;div class=&quot;grid&quot;&gt;
            &lt;div class=&quot;col-4&quot;&gt;2&lt;/div&gt;
            &lt;div class=&quot;col-8&quot;&gt;3&lt;/div&gt;
        &lt;/div&gt;
    &lt;/div&gt;
&lt;/div&gt;</code></pre>

        <div class="grid mt-20">
            <div class="t-dummy lg:col-4">1</div>
            <div class="t-dummy lg:col-8">

                <div class="grid">
                    <div class="t-dummy col-4">2</div>
                    <div class="t-dummy col-8">3</div>
                </div>
            </div>
        </div>

        <p class="mt-40">
            縦をいくつ分使用するかを<span class="em">.row-[number]</span>で指定できます。
        </p>
        <pre class="code language-html"><code>&lt;div class=&quot;grid cols-2&quot;&gt;
    &lt;div class=&quot;row-2&quot;&gt;1&lt;/div&gt;
    &lt;div&gt;2&lt;/div&gt;
    &lt;div&gt;3&lt;/div&gt;
&lt;/div&gt;</code></pre>
        <div class="grid cols-2 mt-20">
            <div class="t-dummy row-2">Lorem, ipsum dolor sit amet consectetur adipisicing elit. Minus dicta officiis tenetur ab nam, possimus praesentium provident et suscipit natus, molestiae magni tempore laborum culpa reiciendis eius esse sit tempora.Lorem, ipsum dolor sit amet consectetur adipisicing elit. Minus dicta officiis tenetur ab nam, possimus praesentium provident et suscipit natus, molestiae magni tempore laborum culpa reiciendis eius esse sit tempora.</div>
            <div class="t-dummy">2</div>
            <div class="t-dummy">3</div>
        </div>

        <h3 class="t-section__heading">Auto Rows</h3>
        <p class="mt-10">
            すべての高さを揃えたい場合は<span class="em">.auto-rows-1fr</span>を指定することで高さを揃えることができます。
        </p>
        <pre class="code language-html"><code>&lt;div class=&quot;grid cols-2 auto-rows-1fr&quot;&gt;
    &lt;div class=&quot;row-2&quot;&gt;1&lt;/div&gt;
    &lt;div&gt;2&lt;/div&gt;
    &lt;div&gt;Lorem, ipsum dolor...&lt;/div&gt;
&lt;/div&gt;</code></pre>
        <div class="grid cols-2 auto-rows-1fr mt-20">
            <div class="t-dummy row-2">1</div>
            <div class="t-dummy">2</div>
            <div class="t-dummy">Lorem, ipsum dolor sit amet consectetur adipisicing elit. Minus dicta officiis tenetur ab nam, possimus praesentium provident et suscipit natus, molestiae magni tempore laborum culpa reiciendis eius esse sit tempora.</div>
        </div>

        <p class="mt-40">
            <span class="em">auto-rows</span>もレスポンシブに対応しています。<br>
            <span class="em">.auto-rows-min</span>で行ごとの高さに揃います。
        </p>
        <pre class="code language-html"><code>&lt;!-- 全体では高さを揃え、768px〜1023.98pxで高さを揃えない --&gt;
&lt;div class=&quot;grid md:cols-3 auto-rows-1fr md:auto-rows-min lg:auto-rows-1fr&quot;&gt;
    &lt;div&gt;Lorem, ipsum dolor...&lt;/div&gt;
    &lt;div&gt;2&lt;/div&gt;
    &lt;div&gt;3&lt;/div&gt;
    &lt;div&gt;4&lt;/div&gt;
    &lt;div&gt;5&lt;/div&gt;
    &lt;div&gt;6&lt;/div&gt;
&lt;/div&gt;</code></pre>
        <div class="grid md:cols-3 auto-rows-1fr md:auto-rows-min lg:auto-rows-1fr mt-20">
            <div class="t-dummy">Lorem, ipsum dolor sit amet consectetur adipisicing elit. Minus dicta officiis tenetur ab nam, possimus praesentium provident et suscipit natus, molestiae magni tempore laborum culpa reiciendis eius esse sit tempora.</div>
            <div class="t-dummy">2</div>
            <div class="t-dummy">3</div>
            <div class="t-dummy">4</div>
            <div class="t-dummy">5</div>
            <div class="t-dummy">6</div>
        </div>

    </section>

    <section class="t-section">
        <h3 class="t-section__heading">Gap</h3>
        <p>
            .gap-[size]で各要素の隙間を設定できます。<br>
            <small class="t-note">※こちらは一定の余白にしか対応していないので離れた要素を横並びにしたい場合はFlexboxのspace-betweenなど、個別のスタイルを使用してください。</small>
        </p>
        <pre class="code language-html"><code>&lt;div class=&quot;grid cols-3 gap-50&quot;&gt;
    &lt;div&gt;1&lt;/div&gt;
    &lt;div&gt;2&lt;/div&gt;
    &lt;div&gt;3&lt;/div&gt;
&lt;/div&gt;</code></pre>
        <div class="grid cols-3 gap-50">
            <div class="t-dummy">1</div>
            <div class="t-dummy">2</div>
            <div class="t-dummy">3</div>
        </div>

        <section>
            <h3 class="t-section__title">Col Gap / Row Gap</h3>
                <p class="mt-10">
                    上下/左右を個別で取りたい場合は<span class="em">.gap-(x|y)-[size]</span>で指定可能です。
                </p>
                <pre class="code language-html"><code>&lt;div class=&quot;grid cols-3 gap-x-20 gap-y-0&quot;&gt;
    &lt;div&gt;1&lt;/div&gt;
    &lt;div&gt;2&lt;/div&gt;
    &lt;div&gt;3&lt;/div&gt;
    &lt;div&gt;4&lt;/div&gt;
    &lt;div&gt;5&lt;/div&gt;
    &lt;div&gt;6&lt;/div&gt;
&lt;/div&gt;</code></pre>
            <div class="grid cols-3 gap-x-20 gap-y-0">
                <div class="t-dummy">1</div>
                <div class="t-dummy">2</div>
                <div class="t-dummy">3</div>
                <div class="t-dummy">4</div>
                <div class="t-dummy">5</div>
                <div class="t-dummy">6</div>
            </div>
        </section>

        <section>
            <h3 class="t-section__title">レスポンシブ対応</h3>
                <p class="mt-10">
                    <span class="em">.(xs|sm|md|lg|xl|2xl|3xl):gap-(x|y)-[number]</span>で対応したブレイクポイント以上での余白を指定できます。
                </p>
                <pre class="code language-html"><code>&lt;!-- 768px以上で左右の余白が30px、1400px以上で上下の余白が20px --&gt;
&lt;div class=&quot;grid cols-3 gap-10 md:gap-x-30 2xl:gap-y-20&quot;&gt;
    &lt;div&gt;1&lt;/div&gt;
    &lt;div&gt;2&lt;/div&gt;
    &lt;div&gt;3&lt;/div&gt;
    &lt;div&gt;4&lt;/div&gt;
    &lt;div&gt;5&lt;/div&gt;
    &lt;div&gt;6&lt;/div&gt;
&lt;/div&gt;</code></pre>
        <div class="grid md:cols-2 xl:cols-4 ap-10 md:gap-x-30 2xl:gap-y-20">
            <div class="t-dummy">1</div>
            <div class="t-dummy">2</div>
            <div class="t-dummy">3</div>
            <div class="t-dummy">4</div>
            <div class="t-dummy">5</div>
            <div class="t-dummy">6</div>
        </div>
        </section>

        <section>
            <h3 class="t-section__title">Sass変数での設定</h3>
                <p class="mt-10">
                    <span class="em">src/assets/scss/global/_valiables.scss</span>でGapの設定が可能です。
                </p>
                <pre class="code language-SCSS" data-file-path="src/assets/scss/global/_valiables.scss"><code>// Grid gapの設定 keyがClass名になる
$gaps: (
    0: 0px,
    5: 5px,
    10: 10px,
    15: 15px,
    20: 20px,
    25: 25px,
    30: 30px,
    35: 35px,
    40: 40px,
    45: 45px,
    50: 50px
    // ... any
);</code></pre>
        </section>

    </section>

  
    <section class="t-section">
        <h3 class="t-section__heading">Starts</h3>
        <p class="mt-10">
            <span class="em">.start-[number]</span>でオフセットを指定できます。
        </p>
        <pre class="code"><code>&lt;div class=&quot;grid&quot;&gt;
    &lt;div class=&quot;col-10 start-1&quot;&gt;1&lt;/div&gt;
    &lt;div class=&quot;col-8 start-2&quot;&gt;2&lt;/div&gt;
    &lt;div class=&quot;col-6 start-3&quot;&gt;3&lt;/div&gt;
    &lt;div class=&quot;col-4 start-4&quot;&gt;4&lt;/div&gt;
    &lt;div class=&quot;col-2 start-5&quot;&gt;5&lt;/div&gt;
&lt;/div&gt;</code></pre>
        <div class="grid gap-y-5">
            <div class="t-dummy col-10 start-1">1</div>
            <div class="t-dummy col-8 start-2">2</div>
            <div class="t-dummy col-6 start-3">3</div>
            <div class="t-dummy col-4 start-4">4</div>
            <div class="t-dummy col-2 start-5">5</div>
        </div>
        <pre class="code mt-40"><code>&lt;div class=&quot;grid&quot;&gt;
    &lt;div class=&quot;lg:col-6 lg:start-6&quot;&gt;1&lt;/div&gt;
&lt;/div&gt;</code></pre>
        <div class="grid mt-20">
            <div class="t-dummy lg:col-6 lg:start-6">1</div>
        </div>
    
    </section>   
    
    <section class="t-section">
        <h3 class="t-section__heading">Order</h3>   
        <p class="mt-10">
            <span class="em">.order-[number]</span>で並び順を指定できます。<br>
            数値を指定した場合、全てにしてしないと先頭に持ってこられない場合があります。
        </p>
        <pre class="code"><code>&lt;div class=&quot;grid cols-3&quot;&gt;
    &lt;div class=&quot;order-6&quot;&gt;1&lt;/div&gt;
    &lt;div class=&quot;order-5&quot;&gt;2&lt;/div&gt;
    &lt;div class=&quot;order-4&quot;&gt;3&lt;/div&gt;
    &lt;div class=&quot;order-3&quot;&gt;4&lt;/div&gt;
    &lt;div class=&quot;order-2&quot;&gt;5&lt;/div&gt;
    &lt;div class=&quot;order-1&quot;&gt;6&lt;/div&gt;
&lt;/div&gt; </code></pre>
        <div class="grid cols-3 mt-20">
            <div class="t-dummy order-6">1</div>
            <div class="t-dummy order-5">2</div>
            <div class="t-dummy order-4">3</div>
            <div class="t-dummy order-3">4</div>
            <div class="t-dummy order-2">5</div>
            <div class="t-dummy order-1">6</div>
        </div>
        <p class="mt-40">
            <span class="em">.order-first</span>と<span class="em">.order-last</span>で先頭と末尾に移動させることができます。
        </p>
        <pre class="code"><code>&lt;div class=&quot;grid lg:cols-2&quot;&gt;
    &lt;div class=&quot;lg:order-last&quot;&gt;1&lt;/div&gt;
    &lt;div class=&quot;lg:order-first&quot;&gt;2&lt;/div&gt;
&lt;/div&gt;</code></pre>
        
        <div class="grid lg:cols-2 mt-20">
            <div class="t-dummy lg:order-last">1</div>
            <div class="t-dummy lg:order-first">2</div>
        </div>
        
        
    </section>


` })}`;
}, "/Users/mineo/Workspace/CODE/A/astro-demo/src/pages/grid.astro");

const $$file$3 = "/Users/mineo/Workspace/CODE/A/astro-demo/src/pages/grid.astro";
const $$url$3 = "/grid";

const _page13 = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
    __proto__: null,
    default: $$Grid,
    file: $$file$3,
    url: $$url$3
}, Symbol.toStringTag, { value: 'Module' }));

const $$Astro$2 = createAstro();
const $$Hide = createComponent(async ($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro$2, $$props, $$slots);
  Astro2.self = $$Hide;
  return renderTemplate`${renderComponent($$result, "Layout", $$Doc, { "title": "Hide" }, { "default": ($$result2) => renderTemplate`
${maybeRenderHead($$result2)}<h1 class="t-page__title">Hide</h1>

<section class="t-section">
    <h2 class="t-section__heading">Configuration</h2>
    <p><span class="em">src/assets/scss/global/_config.scss</span>ファイルでHideを使用するかどうかを設定可能です。</p>
    <pre class="code" data-file-path="src/assets/scss/global/_config.scss"><code class="SCSS">// Hide Utility を使うかどうか
$enable-hide: true;</code></pre>
   
</section>
<section class="t-section">

    <h3 class="t-section__title">指定したWindow幅以上で非表示</h3>
    <pre class="code language-HTML mt-10"><code>&lt;div class=&quot;hide&quot;&gt;hide&lt;/div&gt;
&lt;!-- 常に非表示 --&gt;

&lt;div class=&quot;xs:hide&quot;&gt;xs:hide&lt;/div&gt;
&lt;!-- 414px以上で非表示 --&gt;

&lt;div class=&quot;sm:hide&quot;&gt;sm:hide&lt;/div&gt;
&lt;!-- 576px以上で非表示 --&gt;

&lt;div class=&quot;md:hide&quot;&gt;md:hide&lt;/div&gt;
&lt;!-- 768px以上で非表示 --&gt;

&lt;div class=&quot;lg:hide&quot;&gt;lg:hide&lt;/div&gt;
&lt;!-- 1024px以上で非表示 --&gt;

&lt;div class=&quot;xl:hide&quot;&gt;xl:hide&lt;/div&gt;
&lt;!-- 1280px以上で非表示 --&gt;

&lt;div class=&quot;2xl:hide&quot;&gt;2xl:hide&lt;/div&gt;
&lt;!-- 1400px以上で非表示 --&gt;

&lt;div class=&quot;3xl:hide&quot;&gt;3xl:hide&lt;/div&gt;
&lt;!-- 1600px以上で非表示 --&gt;</code></pre>

    <div class="t-dummy hide">hide</div>
    <div class="t-dummy xs:hide">xs:hide</div>
    <div class="t-dummy sm:hide">sm:hide</div>
    <div class="t-dummy md:hide">md:hide</div>
    <div class="t-dummy lg:hide">lg:hide</div>
    <div class="t-dummy xl:hide">xl:hide</div>
    <div class="t-dummy 2xl:hide">2xl:hide</div>
    <div class="t-dummy 3xl:hide">3xl:hide</div>

    <h3 class="t-section__title">指定したWindow幅以下で非表示</h3>
    <pre class="code language-HTML mt-10"><code>&lt;div class=&quot;-xs:hide&quot;&gt;-xs:hide&lt;/div&gt;
&lt;!-- 413.98px以下で非表示 --&gt;

&lt;div class=&quot;-sm:hide&quot;&gt;-sm:hide&lt;/div&gt;
&lt;!-- 575.98px以下で非表示 --&gt;

&lt;div class=&quot;-md:hide&quot;&gt;-md:hide&lt;/div&gt;
&lt;!-- 767.98px以下で非表示 --&gt;

&lt;div class=&quot;-lg:hide&quot;&gt;-lg:hide&lt;/div&gt;
&lt;!-- 1023.98px以下で非表示 --&gt;

&lt;div class=&quot;-xl:hide&quot;&gt;-xl:hide&lt;/div&gt;
&lt;!-- 1279.98px以下で非表示 --&gt;

&lt;div class=&quot;-2xl:hide&quot;&gt;-2xl:hide&lt;/div&gt;
&lt;!-- 1399.98px以下で非表示 --&gt;

&lt;div class=&quot;-3xl:hide&quot;&gt;-3xl:hide&lt;/div&gt;
&lt;!-- 1599.98px以下で非表示 --&gt;</code></pre>

    <div class="t-dummy -xs:hide">-xs:hide</div>
    <div class="t-dummy -sm:hide">-sm:hide</div>
    <div class="t-dummy -md:hide">-md:hide</div>
    <div class="t-dummy -lg:hide">-lg:hide</div>
    <div class="t-dummy -xl:hide">-xl:hide</div>
    <div class="t-dummy -2xl:hide">-2xl:hide</div>
    <div class="t-dummy -3xl:hide">-3xl:hide</div>
    
    <h3 class="t-section__title">指定したWindow幅の間で非表示</h3>
    <pre class="code language-HTML mt-10"><code>&lt;div class=&quot;xs:only-hide&quot;&gt;xs:only-hide&lt;/div&gt;
&lt;!-- 414px 〜 575.98pxで非表示 --&gt;

&lt;div class=&quot;sm:only-hide&quot;&gt;sm:only-hide&lt;/div&gt;
&lt;!-- 576px 〜 767.98pxで非表示 --&gt;

&lt;div class=&quot;md:only-hide&quot;&gt;md:only-hide&lt;/div&gt;
&lt;!-- 768px 〜 1023.98pxで非表示 --&gt;

&lt;div class=&quot;lg:only-hide&quot;&gt;lg:only-hide&lt;/div&gt;
&lt;!-- 1024px 〜 1279.98pxで非表示 --&gt;

&lt;div class=&quot;xl:only-hide&quot;&gt;xl:only-hide&lt;/div&gt;
&lt;!-- 1280px 〜 1399.98pxで非表示 --&gt;

&lt;div class=&quot;2xl:only-hide&quot;&gt;2xl:only-hide&lt;/div&gt;
&lt;!-- 1400px 〜 1599.98pxで非表示 --&gt;</code></pre>
    <div class="t-dummy xs:only-hide">xs:only-hide</div>
    <div class="t-dummy sm:only-hide">sm:only-hide</div>
    <div class="t-dummy md:only-hide">md:only-hide</div>
    <div class="t-dummy lg:only-hide">lg:only-hide</div>
    <div class="t-dummy xl:only-hide">xl:only-hide</div>
    <div class="t-dummy 2xl:only-hide">2xl:only-hide</div>

</section>

` })}`;
}, "/Users/mineo/Workspace/CODE/A/astro-demo/src/pages/hide.astro");

const $$file$2 = "/Users/mineo/Workspace/CODE/A/astro-demo/src/pages/hide.astro";
const $$url$2 = "/hide";

const _page14 = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
    __proto__: null,
    default: $$Hide,
    file: $$file$2,
    url: $$url$2
}, Symbol.toStringTag, { value: 'Module' }));

const $$Astro$1 = createAstro();
const $$Text = createComponent(async ($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro$1, $$props, $$slots);
  Astro2.self = $$Text;
  return renderTemplate`${renderComponent($$result, "Layout", $$Doc, { "title": "Text" }, { "default": ($$result2) => renderTemplate`
${maybeRenderHead($$result2)}<h1 class="t-page__title">Text</h1>

<section class="t-section">
    <h2 class="t-section__heading">Configuration</h2>
    <p><span class="em">src/assets/scss/global/_config.scss</span>ファイルでHideを使用するかどうかを設定可能です。</p>
    <pre class="code" data-file-path="src/assets/scss/global/_config.scss"><code class="SCSS">// Text Utility を使うかどうか
$enable-text: true;</code></pre>
   
</section>
<section class="t-section">

    <h3 class="t-section__title">Text alignment</h3>
    <p><span class="em">.(xs|sm|md|lg|xl|2xl|3xl):text-(left|center|right|justify)</span>で指定可能です。</p>
    <pre class="code language-HTML mt-10"><code>&lt;div class=&quot;text-center&quot;&gt;text-center&lt;/div&gt;
&lt;!-- 常にtext-align:center --&gt;

&lt;div class=&quot;xs:text-center&quot;&gt;xs:text-center&lt;/div&gt;
&lt;!-- 414px以上でtext-align:center --&gt;

&lt;div class=&quot;sm:text-center&quot;&gt;sm:text-center&lt;/div&gt;
&lt;!-- 576px以上でtext-align:center --&gt;

&lt;div class=&quot;md:text-center&quot;&gt;md:text-center&lt;/div&gt;
&lt;!-- 768px以上でtext-align:center --&gt;

&lt;div class=&quot;lg:text-center&quot;&gt;lg:text-center&lt;/div&gt;
&lt;!-- 1024px以上でtext-align:center --&gt;

&lt;div class=&quot;xl:text-center&quot;&gt;xl:text-center&lt;/div&gt;
&lt;!-- 1280px以上でtext-align:center --&gt;

&lt;div class=&quot;2xl:text-center&quot;&gt;2xl:text-center&lt;/div&gt;
&lt;!-- 1300px以上でtext-align:center --&gt;

&lt;div class=&quot;3xl:text-center&quot;&gt;3xl:text-center&lt;/div&gt;
&lt;!-- 1500px以上でtext-align:center --&gt;</code></pre>

    <div class="text-center">text-center</div>
    <div class="xs:text-center">xs:text-center</div>
    <div class="sm:text-center">sm:text-center</div>
    <div class="md:text-center">md:text-center</div>
    <div class="lg:text-center">lg:text-center</div>
    <div class="xl:text-center">xl:text-center</div>
    <div class="2xl:text-center">2xl:text-center</div>
    <div class="3xl:text-center">3xl:text-center</div>

    <h3 class="t-section__title">指定したWindow幅以下で適用させたい場合</h3>
    <p>指定したWindow幅以下で適用させたい場合は<span class="em">.-(xs|sm|md|lg|xl|2xl|3xl):text-(left|center|right|justify)</span>で指定可能です。</p>
    
    <pre class="code language-HTML mt-10"><code>&lt;div class=&quot;-xs:text-right&quot;&gt;-xs:text-right&lt;/div&gt;
&lt;!-- 413.98px以下でtext-align:right --&gt;

&lt;div class=&quot;-sm:text-right&quot;&gt;-sm:text-right&lt;/div&gt;
&lt;!-- 575.98px以下でtext-align:right --&gt;

&lt;div class=&quot;-md:text-right&quot;&gt;-md:text-right&lt;/div&gt;
&lt;!-- 767.98px以下でtext-align:right --&gt;

&lt;div class=&quot;-lg:text-right&quot;&gt;-lg:text-right&lt;/div&gt;
&lt;!-- 1023.98px以下でtext-align:right --&gt;

&lt;div class=&quot;-xl:text-right&quot;&gt;-xl:text-right&lt;/div&gt;
&lt;!-- 1279.98px以下でtext-align:right --&gt;

&lt;div class=&quot;-2xl:text-right&quot;&gt;-2xl:text-right&lt;/div&gt;
&lt;!-- 1399.98px以下でtext-align:right --&gt;

&lt;div class=&quot;-3xl:text-right&quot;&gt;-3xl:text-right&lt;/div&gt;
&lt;!-- 1599.98px以下でtext-align:right --&gt;</code></pre>

<div class="-xs:text-right">-xs:text-right</div>
<div class="-sm:text-right">-sm:text-right</div>
<div class="-md:text-right">-md:text-right</div>
<div class="-lg:text-right">-lg:text-right</div>
<div class="-xl:text-right">-xl:text-right</div>
<div class="-2xl:text-right">-2xl:text-right</div>
<div class="-3xl:text-right">-3xl:text-right</div>

    <h3 class="t-section__title">Text transform</h3>
    <p>英字の大文字・小文字・単語の先頭を大文字にするには.text-(upper|lower|cap)を指定します。</p>
    <pre class="code language-HTML mt-10"><code>&lt;div class=&quot;text-upper&quot;&gt;Text Transform Uppercase&lt;/div&gt;
&lt;div class=&quot;text-lower&quot;&gt;Text Transform Lowercase&lt;/div&gt;
&lt;div class=&quot;text-cap&quot;&gt;text transform capitalize&lt;/div&gt;</code></pre>
    <div class="text-upper">Text Transform Uppercase</div>
    <div class="text-lower">Text Transform Lowercase</div>
    <div class="text-cap">text transform capitalize</div>

</section>

` })}`;
}, "/Users/mineo/Workspace/CODE/A/astro-demo/src/pages/text.astro");

const $$file$1 = "/Users/mineo/Workspace/CODE/A/astro-demo/src/pages/text.astro";
const $$url$1 = "/text";

const _page15 = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
    __proto__: null,
    default: $$Text,
    file: $$file$1,
    url: $$url$1
}, Symbol.toStringTag, { value: 'Module' }));

const $$Astro = createAstro();
const $$Tab = createComponent(async ($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$Tab;
  return renderTemplate`${renderComponent($$result, "Layout", $$Doc, {}, { "default": ($$result2) => renderTemplate`
${maybeRenderHead($$result2)}<div class="py-30">
    
    <h1 class="t-page__title">Tab</h1>
    
    <div class="t-wrapper">
        <div class="mb-20">
            <h3 class="t-page__heading">Default</h3>
            <div class="c-tab" data-tab>
                <div class="c-tab__nav" data-tab-list>
                    <button data-tab-item aria-controls="tab01" type="button" class="c-tab__nav--item">tab01</button>
                    <button data-tab-item aria-controls="tab02" type="button" class="c-tab__nav--item">tab02</button>
                    <button data-tab-item aria-controls="tab03" type="button" class="c-tab__nav--item">tab03</button>
                </div>
            
                <div data-tab-pane id="tab01" class="c-tab__pane">
                    <h4>Tab01</h4>
                    <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Architecto unde consequatur accusamus quae atque? Distinctio, necessitatibus impedit ipsum, itaque id corrupti error, sunt odio facere architecto suscipit aliquam veniam delectus?</p>
                </div>
                <div data-tab-pane id="tab02" class="c-tab__pane">
                    <h4>Tab02</h4>
                    <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Architecto unde consequatur accusamus quae atque? Distinctio, necessitatibus impedit ipsum, itaque id corrupti error, sunt odio facere architecto suscipit aliquam veniam delectus?</p>
                </div>
                <div data-tab-pane id="tab03" class="c-tab__pane">
                    <h4>Tab03</h4>
                    <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Architecto unde consequatur accusamus quae atque? Distinctio, necessitatibus impedit ipsum, itaque id corrupti error, sunt odio facere architecto suscipit aliquam veniam delectus?</p>
                </div>
            </div>
            
            <div class="pt-20">
                <p>
                    [data-tab]でwrapした要素内にある[data-tab-item]をトリガーとし、[data-tab-item]のaria-controls属性に指定したIDを付与した[data-tab-pane]要素を開閉します。<br>
                    初期で開いたままにしておきたい場合は data-tab-item と data-tab-pane のどちらにも.-tab-activeを付与します。
                </p>
            </div>
        </div>
<pre class="code"><code class="html">&lt;div class=&quot;c-tab&quot; data-tab&gt;
    &lt;div class=&quot;c-tab__nav&quot; data-tab-list&gt;
        &lt;button data-tab-item aria-controls=&quot;tab01&quot; type=&quot;button&quot; class=&quot;c-tab__nav--item&quot;&gt;tab01&lt;/button&gt;
        &lt;button data-tab-item aria-controls=&quot;tab02&quot; type=&quot;button&quot; class=&quot;c-tab__nav--item&quot;&gt;tab02&lt;/button&gt;
        &lt;button data-tab-item aria-controls=&quot;tab03&quot; type=&quot;button&quot; class=&quot;c-tab__nav--item&quot;&gt;tab03&lt;/button&gt;
    &lt;/div&gt;

    &lt;div data-tab-pane id=&quot;tab01&quot; class=&quot;c-tab__pane&quot;&gt;
        &lt;h4&gt;Tab01&lt;/h4&gt;
        &lt;p&gt;Lorem ipsum dolor sit amet, consectetur adipisicing elit. ...&lt;/p&gt;
    &lt;/div&gt;
    &lt;div data-tab-pane id=&quot;tab02&quot; class=&quot;c-tab__pane&quot;&gt;
        &lt;h4&gt;Tab02&lt;/h4&gt;
        &lt;p&gt;Lorem ipsum dolor sit amet, consectetur adipisicing elit. ...&lt;/p&gt;
    &lt;/div&gt;
    &lt;div data-tab-pane id=&quot;tab03&quot; class=&quot;c-tab__pane&quot;&gt;
        &lt;h4&gt;Tab03&lt;/h4&gt;
        &lt;p&gt;Lorem ipsum dolor sit amet, consectetur adipisicing elit. ...&lt;/p&gt;
    &lt;/div&gt;
&lt;/div&gt;
</code>
</pre>
        

            <div class="c-tab" data-tab>
                <div class="c-tab__nav" data-tab-list>
                    <button data-tab-item aria-controls="tab-a" type="button" class="c-tab__nav--item">tab.A</button>
                    <button data-tab-item aria-controls="tab-b" type="button" class="c-tab__nav--item -tab-active">tab.B</button>
                    <button data-tab-item aria-controls="tab-c" type="button" class="c-tab__nav--item">tab.C</button>
                </div>

                <div data-tab-pane id="tab-a" class="c-tab__pane">
                    <h4>Tab.A</h4>
                    <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Architecto unde consequatur accusamus quae atque? Distinctio, necessitatibus impedit ipsum, itaque id corrupti error, sunt odio facere architecto suscipit aliquam veniam delectus?</p>
                </div>
                <div data-tab-pane id="tab-b" class="c-tab__pane -tab-active">
                    <h4>Tab.B</h4>
                    <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Architecto unde consequatur accusamus quae atque? Distinctio, necessitatibus impedit ipsum, itaque id corrupti error, sunt odio facere architecto suscipit aliquam veniam delectus?</p>
                </div>
                <div data-tab-pane id="tab-c" class="c-tab__pane">
                    <h4>Tab.C</h4>
                    <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Architecto unde consequatur accusamus quae atque? Distinctio, necessitatibus impedit ipsum, itaque id corrupti error, sunt odio facere architecto suscipit aliquam veniam delectus?</p>
                </div>
            </div>
                
        </div>
    </div>
        



` })}`;
}, "/Users/mineo/Workspace/CODE/A/astro-demo/src/pages/tab.astro");

const $$file = "/Users/mineo/Workspace/CODE/A/astro-demo/src/pages/tab.astro";
const $$url = "/tab";

const _page16 = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
    __proto__: null,
    default: $$Tab,
    file: $$file,
    url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

export { _page0 as _, _page1 as a, _page2 as b, _page3 as c, _page4 as d, _page5 as e, _page6 as f, _page7 as g, _page8 as h, _page9 as i, _page10 as j, _page11 as k, _page12 as l, _page13 as m, _page14 as n, _page15 as o, _page16 as p };
