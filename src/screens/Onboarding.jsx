import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { ChevronRight, ChevronLeft, Target, Users, Briefcase } from 'lucide-react'

export default function Onboarding({ appState, updateAppState }) {
  const navigate = useNavigate()
  const [currentStep, setCurrentStep] = useState(0)

  const steps = [
    {
      icon: Target,
      title: "What you will receive",
      description: "4 modules, clear results, we work live.",
      details: [
        "Personalized AI Assistant tailored to your needs",
        "Automated meeting reports and action tracking",
        "Simple webpage published and live",
        "Custom chatbot trained on your content"
      ]
    },
    {
      icon: Users,
      title: "How we work",
      description: "90 min/session, max 3 tasks between sessions.",
      details: [
        "Live sessions with your dedicated consultant",
        "Hands-on practice with real examples",
        "Short, focused tasks between sessions",
        "Continuous support and guidance"
      ]
    },
    {
      icon: Briefcase,
      title: "Quick preparation",
      description: "Bring 3 real examples from your work.",
      details: [
        "Think of repetitive tasks you want to automate",
        "Prepare questions you'd ask an AI assistant",
        "Identify a recent meeting that needs a report",
        "Consider what content you'd like in a chatbot"
      ]
    }
  ]

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1)
    } else {
      updateAppState({ onboardingComplete: true })
      navigate('/intake')
    }
  }

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1)
    }
  }

  const currentStepData = steps[currentStep]
  const Icon = currentStepData.icon

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <Card className="w-full max-w-2xl shadow-xl">
        <CardHeader className="text-center space-y-4">
          <div className="mx-auto w-20 h-20 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl flex items-center justify-center">
            <Icon className="w-10 h-10 text-white" />
          </div>
          <div>
            <CardTitle className="text-2xl md:text-3xl font-bold mb-2">
              {currentStepData.title}
            </CardTitle>
            <CardDescription className="text-base md:text-lg">
              {currentStepData.description}
            </CardDescription>
          </div>
        </CardHeader>
        
        <CardContent className="space-y-6">
          {/* Progress Indicator */}
          <div className="flex gap-2 justify-center">
            {steps.map((_, index) => (
              <div
                key={index}
                className={`h-2 rounded-full transition-all ${
                  index === currentStep 
                    ? 'w-8 bg-blue-600' 
                    : index < currentStep 
                    ? 'w-2 bg-blue-400' 
                    : 'w-2 bg-gray-300'
                }`}
              />
            ))}
          </div>

          {/* Content */}
          <div className="space-y-4 py-4">
            {currentStepData.details.map((detail, index) => (
              <div 
                key={index} 
                className="flex items-start gap-3 p-4 bg-white rounded-lg border border-gray-200 hover:border-blue-300 transition-colors"
              >
                <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                  <span className="text-sm font-semibold text-blue-600">{index + 1}</span>
                </div>
                <p className="text-sm md:text-base text-gray-700">{detail}</p>
              </div>
            ))}
          </div>

          {/* Navigation Buttons */}
          <div className="flex gap-3 pt-4">
            {currentStep > 0 && (
              <Button
                variant="outline"
                onClick={handleBack}
                className="flex-1"
              >
                <ChevronLeft className="w-4 h-4 mr-2" />
                Back
              </Button>
            )}
            <Button
              onClick={handleNext}
              className="flex-1"
            >
              {currentStep < steps.length - 1 ? (
                <>
                  Next
                  <ChevronRight className="w-4 h-4 ml-2" />
                </>
              ) : (
                'Start Intake'
              )}
            </Button>
          </div>

          {/* Step Counter */}
          <p className="text-center text-sm text-muted-foreground">
            Step {currentStep + 1} of {steps.length}
          </p>
        </CardContent>
      </Card>
    </div>
  )
}

