import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { ArrowRight, AlertCircle } from 'lucide-react'

export default function Intake({ appState, updateAppState }) {
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    role: '',
    repetitiveTasks: ['', '', ''],
    aiQuestions: ['', '', ''],
    meetingTitle: '',
    meetingContext: '',
    webpageGoal: '',
    chatbotLinks: '',
    mainObjective: ''
  })
  const [errors, setErrors] = useState({})

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }))
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }))
    }
  }

  const handleArrayChange = (field, index, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: prev[field].map((item, i) => i === index ? value : item)
    }))
  }

  const validateForm = () => {
    const newErrors = {}
    
    if (!formData.name.trim()) newErrors.name = 'Name is required'
    if (!formData.email.trim()) newErrors.email = 'Email is required'
    if (!formData.role.trim()) newErrors.role = 'Role is required'
    if (formData.repetitiveTasks.filter(t => t.trim()).length < 3) {
      newErrors.repetitiveTasks = 'Please enter 3 repetitive tasks'
    }
    if (formData.aiQuestions.filter(q => q.trim()).length < 3) {
      newErrors.aiQuestions = 'Please enter 3 AI questions'
    }
    if (!formData.meetingTitle.trim()) newErrors.meetingTitle = 'Meeting title is required'
    if (!formData.meetingContext.trim()) newErrors.meetingContext = 'Meeting context is required'
    if (!formData.webpageGoal.trim()) newErrors.webpageGoal = 'Webpage goal is required'
    if (!formData.mainObjective.trim()) newErrors.mainObjective = 'Main objective is required'

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    
    if (validateForm()) {
      updateAppState({ 
        intakeComplete: true,
        intakeData: formData
      })
      navigate('/scheduling')
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8 px-4">
      <div className="max-w-3xl mx-auto">
        <Card className="shadow-xl">
          <CardHeader className="text-center">
            <CardTitle className="text-3xl font-bold">Intake Form</CardTitle>
            <CardDescription className="text-base">
              This will take about 10 minutes. All fields are required unless marked optional.
            </CardDescription>
          </CardHeader>
          
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Basic Info */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold">Basic Information</h3>
                
                <div className="space-y-2">
                  <Label htmlFor="name">Name</Label>
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={(e) => handleChange('name', e.target.value)}
                    placeholder="Your full name"
                    className={errors.name ? 'border-red-500' : ''}
                  />
                  {errors.name && (
                    <p className="text-sm text-red-500 flex items-center gap-1">
                      <AlertCircle className="w-4 h-4" />
                      {errors.name}
                    </p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => handleChange('email', e.target.value)}
                    placeholder="your.email@example.com"
                    className={errors.email ? 'border-red-500' : ''}
                  />
                  {errors.email && (
                    <p className="text-sm text-red-500 flex items-center gap-1">
                      <AlertCircle className="w-4 h-4" />
                      {errors.email}
                    </p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="role">Role</Label>
                  <Input
                    id="role"
                    value={formData.role}
                    onChange={(e) => handleChange('role', e.target.value)}
                    placeholder="Your job title or role"
                    className={errors.role ? 'border-red-500' : ''}
                  />
                  {errors.role && (
                    <p className="text-sm text-red-500 flex items-center gap-1">
                      <AlertCircle className="w-4 h-4" />
                      {errors.role}
                    </p>
                  )}
                </div>
              </div>

              {/* Repetitive Tasks */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold">3 Repetitive Tasks</h3>
                <p className="text-sm text-muted-foreground">
                  List 3 tasks that consume your time and could be automated
                </p>
                {formData.repetitiveTasks.map((task, index) => (
                  <div key={index} className="space-y-2">
                    <Label htmlFor={`task-${index}`}>Task {index + 1}</Label>
                    <Input
                      id={`task-${index}`}
                      value={task}
                      onChange={(e) => handleArrayChange('repetitiveTasks', index, e.target.value)}
                      placeholder={`Repetitive task ${index + 1}`}
                    />
                  </div>
                ))}
                {errors.repetitiveTasks && (
                  <p className="text-sm text-red-500 flex items-center gap-1">
                    <AlertCircle className="w-4 h-4" />
                    {errors.repetitiveTasks}
                  </p>
                )}
              </div>

              {/* AI Questions */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold">3 Questions for AI Assistant</h3>
                <p className="text-sm text-muted-foreground">
                  What would you ask an AI assistant to help with?
                </p>
                {formData.aiQuestions.map((question, index) => (
                  <div key={index} className="space-y-2">
                    <Label htmlFor={`question-${index}`}>Question {index + 1}</Label>
                    <Input
                      id={`question-${index}`}
                      value={question}
                      onChange={(e) => handleArrayChange('aiQuestions', index, e.target.value)}
                      placeholder={`Question ${index + 1}`}
                    />
                  </div>
                ))}
                {errors.aiQuestions && (
                  <p className="text-sm text-red-500 flex items-center gap-1">
                    <AlertCircle className="w-4 h-4" />
                    {errors.aiQuestions}
                  </p>
                )}
              </div>

              {/* Meeting Info */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold">Recent Meeting</h3>
                <p className="text-sm text-muted-foreground">
                  A recent meeting you need a report for
                </p>
                
                <div className="space-y-2">
                  <Label htmlFor="meetingTitle">Meeting Title</Label>
                  <Input
                    id="meetingTitle"
                    value={formData.meetingTitle}
                    onChange={(e) => handleChange('meetingTitle', e.target.value)}
                    placeholder="e.g., Q1 Planning Session"
                    className={errors.meetingTitle ? 'border-red-500' : ''}
                  />
                  {errors.meetingTitle && (
                    <p className="text-sm text-red-500 flex items-center gap-1">
                      <AlertCircle className="w-4 h-4" />
                      {errors.meetingTitle}
                    </p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="meetingContext">Meeting Context</Label>
                  <Textarea
                    id="meetingContext"
                    value={formData.meetingContext}
                    onChange={(e) => handleChange('meetingContext', e.target.value)}
                    placeholder="Brief context about the meeting"
                    rows={3}
                    className={errors.meetingContext ? 'border-red-500' : ''}
                  />
                  {errors.meetingContext && (
                    <p className="text-sm text-red-500 flex items-center gap-1">
                      <AlertCircle className="w-4 h-4" />
                      {errors.meetingContext}
                    </p>
                  )}
                </div>
              </div>

              {/* Webpage Goal */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold">Simple Webpage</h3>
                
                <div className="space-y-2">
                  <Label htmlFor="webpageGoal">Goal for a simple webpage</Label>
                  <Textarea
                    id="webpageGoal"
                    value={formData.webpageGoal}
                    onChange={(e) => handleChange('webpageGoal', e.target.value)}
                    placeholder="What should the webpage achieve? (short description)"
                    rows={2}
                    className={errors.webpageGoal ? 'border-red-500' : ''}
                  />
                  {errors.webpageGoal && (
                    <p className="text-sm text-red-500 flex items-center gap-1">
                      <AlertCircle className="w-4 h-4" />
                      {errors.webpageGoal}
                    </p>
                  )}
                </div>
              </div>

              {/* Chatbot Links */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold">Chatbot Content (Optional)</h3>
                
                <div className="space-y-2">
                  <Label htmlFor="chatbotLinks">5-10 links or files for chatbot</Label>
                  <Textarea
                    id="chatbotLinks"
                    value={formData.chatbotLinks}
                    onChange={(e) => handleChange('chatbotLinks', e.target.value)}
                    placeholder="You can add these later. One per line."
                    rows={4}
                  />
                  <p className="text-xs text-muted-foreground">
                    Can be completed gradually during the program
                  </p>
                </div>
              </div>

              {/* Main Objective */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold">Main Objective</h3>
                
                <div className="space-y-2">
                  <Label htmlFor="mainObjective">Your main objective in 30 days</Label>
                  <Textarea
                    id="mainObjective"
                    value={formData.mainObjective}
                    onChange={(e) => handleChange('mainObjective', e.target.value)}
                    placeholder="One sentence describing what you want to achieve"
                    rows={2}
                    className={errors.mainObjective ? 'border-red-500' : ''}
                  />
                  {errors.mainObjective && (
                    <p className="text-sm text-red-500 flex items-center gap-1">
                      <AlertCircle className="w-4 h-4" />
                      {errors.mainObjective}
                    </p>
                  )}
                </div>
              </div>

              {/* Submit Button */}
              <div className="pt-6">
                <Button type="submit" className="w-full h-12 text-base font-semibold" size="lg">
                  Submit and go to scheduling
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

