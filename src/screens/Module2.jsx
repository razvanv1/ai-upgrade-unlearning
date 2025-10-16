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
