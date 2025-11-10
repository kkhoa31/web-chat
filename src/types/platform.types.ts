// Electron API types
interface ElectronAPI {
  getAppVersion: () => Promise<string>
  getPlatform: () => Promise<string>
  checkForUpdates: () => Promise<{ hasUpdate: boolean }>
  minimize: () => Promise<void>
  maximize: () => Promise<void>
  close: () => Promise<void>
  showOpenDialog: (options?: Record<string, unknown>) => Promise<{ canceled: boolean; filePaths: string[] }>
  showSaveDialog: (options?: Record<string, unknown>) => Promise<{ canceled: boolean; filePath?: string }>
  showNotification: (title: string, body: string) => Promise<void>
}

// Platform detection types
interface PlatformDetection {
  isElectron: boolean
  isMac: boolean
  isWindows: boolean
  isLinux: boolean
}

// Environment types
interface Environment {
  isDevelopment: boolean
  isProduction: boolean
}

// Extend global Window interface
declare global {
  interface Window {
    electronAPI?: ElectronAPI
    platform?: PlatformDetection
    environment?: Environment
    __TAURI__?: Record<string, unknown>
  }
}

export type { ElectronAPI, PlatformDetection, Environment }