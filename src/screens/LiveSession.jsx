import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Textarea } from '@/components/ui/textarea'
import { Input } from '@/components/ui/input'
import { ArrowLeft, Clock, FileText, Bookmark, CheckCircle, Send, Plus } from 'lucide-react'

export default function LiveSession({ appState, updateAppState, userRole }) {
  const navigate = useNavigate()
  const [timer, setTimer] = useState(0)
  const [isRunning, setIsRunning] = useState(false)
  const [currentSegment, setCurrentSegment] = useState(0)
  const [notes, setNotes] = useState('')
  const [bookmarks, setBookmarks] = useState([])
  const [newBookmark, setNewBookmark] = useState('')

  const segments = [
    { name: 'Introduction', duration: 10 },
    { name: 'Main Work', duration: 25 },
    { name: 'Practice', duration: 10 },
    { name: 'Wrap-up', duration: 5 }
  ]

  useEffect(() => {
    let interval
    if (isRunning) {
      interval = setInterval(() => {
        setTimer(prev => prev + 1)
      }, 1000)
    }
    return () => clearInterval(interval)
  }, [isRunning])

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
  }

  const addBookmark = () => {
    if (newBookmark.trim()) {
      setBookmarks([...bookmarks, {
        time: formatTime(timer),
        text: newBookmark,
        timestamp: Date.now()
      }])
      setNewBookmark('')
    }
  }

  const handleGenerateRecap = () => {
    const recap = {
      date: new Date().toISOString(),
      duration: timer,
      notes: notes,
      bookmarks: bookmarks,
      segment: segments[currentSegment].name
    }
    
    updateAppState({
      tasks: [...appState.tasks, {
        id: Date.now(),
        title: 'Review session recap',
        dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
        completed: false
      }]
    })
    
    navigate('/dashboard')
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-4 px-4">
      <div className="max-w-7xl mx-auto space-y-4">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" onClick={() => navigate('/home')}>
              <ArrowLeft className="w-5 h-5" />
            </Button>
            <div>
              <h1 className="text-2xl font-bold">Live Session</h1>
              <p className="text-sm text-muted-foreground">Interactive work mode</p>
            </div>
          </div>
          <div className="flex gap-2">
            <Button
              variant={isRunning ? 'destructive' : 'default'}
              onClick={() => setIsRunning(!isRunning)}
            >
              {isRunning ? 'Pause' : 'Start'} Timer
            </Button>
          </div>
        </div>

        {/* Main Grid */}
        <div className="grid lg:grid-cols-2 gap-4">
          {/* Panel A: Agenda & Timer */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Clock className="w-5 h-5" />
                Agenda & Timer
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Timer Display */}
              <div className="text-center p-6 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl text-white">
                <div className="text-5xl font-bold mb-2">{formatTime(timer)}</div>
                <div className="text-sm opacity-90">Session Time</div>
              </div>

              {/* Segments */}
              <div className="space-y-2">
                {segments.map((segment, index) => (
                  <div
                    key={index}
                    className={`p-3 rounded-lg border-2 transition-all cursor-pointer ${
                      currentSegment === index
                        ? 'border-blue-500 bg-blue-50'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                    onClick={() => setCurrentSegment(index)}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-medium">{segment.name}</span>
                      <span className="text-sm text-muted-foreground">{segment.duration} min</span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Panel B: Session Resources */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileText className="w-5 h-5" />
                Session Resources
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                <div>
                  <h4 className="font-semibold text-sm mb-2">Consultant Materials</h4>
                  <div className="space-y-2">
                    <div className="p-3 bg-gray-50 rounded-lg border hover:border-blue-300 transition-colors cursor-pointer">
                      <p className="text-sm font-medium">Module 1 Guide</p>
                      <p className="text-xs text-muted-foreground">PDF • 2.3 MB</p>
                    </div>
                    <div className="p-3 bg-gray-50 rounded-lg border hover:border-blue-300 transition-colors cursor-pointer">
                      <p className="text-sm font-medium">Example Prompts</p>
                      <p className="text-xs text-muted-foreground">Document • 156 KB</p>
                    </div>
                  </div>
                </div>

                <div>
                  <h4 className="font-semibold text-sm mb-2">Client Materials</h4>
                  <div className="space-y-2">
                    {appState.materials.length > 0 ? (
                      appState.materials.slice(0, 3).map((material, index) => (
                        <div key={index} className="p-3 bg-gray-50 rounded-lg border hover:border-blue-300 transition-colors cursor-pointer">
                          <p className="text-sm font-medium">{material.title}</p>
                          <p className="text-xs text-muted-foreground">{material.type}</p>
                        </div>
                      ))
                    ) : (
                      <p className="text-sm text-muted-foreground">No materials uploaded yet</p>
                    )}
                  </div>
                </div>

                <Button variant="outline" className="w-full" onClick={() => navigate('/materials')}>
                  <Plus className="w-4 h-4 mr-2" />
                  View All Materials
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Panel C: Live Notes */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileText className="w-5 h-5" />
                Live Notes
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <Textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Take notes during the session... Time markers will be added automatically."
                rows={12}
                className="resize-none"
              />
              <div className="flex gap-2">
                <Button variant="outline" size="sm" onClick={() => setNotes(notes + `\n[${formatTime(timer)}] `)}>
                  Add Time Marker
                </Button>
                <Button variant="outline" size="sm" onClick={() => setNotes(notes + ' **HIGHLIGHT** ')}>
                  Highlight
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Panel D: Bookmarks */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Bookmark className="w-5 h-5" />
                Demo Bookmarks
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <p className="text-sm text-muted-foreground">
                  "Show me where is..." - Quick index to key sections
                </p>
                
                <div className="flex gap-2">
                  <Input
                    value={newBookmark}
                    onChange={(e) => setNewBookmark(e.target.value)}
                    placeholder="Add bookmark..."
                    onKeyPress={(e) => e.key === 'Enter' && addBookmark()}
                  />
                  <Button onClick={addBookmark}>
                    <Plus className="w-4 h-4" />
                  </Button>
                </div>
              </div>

              <div className="space-y-2 max-h-64 overflow-y-auto">
                {bookmarks.length > 0 ? (
                  bookmarks.map((bookmark, index) => (
                    <div key={index} className="p-3 bg-gray-50 rounded-lg border">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <p className="text-sm font-medium">{bookmark.text}</p>
                          <p className="text-xs text-muted-foreground">at {bookmark.time}</p>
                        </div>
                        <Button variant="ghost" size="sm">
                          Go
                        </Button>
                      </div>
                    </div>
                  ))
                ) : (
                  <p className="text-sm text-muted-foreground text-center py-8">
                    No bookmarks yet. Add important moments during the session.
                  </p>
                )}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Actions */}
        <Card className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white border-0">
          <CardContent className="pt-6">
            <div className="flex flex-wrap gap-3 justify-center">
              <Button variant="secondary" onClick={addBookmark}>
                <Bookmark className="w-4 h-4 mr-2" />
                Add Bookmark
              </Button>
              <Button variant="secondary">
                <CheckCircle className="w-4 h-4 mr-2" />
                Mark Deliverable
              </Button>
              <Button variant="secondary">
                <Send className="w-4 h-4 mr-2" />
                Send Recap
              </Button>
              <Button 
                variant="secondary" 
                className="bg-white text-blue-600 hover:bg-gray-100"
                onClick={handleGenerateRecap}
              >
                Generate Summary + Tasks
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

