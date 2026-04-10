import { QuartzConfig } from "./quartz/cfg"
import * as Plugin from "./quartz/plugins"

/**
 * Quartz configuration for the Jain Prakrit Agam Wiki
 * https://quartz.jzhao.xyz/configuration
 */
const config: QuartzConfig = {
  configuration: {
    pageTitle: "Jain Prakrit Agam Wiki",
    pageTitleSuffix: "",
    enableSPA: true,
    enablePopovers: true,
    analytics: null,
    locale: "en-US",
    baseUrl: "tipsykarma.github.io/jain-agam-wiki",
    ignorePatterns: [
      "private",
      "templates",
      "scripts",
      ".obsidian",
      "lemma_map.json",
      "agam43_normalization.json",
      "dedup_review.xlsx",
      "~$*",
    ],
    defaultDateType: "modified",
    theme: {
      fontOrigin: "googleFonts",
      cdnCaching: true,
      typography: {
        header: "Noto Serif",
        body: "Noto Sans",
        code: "JetBrains Mono",
      },
      colors: {
        lightMode: {
          light: "#faf8f5",        // warm parchment
          lightgray: "#e8e0d4",
          gray: "#9e9586",
          darkgray: "#4e4539",
          dark: "#2b241c",
          secondary: "#8b4513",     // saddlebrown — warm scholarly accent
          tertiary: "#c07830",      // amber hover
          highlight: "rgba(139, 69, 19, 0.10)",
          textHighlight: "#fff3cd",
        },
        darkMode: {
          light: "#1a1612",
          lightgray: "#2e2820",
          gray: "#7a7068",
          darkgray: "#d4ccc0",
          dark: "#ede8e0",
          secondary: "#d4a574",     // warm gold
          tertiary: "#e8c098",
          highlight: "rgba(212, 165, 116, 0.12)",
          textHighlight: "#4a3520",
        },
      },
    },
  },
  plugins: {
    transformers: [
      Plugin.FrontMatter(),
      Plugin.CreatedModifiedDate({
        priority: ["frontmatter", "git", "filesystem"],
      }),
      Plugin.SyntaxHighlighting(),
      Plugin.ObsidianFlavoredMarkdown({ enableInHtmlEmbed: false }),
      Plugin.GitHubFlavoredMarkdown(),
      Plugin.TableOfContents(),
      Plugin.CrawlLinks({ markdownLinkResolution: "shortest" }),
      Plugin.Description(),
      Plugin.Latex({ renderEngine: "katex" }),
    ],
    filters: [Plugin.RemoveDrafts()],
    emitters: [
      Plugin.AliasRedirects(),
      Plugin.ComponentResources(),
      Plugin.ContentPage(),
      Plugin.FolderPage(),
      Plugin.TagPage(),
      Plugin.ContentIndex({
        enableSiteMap: true,
        enableRSS: true,
      }),
      Plugin.Assets(),
      Plugin.Static(),
      Plugin.NotFoundPage(),
    ],
  },
}

export default config
