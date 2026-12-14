import type { Config } from "@docusaurus/types";
import type * as Preset from "@docusaurus/preset-classic";
import { codeThemeDay, codeThemeNight } from "./src/code-themes.mjs";

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

const config: Config = {
  title: "Hey Bible",
  tagline: "The one-stop gateway for giving AI agents access to the Bible",
  favicon: "img/favicon.png",

  // Set the production url of your site here
  url: "https://docs.heybible.app",
  // Set the /<baseUrl>/ pathname under which your site is served
  // For GitHub pages deployment, it is often '/<projectName>/'
  baseUrl: "/",

  // GitHub pages deployment config.
  // If you aren't using GitHub pages, you don't need these.
  organizationName: "Hey-Bible",
  projectName: "hey-bible-docs",

  onBrokenLinks: "throw",

  // PostHog web analytics, on docs.heybible.app only (src/analytics/config.mjs)
  clientModules: ["./src/analytics/client.js"],

  markdown: {
    hooks: {
      onBrokenMarkdownLinks: "warn",
    },
  },

  // Even if you don't use internationalization, you can use this field to set
  // useful metadata like html lang. For example, if your site is Chinese, you
  // may want to replace "en" with "zh-Hans".
  i18n: {
    defaultLocale: "en",
    locales: ["en"],
  },

  presets: [
    [
      "classic",
      {
        docs: {
          sidebarPath: "./sidebars.ts",
          editUrl: "https://github.com/Hey-Bible/hey-bible-docs/tree/main/",
          routeBasePath: "/",
        },
        blog: false,
        theme: {
          customCss: "./src/css/custom.css",
        },
      } satisfies Preset.Options,
    ],
  ],

  plugins: [
    [
      "@scalar/docusaurus",
      {
        id: "api",
        route: "/api",
        label: "",
        configuration: {
          spec: {
            url: "https://raw.githubusercontent.com/Hey-Bible/hey-bible-client/main/openapi.yaml",
          },
          hideModels: true,
          // No "Test Request" button: the API doesn't allow browser calls
          // (API.Bible's terms limit licensed text to our own apps), and a
          // key pasted into the page would be exposed.
          hideTestRequestButton: true,
        },
      },
    ],
    [
      "docusaurus-plugin-llms",
      {
        generateLLMsTxt: true,
        generateLLMsFullTxt: true,
        title: "Hey Bible Documentation",
        description: "Documentation for Hey Bible - the one-stop gateway for giving AI agents access to the Bible. Includes the REST API reference, Node.js client, CLI, MCP server, and agent skill guides.",
        pathTransformation: {
          ignorePaths: ["docs"],
        },
      },
    ],
    "docusaurus-plugin-zooming",
  ],

  themeConfig: {
    // Replace with your project's social card
    image: "img/og-image.png",
    navbar: {
      title: "Hey Bible",
      logo: {
        alt: "Hey Bible Logo",
        src: "img/logo.svg",
        srcDark: "img/logo-dark.svg",
      },
      items: [
        {
          href: "https://heybible.app",
          label: "Login",
          position: "right",
          className: "navbar-login",
        },
      ],
    },
    footer: {
      links: [
        {
          title: "Docs",
          items: [
            {
              label: "Home",
              to: "/",
            },
          ],
        },
        {
          title: "Follow Us",
          items: [
            {
              label: "GitHub",
              href: "https://github.com/Hey-Bible",
            },
            {
              label: "Instagram",
              href: "https://www.instagram.com/heybibleapp",
            },
            {
              label: "X",
              href: "https://x.com/heybibleapp",
            },
          ],
        },
        {
          title: "About",
          items: [
            {
              label: "Privacy",
              href: "https://heybible.org/privacy",
            },
            {
              label: "Terms",
              href: "https://heybible.org/terms",
            },
            {
              label: "Support",
              href: "https://app.youform.com/forms/o1pfzrgp",
            },
          ],
        },
      ],
      copyright: `Copyright © ${new Date().getFullYear()} Working Dev's Hero LLC. Built with Docusaurus.`,
    },
    prism: {
      theme: codeThemeDay,
      darkTheme: codeThemeNight,
    },
    zooming: {
      selector: ".markdown img:not(a img)",
      background: {
        light: "rgba(243, 232, 214, 0.92)",
        dark: "rgba(35, 43, 61, 0.92)",
      },
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
