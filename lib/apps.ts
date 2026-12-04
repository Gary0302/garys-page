export type Localized = { en: string; zh: string }

export type AppLink = {
  kind: "website" | "github" | "download"
  href: string
}

export type AppInfo = {
  slug: string
  name: string
  icon: string
  isNew?: boolean
  /** One line, shown under the name. */
  tagline: Localized
  /** Two or three lines, shown on the /apps page. */
  description: Localized
  /** Short facts shown as "macOS 14+ · Apple Silicon". */
  requirements: Localized
  /** Price and licence tags, e.g. Free, Open source. */
  tags: Localized[]
  website: string
  github: string
  download?: string
  /** Schema.org fields for the /apps JSON-LD. */
  schema: {
    category: string
    operatingSystem: string
  }
}

export const apps: AppInfo[] = [
  {
    slug: "litescribe",
    name: "LiteScribe",
    icon: "/apps/litescribe.webp",
    isNew: true,
    tagline: {
      en: "Lectures and voice notes, transcribed on your Mac",
      zh: "錄下課堂與口述，在本機轉成文字筆記",
    },
    description: {
      en: "Records lectures and voice notes and transcribes them on-device with Whisper. Handles mixed Mandarin/English, keeps Notion-like notes, translates on-device, and has a mini recorder with pause.",
      zh: "在 Mac 上錄下課堂或自己的口述，在本機用 Whisper 轉成文字。針對中英夾雜調校，筆記介面像 Notion 一樣，支援本機翻譯，還有可以暫停的迷你錄音器。",
    },
    requirements: {
      en: "macOS 14+ · Apple Silicon",
      zh: "macOS 14 以上 · Apple Silicon",
    },
    tags: [
      { en: "Free", zh: "免費" },
      { en: "Open source (MIT)", zh: "開源（MIT）" },
    ],
    website: "https://litescribe.garyyang.in",
    github: "https://github.com/Gary0302/LiteScribe",
    download: "https://github.com/Gary0302/LiteScribe/releases/latest/download/LiteScribe.dmg",
    schema: {
      category: "ProductivityApplication",
      operatingSystem: "macOS 14+",
    },
  },
  {
    slug: "litewallpaper",
    name: "LiteWallpaper",
    icon: "/apps/litewallpaper.webp",
    tagline: {
      en: "A tiny, native live wallpaper for your Mac — and it stops when nobody's looking.",
      zh: "輕巧的 Mac 原生動態桌布，看不到的時候自動暫停，不浪費電。",
    },
    description: {
      en: "A menu bar app that loops a muted video behind your desktop icons, and pauses whenever the desktop is covered, the screen is locked, or your Mac is in Low Power Mode.",
      zh: "住在選單列的小工具，在桌面圖示後方循環播放靜音影片；桌面被視窗遮住、螢幕鎖定或低耗電模式時自動暫停。",
    },
    requirements: {
      en: "macOS 13+ · Apple Silicon & Intel",
      zh: "macOS 13 以上 · Apple Silicon 與 Intel",
    },
    tags: [
      { en: "Free", zh: "免費" },
      { en: "Open source", zh: "開源" },
      { en: "Menu bar", zh: "選單列" },
    ],
    website: "https://litewallpaper.garyyang.in",
    github: "https://github.com/Gary0302/LiteWallpaper",
    download: "https://github.com/Gary0302/LiteWallpaper/releases/latest/download/LiteWallpaper.dmg",
    schema: {
      category: "UtilitiesApplication",
      operatingSystem: "macOS 13+",
    },
  },
]
