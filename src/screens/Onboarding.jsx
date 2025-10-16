import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { CheckCircle, ArrowRight, ArrowLeft, Sparkles } from 'lucide-react'

export default function Onboarding({ appState, updateAppState }) {
  const navigate = useNavigate()
  const [step, setStep] = useState(1)

  const steps = [
    {
      title: "What You'll Receive",
      content: "4 practical modules with clear results. We work live together - no automated courses."
    },
    {
      title: "How We Work",
      content: "90 minutes per session. Maximum 3 tasks between sessions. Everything is hands-on and practical."
    },
    {
      title: "Quick Preparation",
      content: "Bring 3 real examples from your work. That's all you need to get started."
    }
  ]

  const handleComplete = () => {
    updateAppState({ onboardingComplete: true })
    navigate('/intake')
  }

  return (
    <div className="min-h-screen bg-white p-4 flex items-center justify-center">
      <Card className="w-full max-w-2xl shadow-xl-custom border-2">
        <CardHeader>
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-br from-primary to-secondary rounded-xl flex items-center justify-center">
                <Sparkles className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gradient">AI Upgrade</h1>
                <p className="text-sm text-muted-foreground">The Unlearning School</p>
              </div>
            </div>
            <div className="text-sm text-muted-foreground">Step {step}/3</div>
          </div>
          <div className="flex gap-2">
            {[1, 2, 3].map(i => (
              <div key={i} className={`h-2 flex-1 rounded-full ${i <= step ? 'bg-gradient-to-r from-primary to-secondary' : 'bg-secondary/20'}`}></div>
            ))}
          </div>
        </CardHeader>
        <CardContent className="space-y-8">
          <div className="text-center space-y-4 py-8">
            <CardTitle className="text-3xl">{steps[step - 1].title}</CardTitle>
            <p className="text-lg text-muted-foreground leading-relaxed">{steps[step - 1].content}</p>
          </div>

          <div className="flex gap-4">
            {step > 1 && (
              <Button variant="outline" onClick={() => setStep(step - 1)} className="flex-1">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back
              </Button>
            )}
            {step < 3 ? (
              <Button onClick={() => setStep(step + 1)} className="flex-1 btn-3d bg-primary">
                Next
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            ) : (
              <Button onClick={handleComplete} className="flex-1 btn-3d bg-primary">
                Start Intake
                <CheckCircle className="w-4 h-4 ml-2" />
              </Button>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
