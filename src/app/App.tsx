import { TopBar } from '@/components/studio/TopBar'
import { Sidebar } from '@/components/studio/Sidebar'
import { PreviewFrame } from '@/components/preview/PreviewFrame'

export function App() {
  return (
    <div className="dark flex flex-col h-screen w-screen overflow-hidden" style={{ background: '#0c161c', color: '#c8d8e4' }}>
      <TopBar />
      <div className="flex flex-1 min-h-0">
        <div className="flex-1 min-w-0">
          <PreviewFrame />
        </div>
        <div
          className="w-[300px] shrink-0 h-full overflow-hidden"
          style={{ background: '#111d25', borderLeft: '1px solid #1e3040' }}
        >
          <Sidebar />
        </div>
      </div>
    </div>
  )
}
