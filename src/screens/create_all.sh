#!/bin/bash

# Intake screen
cat > Intake.jsx << 'EOF'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { ArrowLeft, ArrowRight, Sparkles } from 'lucide-react'

export default function Intake({ appState, updateAppState }) {
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    role: '',
    repetitiveTasks: ['', '', ''],
    aiQuestions: ['', '', ''],
    meetingContext: { title: '', context: '' },
    webpageGoal: '',
    chatbotLinks: '',
    mainObjective: ''
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    updateAppState({ intakeComplete: true, intakeData: formData })
    navigate('/scheduling')
  }

  return (
    <div className="min-h-screen bg-white p-4">
      <div className="container mx-auto max-w-4xl">
        <div className="flex items-center gap-4 mb-8">
          <Button variant="ghost" size="icon" onClick={() => navigate(-1)}>
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <div>
            <h1 className="text-3xl font-bold text-gradient">Intake Form</h1>
            <p className="text-sm text-muted-foreground">The Unlearning School • 10 minutes</p>
          </div>
        </div>

        <Card className="shadow-soft border-2">
          <CardHeader>
            <CardTitle>Let's Get Started</CardTitle>
            <p className="text-muted-foreground">All fields are required unless marked optional</p>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold mb-2">Name *</label>
                  <Input required value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2">Email *</label>
                  <Input required type="email" value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">Role *</label>
                <Input required value={formData.role} onChange={(e) => setFormData({...formData, role: e.target.value})} placeholder="e.g., Marketing Manager" />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-3">3 repetitive tasks that consume your time *</label>
                {[0, 1, 2].map(i => (
                  <Input key={i} required className="mb-2" placeholder={`Task ${i + 1}`} value={formData.repetitiveTasks[i]} onChange={(e) => {
                    const tasks = [...formData.repetitiveTasks]
                    tasks[i] = e.target.value
                    setFormData({...formData, repetitiveTasks: tasks})
                  }} />
                ))}
              </div>

              <div>
                <label className="block text-sm font-semibold mb-3">3 real questions for an AI assistant *</label>
                {[0, 1, 2].map(i => (
                  <Input key={i} required className="mb-2" placeholder={`Question ${i + 1}`} value={formData.aiQuestions[i]} onChange={(e) => {
                    const questions = [...formData.aiQuestions]
                    questions[i] = e.target.value
                    setFormData({...formData, aiQuestions: questions})
                  }} />
                ))}
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">Recent meeting that needs a report *</label>
                <Input required className="mb-2" placeholder="Meeting title" value={formData.meetingContext.title} onChange={(e) => setFormData({...formData, meetingContext: {...formData.meetingContext, title: e.target.value}})} />
                <Textarea required placeholder="Meeting context" value={formData.meetingContext.context} onChange={(e) => setFormData({...formData, meetingContext: {...formData.meetingContext, context: e.target.value}})} />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">Goal for a simple webpage *</label>
                <Textarea required placeholder="Describe the purpose of your webpage" value={formData.webpageGoal} onChange={(e) => setFormData({...formData, webpageGoal: e.target.value})} />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">5-10 links or files for chatbot (optional)</label>
                <Textarea placeholder="One per line (can be added later)" value={formData.chatbotLinks} onChange={(e) => setFormData({...formData, chatbotLinks: e.target.value})} />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">Main objective in 30 days *</label>
                <Textarea required placeholder="One sentence describing your goal" value={formData.mainObjective} onChange={(e) => setFormData({...formData, mainObjective: e.target.value})} />
              </div>

              <Button type="submit" className="w-full btn-3d bg-primary h-14 text-lg">
                Submit and Go to Scheduling
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
EOF

echo "Created Intake.jsx"

# Create other screens as placeholders for now
for screen in Scheduling LiveSession Materials Feedback Dashboard ExportReport Help EssentialTools; do
cat > ${screen}.jsx << EOF
import { useNavigate } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { ArrowLeft } from 'lucide-react'

export default function ${screen}({ appState, updateAppState, onLogout, userRole }) {
  const navigate = useNavigate()
  
  return (
    <div className="min-h-screen bg-white p-4">
      <div className="container mx-auto max-w-6xl">
        <div className="flex items-center gap-4 mb-8">
          <Button variant="ghost" size="icon" onClick={() => navigate(-1)}>
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <div>
            <h1 className="text-3xl font-bold text-gradient">${screen}</h1>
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
EOF
echo "Created ${screen}.jsx"
done

echo "All screens created!"
