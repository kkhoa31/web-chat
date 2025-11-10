import { useEffect, useState } from 'react'

export interface PlatformInfo {
  isWeb: boolean
  isElectron: boolean
  isTauri: boolean
  isMac: boolean
  isWindows: boolean
  isLinux: boolean
  isDevelopment: boolean
  isProduction: boolean
}

export function usePlatform(): PlatformInfo {
  const [platform, setPlatform] = useState<PlatformInfo>(() => {
    // Initial detection
    const isElectron = !!(window as any).electronAPI
    const isTauri = !!(window as any).__TAURI__
    const isWeb = !isElectron && !isTauri
    
    return {
      isWeb,
      isElectron,
      isTauri,
      isMac: false,
      isWindows: false,
      isLinux: false,
      isDevelopment: import.meta.env.DEV,
      isProduction: import.meta.env.PROD,
    }
  })

  useEffect(() => {
    const detectPlatform = async () => {
      let isMac = false
      let isWindows = false
      let isLinux = false

      if (platform.isElectron && (window as any).electronAPI) {
        // Electron platform detection
        try {
          const electronPlatform = await (window as any).electronAPI.getPlatform()
          isMac = electronPlatform === 'darwin'
          isWindows = electronPlatform === 'win32'
          isLinux = electronPlatform === 'linux'
        } catch (error) {
          console.warn('Failed to detect Electron platform:', error)
        }
      } else if (platform.isTauri && (window as any).__TAURI__) {
        // Tauri platform detection
        try {
          const { platform: tauriPlatform } = await import('@tauri-apps/plugin-os')
          const platformName = await tauriPlatform()
          isMac = platformName === 'macos'
          isWindows = platformName === 'windows'
          isLinux = platformName === 'linux'
        } catch (error) {
          console.warn('Failed to detect Tauri platform:', error)
        }
      } else {
        // Web platform detection (fallback)
        const userAgent = navigator.userAgent.toLowerCase()
        isMac = /macintosh|mac os x/.test(userAgent)
        isWindows = /windows/.test(userAgent)
        isLinux = /linux/.test(userAgent) && !/android/.test(userAgent)
      }

      setPlatform(prev => ({
        ...prev,
        isMac,
        isWindows,
        isLinux,
      }))
    }

    detectPlatform()
  }, [platform.isElectron, platform.isTauri])

  return platform
}

// Utility functions for platform-specific features
export const platformUtils = {
  // Native notifications
  showNotification: async (title: string, body: string) => {
    const { isElectron, isTauri } = usePlatform()
    
    if (isElectron && (window as any).electronAPI) {
      return (window as any).electronAPI.showNotification(title, body)
    } else if (isTauri && (window as any).__TAURI__) {
      const { sendNotification } = await import('@tauri-apps/plugin-notification')
      return sendNotification({ title, body })
    } else {
      // Web Notification API
      if ('Notification' in window && Notification.permission === 'granted') {
        return new Notification(title, { body })
      }
    }
  },

  // File operations
  openFileDialog: async (options?: any) => {
    const { isElectron, isTauri } = usePlatform()
    
    if (isElectron && (window as any).electronAPI) {
      return (window as any).electronAPI.showOpenDialog(options)
    } else if (isTauri && (window as any).__TAURI__) {
      const { open } = await import('@tauri-apps/plugin-dialog')
      return open(options)
    } else {
      // Web File API
      const input = document.createElement('input')
      input.type = 'file'
      input.multiple = options?.multiple || false
      input.accept = options?.filters?.map((f: any) => f.extensions.map((e: string) => `.${e}`).join(',')).join(',') || '*'
      
      return new Promise((resolve) => {
        input.onchange = () => resolve(input.files)
        input.click()
      })
    }
  },

  // Window controls
  minimizeWindow: async () => {
    const { isElectron, isTauri } = usePlatform()
    
    if (isElectron && (window as any).electronAPI) {
      return (window as any).electronAPI.minimize()
    } else if (isTauri && (window as any).__TAURI__) {
      const { getCurrentWindow } = await import('@tauri-apps/api/window')
      return getCurrentWindow().minimize()
    }
  },

  maximizeWindow: async () => {
    const { isElectron, isTauri } = usePlatform()
    
    if (isElectron && (window as any).electronAPI) {
      return (window as any).electronAPI.maximize()
    } else if (isTauri && (window as any).__TAURI__) {
      const { getCurrentWindow } = await import('@tauri-apps/api/window')
      return getCurrentWindow().toggleMaximize()
    }
  },

  closeWindow: async () => {
    const { isElectron, isTauri } = usePlatform()
    
    if (isElectron && (window as any).electronAPI) {
      return (window as any).electronAPI.close()
    } else if (isTauri && (window as any).__TAURI__) {
      const { getCurrentWindow } = await import('@tauri-apps/api/window')
      return getCurrentWindow().close()
    }
  },
}