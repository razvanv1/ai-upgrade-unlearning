import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { ArrowLeft, Play, ThumbsUp, ThumbsDown, CheckCircle, Download } from 'lucide-react'

export default function Module1({ appState, updateAppState, userRole }) {
  const navigate = useNavigate()
  const [activeTab, setActiveTab] = useState('brief')
  const [selectedTasks, setSelectedTasks] = useState([])
  const [stylePreferences, setStylePreferences] = useState({
    tone: '',
    length: '',
    format: ''
  })
  const [testQuestions, setTestQuestions] = useState(['', '', '', '', ''])
  const [testResults, setTestResults] = useState(null)
  const [ratings, setRatings] = useState([])

  const handleRunTest = () => {
    // Simulate test results
    const results = testQuestions.filter(q => q.trim()).map((question, index) => ({
      question,
      answer: `This is a simulated AI response to: "${question}". The response follows your ${stylePreferences.tone} tone preference and provides a ${stylePreferences.length} answer in ${stylePreferences.format} format.`,
      useful: null
    }))
    setTestResults(results)
    setRatings(new Array(results.length).fill(null))
  }

  const handleRating = (index, useful) => {
    const newRatings = [...ratings]
    newRatings[index] = useful
    setRatings(newRatings)
  }

  const handleMarkComplete = () => {
    const usefulCount = ratings.filter(r => r === true).length
    const deliverable = {
      instructions: `AI Assistant configured with ${stylePreferences.tone} tone, ${stylePreferences.length} responses, ${stylePreferences.format} format`,
      testScore: `${usefulCount}/${ratings.length} useful responses`,
      completedAt: new Date().toISOString()
    }

    const updatedModules = appState.modules.map(m =>
      m.id === 1 ? { ...m, status: 'completed', deliverable } : m
    )

    updateAppState({ modules: updatedModules })
    navigate('/feedback/1')
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8 px-4">
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" onClick={() => navigate('/home')}>
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <div>
            <h1 className="text-3xl font-bold">Module 1: Personalized AI Assistant</h1>
            <p className="text-muted-foreground">Build an assistant in your style</p>
          </div>
        </div>

        {/* Tab Navigation */}
        <Card>
          <CardContent className="pt-6">
            <div className="flex gap-2 overflow-x-auto">
              {['brief', 'input', 'test', 'deliverable'].map((tab) => (
                <Button
                  key={tab}
                  variant={activeTab === tab ? 'default' : 'outline'}
                  onClick={() => setActiveTab(tab)}
                  className="capitalize"
                >
                  {tab === 'test' ? 'Test & Demo' : tab}
                </Button>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Brief Tab */}
        {activeTab === 'brief' && (
          <Card>
            <CardHeader>
              <CardTitle>What We'll Build</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-lg">
                We'll construct an AI assistant tailored to your communication style and needs. 
                You'll test it with real questions from your work.
              </p>
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 space-y-2">
                <h4 className="font-semibold">What you'll get:</h4>
                <ul className="space-y-1 text-sm">
                  <li>• Custom AI assistant configured to your preferences</li>
                  <li>• Tested on your real work questions</li>
                  <li>• Reusable instruction set</li>
                  <li>• 5-point usage guide</li>
                </ul>
              </div>
              <Button onClick={() => setActiveTab('input')} className="w-full">
                Continue to Input
              </Button>
            </CardContent>
          </Card>
        )}

        {/* Input Tab */}
        {activeTab === 'input' && (
          <Card>
            <CardHeader>
              <CardTitle>Configure Your Assistant</CardTitle>
              <CardDescription>Choose your preferences</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Task Selection */}
              <div className="space-y-3">
                <Label>Choose 3 typical tasks</Label>
                {appState.intakeData?.repetitiveTasks.map((task, index) => (
                  <div key={index} className="flex items-center gap-3 p-3 border rounded-lg">
                    <input
                      type="checkbox"
                      checked={selectedTasks.includes(index)}
                      onChange={(e) => {
                        if (e.target.checked) {
                          setSelectedTasks([...selectedTasks, index])
                        } else {
                          setSelectedTasks(selectedTasks.filter(i => i !== index))
                        }
                      }}
                      className="w-4 h-4"
                    />
                    <span className="text-sm">{task}</span>
                  </div>
                ))}
              </div>

              {/* Style Preferences */}
              <div className="space-y-4">
                <h4 className="font-semibold">Style Preferences</h4>
                
                <div className="space-y-2">
                  <Label>Tone</Label>
                  <Select value={stylePreferences.tone} onValueChange={(value) => setStylePreferences({...stylePreferences, tone: value})}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select tone" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="professional">Professional</SelectItem>
                      <SelectItem value="friendly">Friendly</SelectItem>
                      <SelectItem value="casual">Casual</SelectItem>
                      <SelectItem value="formal">Formal</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label>Response Length</Label>
                  <Select value={stylePreferences.length} onValueChange={(value) => setStylePreferences({...stylePreferences, length: value})}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select length" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="brief">Brief (1-2 sentences)</SelectItem>
                      <SelectItem value="medium">Medium (1 paragraph)</SelectItem>
                      <SelectItem value="detailed">Detailed (multiple paragraphs)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label>Format</Label>
                  <Select value={stylePreferences.format} onValueChange={(value) => setStylePreferences({...stylePreferences, format: value})}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select format" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="paragraph">Paragraph</SelectItem>
                      <SelectItem value="bullets">Bullet points</SelectItem>
                      <SelectItem value="numbered">Numbered list</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <Button 
                onClick={() => setActiveTab('test')} 
                className="w-full"
                disabled={!stylePreferences.tone || !stylePreferences.length || !stylePreferences.format}
              >
                Continue to Test
              </Button>
            </CardContent>
          </Card>
        )}

        {/* Test & Demo Tab */}
        {activeTab === 'test' && (
          <Card>
            <CardHeader>
              <CardTitle>Test Your Assistant</CardTitle>
              <CardDescription>Enter 5 real questions from your work</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {!testResults ? (
                <>
                  {testQuestions.map((question, index) => (
                    <div key={index} className="space-y-2">
                      <Label>Question {index + 1}</Label>
                      <Input
                        value={question}
                        onChange={(e) => {
                          const newQuestions = [...testQuestions]
                          newQuestions[index] = e.target.value
                          setTestQuestions(newQuestions)
                        }}
                        placeholder={`Enter question ${index + 1}`}
                      />
                    </div>
                  ))}
                  <Button 
                    onClick={handleRunTest}
                    className="w-full"
                    disabled={testQuestions.filter(q => q.trim()).length < 5}
                  >
                    <Play className="w-4 h-4 mr-2" />
                    Run Test
                  </Button>
                </>
              ) : (
                <div className="space-y-4">
                  {testResults.map((result, index) => (
                    <Card key={index} className="border-2">
                      <CardHeader>
                        <CardTitle className="text-base">Q{index + 1}: {result.question}</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-3">
                        <div className="p-4 bg-gray-50 rounded-lg">
                          <p className="text-sm">{result.answer}</p>
                        </div>
                        <div className="flex gap-2">
                          <Button
                            variant={ratings[index] === true ? 'default' : 'outline'}
                            size="sm"
                            onClick={() => handleRating(index, true)}
                          >
                            <ThumbsUp className="w-4 h-4 mr-2" />
                            Useful
                          </Button>
                          <Button
                            variant={ratings[index] === false ? 'destructive' : 'outline'}
                            size="sm"
                            onClick={() => handleRating(index, false)}
                          >
                            <ThumbsDown className="w-4 h-4 mr-2" />
                            Not Useful
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                  
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                    <p className="font-semibold">
                      Results: {ratings.filter(r => r === true).length}/5 useful responses
                    </p>
                    <p className="text-sm text-muted-foreground mt-1">
                      Criterion: 4/5 useful answers in under 2 minutes
                    </p>
                  </div>

                  <Button 
                    onClick={() => setActiveTab('deliverable')}
                    className="w-full"
                    disabled={ratings.filter(r => r !== null).length < 5}
                  >
                    Continue to Deliverable
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>
        )}

        {/* Deliverable Tab */}
        {activeTab === 'deliverable' && (
          <Card>
            <CardHeader>
              <CardTitle>Your Deliverables</CardTitle>
              <CardDescription>Ready to use</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <Card className="bg-green-50 border-green-200">
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <CheckCircle className="w-5 h-5 text-green-600" />
                    Set of Reusable Instructions
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="p-4 bg-white rounded-lg border space-y-2">
                    <p className="text-sm font-mono">
                      Tone: {stylePreferences.tone}<br/>
                      Length: {stylePreferences.length}<br/>
                      Format: {stylePreferences.format}<br/>
                      Tasks: {selectedTasks.length} selected
                    </p>
                  </div>
                  <Button variant="outline" className="w-full mt-3">
                    <Download className="w-4 h-4 mr-2" />
                    Download Instructions
                  </Button>
                </CardContent>
              </Card>

              <Card className="bg-green-50 border-green-200">
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <CheckCircle className="w-5 h-5 text-green-600" />
                    5-Point Usage Guide
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ol className="space-y-2 text-sm">
                    <li>1. Copy the instruction set to your AI tool</li>
                    <li>2. Start with your most common tasks</li>
                    <li>3. Adjust tone and format as needed</li>
                    <li>4. Save successful prompts for reuse</li>
                    <li>5. Review and refine based on results</li>
                  </ol>
                  <Button variant="outline" className="w-full mt-3">
                    <Download className="w-4 h-4 mr-2" />
                    Download Guide
                  </Button>
                </CardContent>
              </Card>

              {userRole === 'consultant' && (
                <Button onClick={handleMarkComplete} className="w-full" size="lg">
                  Mark Module Complete
                </Button>
              )}

              {userRole === 'client' && (
                <div className="text-center p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                  <p className="text-sm">Waiting for consultant to mark this module as complete</p>
                </div>
              )}
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}

