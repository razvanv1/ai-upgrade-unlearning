#!/bin/bash

# Module 1: Personalized AI Assistant (Custom Instructions)
cat > Module1.jsx << 'EOF'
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
EOF

# Module 2: Automated Reports from Meetings
cat > Module2.jsx << 'EOF'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { ArrowLeft, Upload, Sparkles, CheckCircle } from 'lucide-react'

export default function Module2({ appState, updateAppState }) {
  const navigate = useNavigate()
  const [file, setFile] = useState(null)
  const [report, setReport] = useState(null)

  const handleProcess = () => {
    setReport({
      transcription: "Sample transcription of the meeting...",
      summary: [
        "Key point 1",
        "Key point 2",
        "Key point 3",
        "Key point 4",
        "Key point 5"
      ],
      actions: [
        { task: "Follow up with client", dueDate: "", completed: false },
        { task: "Prepare proposal", dueDate: "", completed: false },
        { task: "Schedule next meeting", dueDate: "", completed: false }
      ]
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
            <h1 className="text-3xl font-bold text-gradient">Module 2: Automated Meeting Reports</h1>
            <p className="text-sm text-muted-foreground">The Unlearning School</p>
          </div>
        </div>

        <div className="space-y-6">
          <Card className="border-2 border-primary/20 bg-primary/5">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-primary" />
                Brief
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-foreground">
                From a real recording, we'll get transcription, summary, and action items automatically.
              </p>
            </CardContent>
          </Card>

          <Card className="border-2">
            <CardHeader>
              <CardTitle>Input</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label className="block text-sm font-semibold mb-2">Upload audio/video file or add link</label>
                <div className="border-2 border-dashed border-border rounded-xl p-8 text-center">
                  <Upload className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                  <p className="text-sm text-muted-foreground mb-2">Drag and drop or click to upload</p>
                  <Input type="file" accept="audio/*,video/*" onChange={(e) => setFile(e.target.files[0])} />
                </div>
                <p className="text-xs text-muted-foreground mt-2">Or paste a link to the recording</p>
                <Input placeholder="https://..." className="mt-2" />
              </div>
              <Button onClick={handleProcess} className="btn-3d bg-secondary">
                Process Recording
              </Button>
            </CardContent>
          </Card>

          {report && (
            <>
              <Card className="border-2">
                <CardHeader>
                  <CardTitle>Transcription</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">{report.transcription}</p>
                </CardContent>
              </Card>

              <Card className="border-2">
                <CardHeader>
                  <CardTitle>Summary</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {report.summary.map((point, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="text-primary">•</span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>

              <Card className="border-2">
                <CardHeader>
                  <CardTitle>Action Items</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {report.actions.map((action, i) => (
                      <div key={i} className="flex items-center gap-3 p-3 bg-secondary/5 rounded-lg">
                        <input type="checkbox" className="w-5 h-5" />
                        <span className="flex-1">{action.task}</span>
                        <Input type="date" className="w-40" placeholder="Due date" />
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </>
          )}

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
                  <span>Meeting report (title, summary, actions)</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-green-600 mt-1" />
                  <span>Send recap button</span>
                </li>
              </ul>
              <p className="text-sm text-muted-foreground mt-4">
                Success Criteria: Delivery in under 10 minutes from upload
              </p>
            </CardContent>
          </Card>

          <Button onClick={() => navigate('/feedback/2')} className="w-full btn-3d bg-primary h-14">
            Complete Module & Leave Feedback
          </Button>
        </div>
      </div>
    </div>
  )
}
EOF

# Module 3 & 4 - similar structure
cat > Module3.jsx << 'EOF'
import { useNavigate } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { ArrowLeft } from 'lucide-react'

export default function Module3({ appState }) {
  const navigate = useNavigate()
  return (
    <div className="min-h-screen bg-white p-4">
      <div className="container mx-auto max-w-5xl">
        <div className="flex items-center gap-4 mb-8">
          <Button variant="ghost" size="icon" onClick={() => navigate(-1)}>
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <div>
            <h1 className="text-3xl font-bold text-gradient">Module 3: Simple Published Webpage</h1>
            <p className="text-sm text-muted-foreground">The Unlearning School</p>
          </div>
        </div>
        <Card className="p-8">
          <p>Module 3 content - From idea to live in ≤30 minutes</p>
        </Card>
      </div>
    </div>
  )
}
EOF

cat > Module4.jsx << 'EOF'
import { useNavigate } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { ArrowLeft } from 'lucide-react'

export default function Module4({ appState }) {
  const navigate = useNavigate()
  return (
    <div className="min-h-screen bg-white p-4">
      <div className="container mx-auto max-w-5xl">
        <div className="flex items-center gap-4 mb-8">
          <Button variant="ghost" size="icon" onClick={() => navigate(-1)}>
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <div>
            <h1 className="text-3xl font-bold text-gradient">Module 4: Custom Chatbot</h1>
            <p className="text-sm text-muted-foreground">The Unlearning School</p>
          </div>
        </div>
        <Card className="p-8">
          <p>Module 4 content - Chatbot trained on your content</p>
        </Card>
      </div>
    </div>
  )
}
EOF

echo "All modules created!"
