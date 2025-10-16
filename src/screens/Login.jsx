import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Sparkles, User, UserCog } from 'lucide-react'

export default function Login({ onLogin }) {
  const navigate = useNavigate()
  const [selectedRole, setSelectedRole] = useState('client')

  return (
    <div className="min-h-screen bg-white flex items-center justify-center p-4">
      <Card className="w-full max-w-md shadow-xl-custom p-8 border-2">
        <div className="text-center space-y-6">
          <div className="w-20 h-20 bg-gradient-to-br from-primary to-accent rounded-3xl flex items-center justify-center mx-auto pulse-orange">
            <Sparkles className="w-10 h-10 text-white" />
          </div>
          <div>
            <h1 className="text-4xl font-bold text-gradient mb-2">AI Upgrade</h1>
            <p className="text-muted-foreground">The Unlearning School</p>
          </div>
          
          <div className="space-y-3">
            <Button
              onClick={() => { setSelectedRole('client'); onLogin('client'); navigate('/home'); }}
              className="w-full h-14 btn-3d bg-primary hover:bg-primary-dark"
            >
              <User className="w-5 h-5 mr-2" />
              Enter as Client
            </Button>
            <Button
              onClick={() => { setSelectedRole('consultant'); onLogin('consultant'); navigate('/home'); }}
              variant="outline"
              className="w-full h-14 border-2"
            >
              <UserCog className="w-5 h-5 mr-2" />
              Enter as Consultant
            </Button>
          </div>
        </div>
      </Card>
    </div>
  )
}
