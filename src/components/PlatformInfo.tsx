import { usePlatform } from '~/hooks/usePlatform'

export default function PlatformInfo() {
  const platform = usePlatform()

  return (
    <div className="rounded-lg border bg-card p-6">
      <h2 className="mb-4 text-xl font-semibold">Platform Information</h2>
      
      <div className="grid grid-cols-2 gap-4">
        <div>
          <h3 className="mb-2 font-medium">Environment</h3>
          <ul className="space-y-1 text-sm">
            <li className={platform.isWeb ? 'text-green-600' : 'text-muted-foreground'}>
              🌐 Web: {platform.isWeb ? 'Yes' : 'No'}
            </li>
            <li className={platform.isElectron ? 'text-green-600' : 'text-muted-foreground'}>
              ⚡ Electron: {platform.isElectron ? 'Yes' : 'No'}
            </li>
            <li className={platform.isTauri ? 'text-green-600' : 'text-muted-foreground'}>
              🦀 Tauri: {platform.isTauri ? 'Yes' : 'No'}
            </li>
          </ul>
        </div>
        
        <div>
          <h3 className="mb-2 font-medium">Operating System</h3>
          <ul className="space-y-1 text-sm">
            <li className={platform.isMac ? 'text-green-600' : 'text-muted-foreground'}>
              🍎 macOS: {platform.isMac ? 'Yes' : 'No'}
            </li>
            <li className={platform.isWindows ? 'text-green-600' : 'text-muted-foreground'}>
              🪟 Windows: {platform.isWindows ? 'Yes' : 'No'}
            </li>
            <li className={platform.isLinux ? 'text-green-600' : 'text-muted-foreground'}>
              🐧 Linux: {platform.isLinux ? 'Yes' : 'No'}
            </li>
          </ul>
        </div>
      </div>
      
      <div className="mt-4">
        <h3 className="mb-2 font-medium">Build Mode</h3>
        <p className="text-sm">
          <span className={platform.isDevelopment ? 'text-yellow-600' : 'text-muted-foreground'}>
            🔧 Development: {platform.isDevelopment ? 'Yes' : 'No'}
          </span>
          {' | '}
          <span className={platform.isProduction ? 'text-green-600' : 'text-muted-foreground'}>
            🚀 Production: {platform.isProduction ? 'Yes' : 'No'}
          </span>
        </p>
      </div>
    </div>
  )
}