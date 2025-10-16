import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Checkbox } from '@/components/ui/checkbox'
import { ArrowLeft, Upload, FileAudio, FileVideo, CheckCircle, Download, Send } from 'lucide-react'

export default function Module2({ appState, updateAppState, userRole }) {
  const navigate = useNavigate()
  const [activeTab, setActiveTab] = useState('brief')
  const [uploadedFile, setUploadedFile] = useState(null)
  const [transcript, setTranscript] = useState(null)
  const [actions, setActions] = useState([])

  const handleFileUpload = (e) => {
    const file = e.target.files[0]
    if (file) {
      setUploadedFile(file)
      // Simulate processing
      setTimeout(() => {
        generateTranscript()
      }, 2000)
    }
  }

  const generateTranscript = () => {
    setTranscript({
      speakers: [
        { name: 'Speaker 1', segments: [
          { time: '00:00', text: 'Welcome everyone to our Q1 planning meeting. Let\'s start by reviewing our objectives.' },
          { time: '02:15', text: 'I think we should focus on three main areas this quarter.' }
        ]},
        { name: 'Speaker 2', segments: [
          { time: '01:30', text: 'Thanks for organizing this. I\'ve prepared some data on our current progress.' },
          { time: '03:00', text: 'I agree. We also need to allocate resources for the new AI initiative.' }
        ]}
      ],
      summary: [
        'Team reviewed Q1 objectives and current progress',
        'Identified three main focus areas for the quarter',
        'Discussed resource allocation for new AI initiative',
        'Agreed on weekly check-ins to track progress',
        'Set deadline for initial deliverables by end of month'
      ],
      actions: [
        { id: 1, task: 'Prepare detailed resource allocation plan', assignee: 'Speaker 2', dueDate: '', completed: false },
        { id: 2, task: 'Schedule weekly check-in meetings', assignee: 'Speaker 1', dueDate: '', completed: false },
        { id: 3, task: 'Draft Q1 objectives document', assignee: 'Team', dueDate: '', completed: false },
        { id: 4, task: 'Research AI initiative requirements', assignee: 'Speaker 2', dueDate: '', completed: false }
      ]
    })
    setActions([
      { id: 1, task: 'Prepare detailed resource allocation plan', assignee: 'Speaker 2', dueDate: '', completed: false },
      { id: 2, task: 'Schedule weekly check-in meetings', assignee: 'Speaker 1', dueDate: '', completed: false },
      { id: 3, task: 'Draft Q1 objectives document', assignee: 'Team', dueDate: '', completed: false },
      { id: 4, task: 'Research AI initiative requirements', assignee: 'Speaker 2', dueDate: '', completed: false }
    ])
  }

  const handleActionChange = (id, field, value) => {
    setActions(actions.map(action =>
      action.id === id ? { ...action, [field]: value } : action
    ))
  }

  const handleMarkComplete = () => {
    const deliverable = {
      meetingTitle: appState.intakeData?.meetingTitle || 'Meeting Report',
      transcript: 'Generated',
      summary: transcript.summary,
      actions: actions,
      completedAt: new Date().toISOString()
    }

    const updatedModules = appState.modules.map(m =>
      m.id === 2 ? { ...m, status: 'completed', deliverable } : m
    )

    updateAppState({ modules: updatedModules })
    navigate('/feedback/2')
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
            <h1 className="text-3xl font-bold">Module 2: Automated Meeting Reports</h1>
            <p className="text-muted-foreground">From recording to action items</p>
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
                From a real recording, we'll generate a transcript, summary, and action list automatically.
              </p>
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 space-y-2">
                <h4 className="font-semibold">What you'll get:</h4>
                <ul className="space-y-1 text-sm">
                  <li>• Automatic transcription with speaker identification</li>
                  <li>• 5-point summary of key discussion points</li>
                  <li>• Action items with assignees and due dates</li>
                  <li>• Professional meeting report ready to share</li>
                </ul>
              </div>
              <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                <p className="text-sm font-semibold">⏱️ Criterion: Delivery under 10 minutes from upload</p>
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
              <CardTitle>Upload Meeting Recording</CardTitle>
              <CardDescription>Audio or video file, or add a link</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {!uploadedFile ? (
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-12 text-center hover:border-blue-400 transition-colors">
                  <input
                    type="file"
                    accept="audio/*,video/*"
                    onChange={handleFileUpload}
                    className="hidden"
                    id="file-upload"
                  />
                  <label htmlFor="file-upload" className="cursor-pointer">
                    <Upload className="w-12 h-12 mx-auto mb-4 text-gray-400" />
                    <p className="text-lg font-semibold mb-2">Upload Recording</p>
                    <p className="text-sm text-muted-foreground">
                      Click to browse or drag and drop<br/>
                      Supports audio and video files
                    </p>
                  </label>
                </div>
              ) : (
                <Card className="bg-green-50 border-green-200">
                  <CardContent className="pt-6">
                    <div className="flex items-center gap-4">
                      {uploadedFile.type.startsWith('audio') ? (
                        <FileAudio className="w-12 h-12 text-green-600" />
                      ) : (
                        <FileVideo className="w-12 h-12 text-green-600" />
                      )}
                      <div className="flex-1">
                        <p className="font-semibold">{uploadedFile.name}</p>
                        <p className="text-sm text-muted-foreground">
                          {(uploadedFile.size / 1024 / 1024).toFixed(2)} MB
                        </p>
                      </div>
                      <CheckCircle className="w-6 h-6 text-green-600" />
                    </div>
                  </CardContent>
                </Card>
              )}

              <div className="space-y-2">
                <p className="text-sm font-semibold">Or add a link:</p>
                <Input placeholder="https://example.com/recording.mp4" />
              </div>

              {uploadedFile && (
                <Button onClick={() => setActiveTab('test')} className="w-full">
                  Process Recording
                </Button>
              )}
            </CardContent>
          </Card>
        )}

        {/* Test & Demo Tab */}
        {activeTab === 'test' && transcript && (
          <Card>
            <CardHeader>
              <CardTitle>Meeting Report</CardTitle>
              <CardDescription>Generated from your recording</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Transcript */}
              <div className="space-y-3">
                <h3 className="text-lg font-semibold">Transcript</h3>
                <div className="max-h-64 overflow-y-auto space-y-4 p-4 bg-gray-50 rounded-lg border">
                  {transcript.speakers.map((speaker, idx) => (
                    <div key={idx} className="space-y-2">
                      <p className="font-semibold text-sm text-blue-600">{speaker.name}</p>
                      {speaker.segments.map((segment, segIdx) => (
                        <div key={segIdx} className="ml-4">
                          <span className="text-xs text-muted-foreground">[{segment.time}]</span>
                          <p className="text-sm mt-1">{segment.text}</p>
                        </div>
                      ))}
                    </div>
                  ))}
                </div>
              </div>

              {/* Summary */}
              <div className="space-y-3">
                <h3 className="text-lg font-semibold">Summary (5 bullets)</h3>
                <ul className="space-y-2 p-4 bg-blue-50 rounded-lg border border-blue-200">
                  {transcript.summary.map((point, idx) => (
                    <li key={idx} className="text-sm flex gap-2">
                      <span className="text-blue-600">•</span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Action List */}
              <div className="space-y-3">
                <h3 className="text-lg font-semibold">Action Items</h3>
                <div className="space-y-3">
                  {actions.map((action) => (
                    <Card key={action.id}>
                      <CardContent className="pt-4">
                        <div className="flex items-start gap-3">
                          <Checkbox
                            checked={action.completed}
                            onCheckedChange={(checked) => handleActionChange(action.id, 'completed', checked)}
                          />
                          <div className="flex-1 space-y-2">
                            <p className="text-sm font-medium">{action.task}</p>
                            <div className="flex gap-2 flex-wrap">
                              <Input
                                placeholder="Assignee"
                                value={action.assignee}
                                onChange={(e) => handleActionChange(action.id, 'assignee', e.target.value)}
                                className="max-w-[150px] h-8 text-sm"
                              />
                              <Input
                                type="date"
                                value={action.dueDate}
                                onChange={(e) => handleActionChange(action.id, 'dueDate', e.target.value)}
                                className="max-w-[150px] h-8 text-sm"
                              />
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>

              <Button onClick={() => setActiveTab('deliverable')} className="w-full">
                Continue to Deliverable
              </Button>
            </CardContent>
          </Card>
        )}

        {/* Deliverable Tab */}
        {activeTab === 'deliverable' && (
          <Card>
            <CardHeader>
              <CardTitle>Your Deliverables</CardTitle>
              <CardDescription>Ready to share</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <Card className="bg-green-50 border-green-200">
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <CheckCircle className="w-5 h-5 text-green-600" />
                    Meeting Report
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="p-4 bg-white rounded-lg border">
                    <p className="font-semibold mb-2">{appState.intakeData?.meetingTitle || 'Meeting Report'}</p>
                    <p className="text-sm text-muted-foreground mb-3">
                      Generated on {new Date().toLocaleDateString()}
                    </p>
                    <div className="space-y-2 text-sm">
                      <p><strong>Transcript:</strong> ✓ Generated with speaker identification</p>
                      <p><strong>Summary:</strong> {transcript?.summary.length || 0} key points</p>
                      <p><strong>Actions:</strong> {actions.length} items identified</p>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="outline" className="flex-1">
                      <Download className="w-4 h-4 mr-2" />
                      Download Report
                    </Button>
                    <Button variant="outline" className="flex-1">
                      <Send className="w-4 h-4 mr-2" />
                      Send Recap
                    </Button>
                  </div>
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

