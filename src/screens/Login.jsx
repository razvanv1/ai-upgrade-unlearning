import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Sparkles } from 'lucide-react'

export default function Login({ onLogin }) {
  const navigate = useNavigate()
  const [role, setRole] = useState('client')

  const handleLogin = () => {
    onLogin(role)
    navigate('/home')
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <Card className="w-full max-w-md shadow-xl">
        <CardHeader className="text-center space-y-4">
          <div className="mx-auto w-16 h-16 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl flex items-center justify-center">
            <Sparkles className="w-8 h-8 text-white" />
          </div>
          <CardTitle className="text-3xl font-bold">AI Upgrade</CardTitle>
          <CardDescription className="text-base">
            1-on-1 Program for AI Transformation
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-3">
            <label className="text-sm font-medium">Select Role</label>
            <div className="grid grid-cols-2 gap-3">
              <Button
                variant={role === 'client' ? 'default' : 'outline'}
                onClick={() => setRole('client')}
                className="h-auto py-4"
              >
                <div className="text-center">
                  <div className="font-semibold">Client</div>
                  <div className="text-xs opacity-80">Program participant</div>
                </div>
              </Button>
              <Button
                variant={role === 'consultant' ? 'default' : 'outline'}
                onClick={() => setRole('consultant')}
                className="h-auto py-4"
              >
                <div className="text-center">
                  <div className="font-semibold">Consultant</div>
                  <div className="text-xs opacity-80">Program admin</div>
                </div>
              </Button>
            </div>
          </div>
          
          <Button 
            onClick={handleLogin}
            className="w-full h-12 text-base font-semibold"
            size="lg"
          >
            Enter Program
          </Button>
          
          <p className="text-xs text-center text-muted-foreground">
            This is a demo application. Click to enter.
          </p>
        </CardContent>
      </Card>
    </div>
  )
}

