type WorkbenchScreenshots = { light: string; dark: string; width: number; height: number }

type MobileMedia = {
  screenshot?: WorkbenchScreenshots
  tabletScreenshot?: WorkbenchScreenshots
  demo?: { src: string; poster: string; width: number; height: number }
}

export const mobileMedia: MobileMedia = {
  screenshot: {
    light: '/media/iphone-light.webp',
    dark: '/media/iphone-dark.webp',
    width: 1206,
    height: 2622,
  },
  tabletScreenshot: {
    light: '/media/ipad-light.webp',
    dark: '/media/ipad-dark.webp',
    width: 2048,
    height: 1536,
  },
}
