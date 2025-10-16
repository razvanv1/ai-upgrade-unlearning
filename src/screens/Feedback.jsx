import { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { Checkbox } from '@/components/ui/checkbox'
import { ArrowLeft, Mic, Square, Play, Pause, CheckCircle } from 'lucide-react'

export default function Feedback({ appState, updateAppState }) {
  const navigate = useNavigate()
  const { moduleId } = useParams()
  const [feedbackType, setFeedbackType] = useState(moduleId && moduleId !== 'general' ? 'module' : 'testimonial')
  const [answers, setAnswers] = useState({
    wentWell: '',
    unclear: '',
    nextSteps: ''
  })
  const [isRecording, setIsRecording] = useState(false)
  const [recordingTime, setRecordingTime] = useState(0)
  const [audioBlob, setAudioBlob] = useState(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [approveMarketing, setApproveMarketing] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const maxRecordingTime = 60 // seconds

  const feedbackQuestions = [
    { id: 'wentWell', label: 'What went well?', placeholder: 'Share what worked well in this module...' },
    { id: 'unclear', label: 'What remains unclear?', placeholder: 'What questions or concerns do you still have?' },
    { id: 'nextSteps', label: 'What do we do until the next session?', placeholder: 'What tasks or practice should you focus on?' }
  ]

  const handleStartRecording = () => {
    setIsRecording(true)
    setRecordingTime(0)
    setAudioBlob(null)
    
    // Simulate recording timer
    const timer = setInterval(() => {
      setRecordingTime(prev => {
        if (prev >= maxRecordingTime) {
          handleStopRecording()
          clearInterval(timer)
          return maxRecordingTime
        }
        return prev + 1
      })
    }, 1000)
  }

  const handleStopRecording = () => {
    setIsRecording(false)
    // Simulate audio blob creation
    setAudioBlob({ duration: recordingTime, timestamp: Date.now() })
  }

  const handlePlayPause = () => {
    setIsPlaying(!isPlaying)
    // In a real implementation, this would control audio playback
  }

  const handleSubmit = () => {
    const feedbackData = {
      moduleId: moduleId,
      type: feedbackType,
      answers: answers,
      audio: audioBlob,
      approveMarketing: approveMarketing,
      timestamp: new Date().toISOString()
    }

    updateAppState({
      feedback: [...appState.feedback, feedbackData]
    })

    setSubmitted(true)
    setTimeout(() => {
      navigate(moduleId && moduleId !== 'general' ? '/dashboard' : '/home')
    }, 2000)
  }

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  if (submitted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
        <Card className="w-full max-w-md shadow-xl">
          <CardContent className="pt-12 pb-12 text-center space-y-4">
            <div className="mx-auto w-20 h-20 bg-green-100 rounded-full flex items-center justify-center">
              <CheckCircle className="w-10 h-10 text-green-600" />
            </div>
            <h2 className="text-2xl font-bold">Thank You!</h2>
            <p className="text-muted-foreground">
              Your feedback has been recorded and will help improve your experience.
            </p>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8 px-4">
      <div className="max-w-3xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" onClick={() => navigate(-1)}>
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <div>
            <h1 className="text-3xl font-bold">
              {feedbackType === 'testimonial' ? 'Leave Testimonial' : 'Module Feedback'}
            </h1>
            <p className="text-muted-foreground">
              {feedbackType === 'testimonial' 
                ? 'Share your overall experience' 
                : `Feedback for Module ${moduleId}`}
            </p>
          </div>
        </div>

        {/* Toggle Feedback Type */}
        <Card>
          <CardContent className="pt-6">
            <div className="flex gap-2">
              <Button
                variant={feedbackType === 'module' ? 'default' : 'outline'}
                onClick={() => setFeedbackType('module')}
                className="flex-1"
              >
                Module Feedback
              </Button>
              <Button
                variant={feedbackType === 'testimonial' ? 'default' : 'outline'}
                onClick={() => setFeedbackType('testimonial')}
                className="flex-1"
              >
                Testimonial
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Written Feedback */}
        {feedbackType === 'module' && (
          <Card>
            <CardHeader>
              <CardTitle>Written Feedback</CardTitle>
              <CardDescription>Answer these 3 questions</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {feedbackQuestions.map((question) => (
                <div key={question.id} className="space-y-2">
                  <Label htmlFor={question.id}>{question.label}</Label>
                  <Textarea
                    id={question.id}
                    value={answers[question.id]}
                    onChange={(e) => setAnswers({ ...answers, [question.id]: e.target.value })}
                    placeholder={question.placeholder}
                    rows={3}
                  />
                </div>
              ))}
            </CardContent>
          </Card>
        )}

        {/* Audio Recording */}
        <Card>
          <CardHeader>
            <CardTitle>
              {feedbackType === 'testimonial' ? 'Audio Testimonial' : 'Audio Feedback'}
            </CardTitle>
            <CardDescription>
              Record your thoughts (max 60 seconds)
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Recording Interface */}
            <div className="text-center space-y-4">
              {!audioBlob ? (
                <>
                  <div className="mx-auto w-32 h-32 bg-gradient-to-br from-red-500 to-pink-600 rounded-full flex items-center justify-center">
                    {isRecording ? (
                      <div className="animate-pulse">
                        <Mic className="w-16 h-16 text-white" />
                      </div>
                    ) : (
                      <Mic className="w-16 h-16 text-white" />
                    )}
                  </div>
                  
                  <div className="text-3xl font-bold">
                    {formatTime(recordingTime)} / {formatTime(maxRecordingTime)}
                  </div>

                  {isRecording ? (
                    <Button onClick={handleStopRecording} size="lg" variant="destructive">
                      <Square className="w-5 h-5 mr-2" />
                      Stop Recording
                    </Button>
                  ) : (
                    <Button onClick={handleStartRecording} size="lg">
                      <Mic className="w-5 h-5 mr-2" />
                      {recordingTime > 0 ? 'Re-record' : 'Start Recording'}
                    </Button>
                  )}
                </>
              ) : (
                <>
                  <div className="mx-auto w-32 h-32 bg-green-100 rounded-full flex items-center justify-center">
                    <CheckCircle className="w-16 h-16 text-green-600" />
                  </div>
                  
                  <div>
                    <p className="text-xl font-semibold mb-1">Recording Complete</p>
                    <p className="text-muted-foreground">Duration: {formatTime(audioBlob.duration)}</p>
                  </div>

                  <div className="flex gap-2 justify-center">
                    <Button onClick={handlePlayPause} variant="outline">
                      {isPlaying ? <Pause className="w-4 h-4 mr-2" /> : <Play className="w-4 h-4 mr-2" />}
                      {isPlaying ? 'Pause' : 'Play'}
                    </Button>
                    <Button onClick={() => setAudioBlob(null)} variant="outline">
                      Re-record
                    </Button>
                  </div>
                </>
              )}
            </div>

            {/* Marketing Approval (for testimonials) */}
            {feedbackType === 'testimonial' && audioBlob && (
              <div className="flex items-start gap-3 p-4 bg-blue-50 rounded-lg border border-blue-200">
                <Checkbox
                  id="marketing"
                  checked={approveMarketing}
                  onCheckedChange={setApproveMarketing}
                />
                <div className="flex-1">
                  <Label htmlFor="marketing" className="cursor-pointer">
                    Approve use on website/marketing
                  </Label>
                  <p className="text-xs text-muted-foreground mt-1">
                    I give permission to use this testimonial for promotional purposes
                  </p>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Submit Button */}
        <Button 
          onClick={handleSubmit} 
          className="w-full h-12 text-base font-semibold" 
          size="lg"
          disabled={feedbackType === 'module' && !answers.wentWell && !audioBlob}
        >
          Submit Feedback
        </Button>

        {/* Info */}
        <Card className="bg-gray-50">
          <CardContent className="pt-6">
            <p className="text-sm text-muted-foreground">
              💡 Your feedback helps us improve the program and ensures you get the most value from each session.
              {feedbackType === 'testimonial' && ' Testimonials help others understand the program benefits.'}
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

