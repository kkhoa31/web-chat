import { SettingsDialog } from '~/components/SettingsDialog'
import { useState } from 'react'

export default function Settings() {
  const [open, setOpen] = useState(true)

  return (
    <div className="flex h-full items-center justify-center">
      <SettingsDialog open={open} onOpenChange={setOpen} />
      {!open && (
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4 dark:text-gray-100">Settings</h2>
          <button 
            onClick={() => setOpen(true)}
            className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
          >
            Open Settings
          </button>
        </div>
      )}
    </div>
  )
}
