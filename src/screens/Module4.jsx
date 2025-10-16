import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { ArrowLeft, Plus, X, MessageSquare, CheckCircle, ExternalLink, FileText } from 'lucide-react'

export default function Module4({ appState, updateAppState, userRole }) {
  const navigate = useNavigate()
  const [activeTab, setActiveTab] = useState('brief')
  const [contentLinks, setContentLinks] = useState([''])
  const [validationQuestions, setValidationQuestions] = useState(Array(10).fill(''))
  const [testResults, setTestResults] = useState(null)
  const [chatbotUrl, setChatbotUrl] = useState('')

  const addContentLink = () => {
    setContentLinks([...contentLinks, ''])
  }

  const removeContentLink = (index) => {
    setContentLinks(contentLinks.filter((_, i) => i !== index))
  }

  const updateContentLink = (index, value) => {
    const newLinks = [...contentLinks]
    newLinks[index] = value
    setContentLinks(newLinks)
  }

  const updateQuestion = (index, value) => {
    const newQuestions = [...validationQuestions]
    newQuestions[index] = value
    setValidationQuestions(newQuestions)
  }

  const handleRunValidation = () => {
    const questions = validationQuestions.filter(q => q.trim())
    const results = questions.map((question, index) => ({
      question,
      answer: `This is a simulated chatbot response based on your uploaded content. The answer addresses: "${question}" with relevant information from your documents.`,
      source: `Document ${(index % 3) + 1}`,
      correct: Math.random() > 0.15 // 85% accuracy simulation
    }))
    setTestResults(results)
    setChatbotUrl(`https://chatbot.ai-upgrade.example.com/${Date.now()}`)
  }

  const handleMarkComplete = () => {
    const correctCount = testResults?.filter(r => r.correct).length || 0
    const deliverable = {
      chatbotLink: chatbotUrl || 'https://chatbot.ai-upgrade.example.com/demo',
      contentSources: contentLinks.filter(l => l.trim()).length,
      validationScore: `${correctCount}/${testResults?.length || 10} correct`,
      completedAt: new Date().toISOString()
    }

    const updatedModules = appState.modules.map(m =>
      m.id === 4 ? { ...m, status: 'completed', deliverable } : m
    )

    updateAppState({ modules: updatedModules })
    navigate('/feedback/4')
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
            <h1 className="text-3xl font-bold">Module 4: Custom Chatbot</h1>
            <p className="text-muted-foreground">Trained on your content for internal Q&A</p>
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
                A chatbot trained on your content, ready to answer questions from your team or customers.
              </p>
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 space-y-2">
                <h4 className="font-semibold">What you'll get:</h4>
                <ul className="space-y-1 text-sm">
                  <li>• Chatbot trained on your documents and content</li>
                  <li>• Answers with source citations</li>
                  <li>• Shareable link for your team</li>
                  <li>• Usage guide and best practices</li>
                </ul>
              </div>
              <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                <p className="text-sm font-semibold">⏱️ Criterion: ≥8/10 correct answers on validation</p>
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
              <CardTitle>Upload Your Content</CardTitle>
              <CardDescription>5-10 files or links (can be completed gradually)</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Content Links */}
              <div className="space-y-3">
                <Label>Content Sources</Label>
                <p className="text-sm text-muted-foreground">
                  Add links to documents, PDFs, or web pages
                </p>
                {contentLinks.map((link, index) => (
                  <div key={index} className="flex gap-2">
                    <Input
                      value={link}
                      onChange={(e) => updateContentLink(index, e.target.value)}
                      placeholder="https://example.com/document.pdf or file path"
                      className="flex-1"
                    />
                    {contentLinks.length > 1 && (
                      <Button
                        variant="outline"
                        size="icon"
                        onClick={() => removeContentLink(index)}
                      >
                        <X className="w-4 h-4" />
                      </Button>
                    )}
                  </div>
                ))}
                {contentLinks.length < 10 && (
                  <Button variant="outline" onClick={addContentLink} className="w-full">
                    <Plus className="w-4 h-4 mr-2" />
                    Add Another Source
                  </Button>
                )}
                <p className="text-xs text-muted-foreground">
                  {contentLinks.filter(l => l.trim()).length} of 5-10 sources added
                </p>
              </div>

              {/* Validation Questions */}
              <div className="space-y-3">
                <Label>10 Typical Questions</Label>
                <p className="text-sm text-muted-foreground">
                  What questions will your audience ask?
                </p>
                <div className="space-y-2 max-h-96 overflow-y-auto">
                  {validationQuestions.map((question, index) => (
                    <div key={index} className="space-y-1">
                      <Label htmlFor={`q-${index}`} className="text-xs text-muted-foreground">
                        Question {index + 1}
                      </Label>
                      <Input
                        id={`q-${index}`}
                        value={question}
                        onChange={(e) => updateQuestion(index, e.target.value)}
                        placeholder={`Question ${index + 1}`}
                      />
                    </div>
                  ))}
                </div>
              </div>

              <Button 
                onClick={() => setActiveTab('test')} 
                className="w-full"
                disabled={contentLinks.filter(l => l.trim()).length < 5 || validationQuestions.filter(q => q.trim()).length < 10}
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
              <CardTitle>Q&A Validation</CardTitle>
              <CardDescription>Test your chatbot on the validation set</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {!testResults ? (
                <div className="text-center py-12">
                  <MessageSquare className="w-16 h-16 mx-auto mb-4 text-blue-600" />
                  <h3 className="text-xl font-semibold mb-2">Ready to Train</h3>
                  <p className="text-muted-foreground mb-6">
                    Your chatbot will be trained on {contentLinks.filter(l => l.trim()).length} sources
                    and tested with {validationQuestions.filter(q => q.trim()).length} questions
                  </p>
                  <Button onClick={handleRunValidation} size="lg">
                    Train & Validate Chatbot
                  </Button>
                </div>
              ) : (
                <div className="space-y-4">
                  {/* Results Summary */}
                  <Card className="bg-blue-50 border-blue-200">
                    <CardContent className="pt-6">
                      <div className="text-center">
                        <p className="text-3xl font-bold text-blue-600 mb-2">
                          {testResults.filter(r => r.correct).length}/{testResults.length}
                        </p>
                        <p className="text-sm text-muted-foreground">Correct Answers</p>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Individual Results */}
                  <div className="space-y-3 max-h-96 overflow-y-auto">
                    {testResults.map((result, index) => (
                      <Card key={index} className={result.correct ? 'border-green-200' : 'border-red-200'}>
                        <CardHeader>
                          <CardTitle className="text-sm flex items-center justify-between">
                            <span>Q{index + 1}: {result.question}</span>
                            {result.correct ? (
                              <CheckCircle className="w-5 h-5 text-green-600" />
                            ) : (
                              <X className="w-5 h-5 text-red-600" />
                            )}
                          </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-2">
                          <div className="p-3 bg-gray-50 rounded-lg">
                            <p className="text-sm">{result.answer}</p>
                          </div>
                          <p className="text-xs text-muted-foreground flex items-center gap-1">
                            <FileText className="w-3 h-3" />
                            Source: {result.source}
                          </p>
                        </CardContent>
                      </Card>
                    ))}
                  </div>

                  <Button onClick={() => setActiveTab('deliverable')} className="w-full">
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
              <CardDescription>Chatbot is ready!</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <Card className="bg-green-50 border-green-200">
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <CheckCircle className="w-5 h-5 text-green-600" />
                    Chatbot Link
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="p-4 bg-white rounded-lg border">
                    <p className="text-sm text-muted-foreground mb-2">Your chatbot is live at:</p>
                    <a 
                      href={chatbotUrl || '#'} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-blue-600 font-medium hover:underline flex items-center gap-2"
                    >
                      {chatbotUrl || 'https://chatbot.ai-upgrade.example.com/demo'}
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  </div>
                  <Button variant="outline" className="w-full">
                    Copy Link
                  </Button>
                </CardContent>
              </Card>

              <Card className="bg-green-50 border-green-200">
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <CheckCircle className="w-5 h-5 text-green-600" />
                    Usage Guide
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ol className="space-y-2 text-sm">
                    <li>1. Share the chatbot link with your team</li>
                    <li>2. Users can ask questions in natural language</li>
                    <li>3. Chatbot will cite sources for each answer</li>
                    <li>4. Add more content anytime to improve accuracy</li>
                    <li>5. Monitor usage and refine based on feedback</li>
                  </ol>
                  <Button variant="outline" className="w-full mt-3">
                    Download Full Guide
                  </Button>
                </CardContent>
              </Card>

              <Card className="bg-blue-50 border-blue-200">
                <CardContent className="pt-6">
                  <p className="text-sm">
                    <strong>Validation Score:</strong> {testResults?.filter(r => r.correct).length || 0}/{testResults?.length || 10} correct answers
                    {testResults && testResults.filter(r => r.correct).length >= 8 && (
                      <span className="text-green-600 ml-2">✓ Meets criterion (≥8/10)</span>
                    )}
                  </p>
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

