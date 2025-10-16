import { useNavigate } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { ArrowLeft } from 'lucide-react'

export default function EssentialTools({ appState, updateAppState, onLogout, userRole }) {
  const navigate = useNavigate()
  
  return (
    <div className="min-h-screen bg-white p-4">
      <div className="container mx-auto max-w-6xl">
        <div className="flex items-center gap-4 mb-8">
          <Button variant="ghost" size="icon" onClick={() => navigate(-1)}>
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <div>
            <h1 className="text-3xl font-bold text-gradient">EssentialTools</h1>
            <p className="text-sm text-muted-foreground">The Unlearning School</p>
          </div>
        </div>
        
        <Card className="p-8 shadow-soft">
          <p className="text-muted-foreground">Content being restored...</p>
          <Button onClick={() => navigate('/home')} className="mt-4 btn-3d bg-primary">
            Back to Home
          </Button>
        </Card>
      </div>
    </div>
  )
}
