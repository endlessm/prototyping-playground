import type { Browser, LaunchOptions } from 'playwright'
import { describe, expect, test } from 'vitest'
import {
  CHROMIUM_INSTALL,
  ChromiumMissing,
  launchThumbnailBrowser,
} from '../../tooling/thumbnails/capture'

const browser = {} as Browser

function fakeChromium(failure?: Error) {
  const launches: LaunchOptions[] = []
  return {
    launches,
    async launch(options?: LaunchOptions) {
      launches.push(options ?? {})
      if (failure) throw failure
      return browser
    },
  }
}

describe('the browser that takes gallery pictures', () => {
  // The headless shell is a console program: started by a dev server with no
  // console, Windows opens a terminal window for it.
  test('on Windows it is the full Chromium, which opens no console window', async () => {
    const chromium = fakeChromium()
    expect(await launchThumbnailBrowser(chromium, 'win32')).toBe(browser)
    expect(chromium.launches).toEqual([{ headless: true, channel: 'chromium' }])
  })

  test.each(['linux', 'darwin'] as const)(
    'on %s it stays the headless shell',
    async (platform) => {
      const chromium = fakeChromium()
      expect(await launchThumbnailBrowser(chromium, platform)).toBe(browser)
      expect(chromium.launches).toEqual([{ headless: true }])
    },
  )

  test.each(['win32', 'linux'] as const)(
    'a missing browser on %s says how to install it',
    async (platform) => {
      const chromium = fakeChromium(
        new Error(
          "browserType.launch: Executable doesn't exist at C:\\ms-playwright\\chromium-1248\\chrome-win64\\chrome.exe",
        ),
      )
      const launch = launchThumbnailBrowser(chromium, platform)
      await expect(launch).rejects.toBeInstanceOf(ChromiumMissing)
      await expect(launch).rejects.toThrow(CHROMIUM_INSTALL)
    },
  )

  // `playwright install chromium` installs the full Chromium and the
  // headless shell; `--only-shell` would leave Windows without its browser.
  test('the install command installs the full Chromium too', () => {
    expect(CHROMIUM_INSTALL).toBe('yarn playwright install chromium')
  })

  test('any other launch failure is passed on', async () => {
    const failure = new Error('Target page, context or browser has been closed')
    const chromium = fakeChromium(failure)
    await expect(launchThumbnailBrowser(chromium, 'win32')).rejects.toBe(
      failure,
    )
  })
})
