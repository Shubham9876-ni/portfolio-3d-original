import { useSmoothScroll } from '@/components/animations'
import { PageShell } from '@/components/layout'
import { FoundationPage } from '@/components/sections'

function App() {
  useSmoothScroll()

  return (
    <PageShell>
      <FoundationPage />
    </PageShell>
  )
}

export default App
