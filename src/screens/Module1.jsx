import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { ArrowLeft, Sparkles, CheckCircle, Play } from 'lucide-react'

export default function Module1({ appState, updateAppState }) {
  const navigate = useNavigate()
  const [selectedTasks, setSelectedTasks] = useState([])
  const [preferences, setPreferences] = useState({ tone: '', length: '', format: '' })
  const [testQuestions, setTestQuestions] = useState(['', '', '', '', ''])
  const [testResults, setTestResults] = useState(null)

  const handleRunTest = () => {
    setTestResults({
      answers: testQuestions.map((q, i) => ({
        question: q,
        answer: `Sample AI response for: ${q}`,
        useful: null
      }))
    })
  }

  return (
    <div className="min-h-screen bg-white p-4">
      <div className="container mx-auto max-w-5xl">
        <div className="flex items-center gap-4 mb-8">
          <Button variant="ghost" size="icon" onClick={() => navigate(-1)}>
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <div>
            <h1 className="text-3xl font-bold text-gradient">Module 1: Personalized AI Assistant</h1>
            <p className="text-sm text-muted-foreground">The Unlearning School</p>
          </div>
        </div>

        <div className="space-y-6">
          {/* Brief */}
          <Card className="border-2 border-primary/20 bg-primary/5">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-primary" />
                Brief
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-foreground">
                We'll configure custom instructions in ChatGPT, Claude, and Gemini tailored to your style. 
                We'll test them on real questions from your work.
              </p>
            </CardContent>
          </Card>

          {/* Input */}
          <Card className="border-2">
            <CardHeader>
              <CardTitle>Input</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label className="block text-sm font-semibold mb-2">Choose 3 typical tasks</label>
                {[0, 1, 2].map(i => (
                  <Input key={i} className="mb-2" placeholder={`Task ${i + 1}`} />
                ))}
              </div>
              <div>
                <label className="block text-sm font-semibold mb-2">Style Preferences</label>
                <div className="grid md:grid-cols-3 gap-4">
                  <div>
                    <label className="text-xs text-muted-foreground">Tone</label>
                    <Input placeholder="e.g., Professional" value={preferences.tone} onChange={(e) => setPreferences({...preferences, tone: e.target.value})} />
                  </div>
                  <div>
                    <label className="text-xs text-muted-foreground">Response Length</label>
                    <Input placeholder="e.g., Concise" value={preferences.length} onChange={(e) => setPreferences({...preferences, length: e.target.value})} />
                  </div>
                  <div>
                    <label className="text-xs text-muted-foreground">Format</label>
                    <Input placeholder="e.g., Bullet points" value={preferences.format} onChange={(e) => setPreferences({...preferences, format: e.target.value})} />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Test & Demo */}
          <Card className="border-2">
            <CardHeader>
              <CardTitle>Test & Demo</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label className="block text-sm font-semibold mb-2">5 real questions from your work</label>
                {[0, 1, 2, 3, 4].map(i => (
                  <Input key={i} className="mb-2" placeholder={`Question ${i + 1}`} value={testQuestions[i]} onChange={(e) => {
                    const questions = [...testQuestions]
                    questions[i] = e.target.value
                    setTestQuestions(questions)
                  }} />
                ))}
              </div>
              <Button onClick={handleRunTest} className="btn-3d bg-secondary">
                <Play className="w-4 h-4 mr-2" />
                Run Test
              </Button>

              {testResults && (
                <div className="mt-6 space-y-4">
                  {testResults.answers.map((item, i) => (
                    <Card key={i} className="bg-secondary/5">
                      <CardContent className="pt-6">
                        <p className="font-semibold mb-2">Q: {item.question}</p>
                        <p className="text-sm text-muted-foreground mb-3">A: {item.answer}</p>
                        <div className="flex gap-2">
                          <Button size="sm" variant="outline">✓ Useful</Button>
                          <Button size="sm" variant="outline">✗ Not Useful</Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>

          {/* Deliverable */}
          <Card className="border-2 border-green-200 bg-green-50">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-green-600" />
                Deliverable
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2">
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-green-600 mt-1" />
                  <span>Reusable instruction set for ChatGPT, Claude & Gemini</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-green-600 mt-1" />
                  <span>5-point usage guide</span>
                </li>
              </ul>
              <p className="text-sm text-muted-foreground mt-4">
                Success Criteria: 4/5 useful responses in under 2 minutes
              </p>
            </CardContent>
          </Card>

          <Button onClick={() => navigate('/feedback/1')} className="w-full btn-3d bg-primary h-14">
            Complete Module & Leave Feedback
          </Button>
        </div>
      </div>
    </div>
  )
}
