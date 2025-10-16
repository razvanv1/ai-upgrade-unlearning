import { useNavigate } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { ArrowLeft, Download, FileText, CheckCircle } from 'lucide-react'

export default function ExportReport({ appState }) {
  const navigate = useNavigate()

  const completedModules = appState.modules.filter(m => m.status === 'completed')

  const handleDownload = (format) => {
    // Simulate download
    alert(`Downloading report in ${format.toUpperCase()} format...`)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8 px-4">
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" onClick={() => navigate('/dashboard')}>
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <div>
            <h1 className="text-3xl font-bold">Final Report</h1>
            <p className="text-muted-foreground">AI Upgrade Program Summary</p>
          </div>
        </div>

        {/* Report Preview */}
        <Card className="shadow-xl">
          <CardHeader className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white">
            <CardTitle className="text-2xl">AI Upgrade Final Report</CardTitle>
            <CardDescription className="text-blue-100">
              Generated on {new Date().toLocaleDateString('en-US', { 
                year: 'numeric', 
                month: 'long', 
                day: 'numeric' 
              })}
            </CardDescription>
          </CardHeader>
          <CardContent className="pt-6 space-y-6">
            {/* 1. Initial Objective */}
            <section className="space-y-3">
              <h2 className="text-xl font-bold flex items-center gap-2">
                <span className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 text-sm font-bold">1</span>
                Initial Objective
              </h2>
              <Card className="bg-gray-50">
                <CardContent className="pt-4">
                  <p className="text-sm">
                    {appState.intakeData?.mainObjective || 'Transform my workflow with AI tools and automation'}
                  </p>
                </CardContent>
              </Card>
            </section>

            {/* 2. Results by Modules */}
            <section className="space-y-3">
              <h2 className="text-xl font-bold flex items-center gap-2">
                <span className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 text-sm font-bold">2</span>
                Results by Modules
              </h2>
              <div className="space-y-3">
                {/* Module 1 */}
                <Card className={completedModules.find(m => m.id === 1) ? 'border-green-200 bg-green-50' : ''}>
                  <CardHeader>
                    <CardTitle className="text-base flex items-center gap-2">
                      {completedModules.find(m => m.id === 1) && <CheckCircle className="w-5 h-5 text-green-600" />}
                      Module 1: Personalized AI Assistant
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="text-sm space-y-2">
                    {completedModules.find(m => m.id === 1) ? (
                      <>
                        <p><strong>Set of Instructions:</strong> {completedModules.find(m => m.id === 1).deliverable.instructions}</p>
                        <p><strong>Test Summary:</strong> {completedModules.find(m => m.id === 1).deliverable.testScore}</p>
                      </>
                    ) : (
                      <p className="text-muted-foreground">Not completed</p>
                    )}
                  </CardContent>
                </Card>

                {/* Module 2 */}
                <Card className={completedModules.find(m => m.id === 2) ? 'border-green-200 bg-green-50' : ''}>
                  <CardHeader>
                    <CardTitle className="text-base flex items-center gap-2">
                      {completedModules.find(m => m.id === 2) && <CheckCircle className="w-5 h-5 text-green-600" />}
                      Module 2: Automated Meeting Reports
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="text-sm space-y-2">
                    {completedModules.find(m => m.id === 2) ? (
                      <>
                        <p><strong>Meeting Report:</strong> {completedModules.find(m => m.id === 2).deliverable.meetingTitle}</p>
                        <p><strong>Actions Generated:</strong> {completedModules.find(m => m.id === 2).deliverable.actions?.length || 0} items</p>
                      </>
                    ) : (
                      <p className="text-muted-foreground">Not completed</p>
                    )}
                  </CardContent>
                </Card>

                {/* Module 3 */}
                <Card className={completedModules.find(m => m.id === 3) ? 'border-green-200 bg-green-50' : ''}>
                  <CardHeader>
                    <CardTitle className="text-base flex items-center gap-2">
                      {completedModules.find(m => m.id === 3) && <CheckCircle className="w-5 h-5 text-green-600" />}
                      Module 3: Simple Webpage Published
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="text-sm space-y-2">
                    {completedModules.find(m => m.id === 3) ? (
                      <>
                        <p><strong>Page Text:</strong> {completedModules.find(m => m.id === 3).deliverable.structure}</p>
                        <p><strong>Live URL:</strong> <a href={completedModules.find(m => m.id === 3).deliverable.liveUrl} className="text-blue-600 hover:underline" target="_blank" rel="noopener noreferrer">{completedModules.find(m => m.id === 3).deliverable.liveUrl}</a></p>
                      </>
                    ) : (
                      <p className="text-muted-foreground">Not completed</p>
                    )}
                  </CardContent>
                </Card>

                {/* Module 4 */}
                <Card className={completedModules.find(m => m.id === 4) ? 'border-green-200 bg-green-50' : ''}>
                  <CardHeader>
                    <CardTitle className="text-base flex items-center gap-2">
                      {completedModules.find(m => m.id === 4) && <CheckCircle className="w-5 h-5 text-green-600" />}
                      Module 4: Custom Chatbot
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="text-sm space-y-2">
                    {completedModules.find(m => m.id === 4) ? (
                      <>
                        <p><strong>Chatbot Link:</strong> <a href={completedModules.find(m => m.id === 4).deliverable.chatbotLink} className="text-blue-600 hover:underline" target="_blank" rel="noopener noreferrer">{completedModules.find(m => m.id === 4).deliverable.chatbotLink}</a></p>
                        <p><strong>Validation:</strong> {completedModules.find(m => m.id === 4).deliverable.validationScore}</p>
                      </>
                    ) : (
                      <p className="text-muted-foreground">Not completed</p>
                    )}
                  </CardContent>
                </Card>
              </div>
            </section>

            {/* 3. Remaining Tasks */}
            <section className="space-y-3">
              <h2 className="text-xl font-bold flex items-center gap-2">
                <span className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 text-sm font-bold">3</span>
                Remaining Tasks
              </h2>
              <Card className="bg-gray-50">
                <CardContent className="pt-4">
                  {appState.tasks.filter(t => !t.completed).length > 0 ? (
                    <ul className="space-y-2 text-sm">
                      {appState.tasks.filter(t => !t.completed).map((task, index) => (
                        <li key={index}>• {task.title}</li>
                      ))}
                    </ul>
                  ) : (
                    <p className="text-sm text-green-600">✓ All tasks completed!</p>
                  )}
                </CardContent>
              </Card>
            </section>

            {/* 4. Recommendations */}
            <section className="space-y-3">
              <h2 className="text-xl font-bold flex items-center gap-2">
                <span className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 text-sm font-bold">4</span>
                Recommendations for 30 Days
              </h2>
              <Card className="bg-blue-50 border-blue-200">
                <CardContent className="pt-4">
                  <ul className="space-y-2 text-sm">
                    <li>• Practice using your AI assistant daily with real work tasks</li>
                    <li>• Record and transcribe at least 2 meetings per week</li>
                    <li>• Update your published webpage with new content monthly</li>
                    <li>• Add more content to your chatbot to improve accuracy</li>
                    <li>• Explore advanced features of the AI tools you've learned</li>
                    <li>• Share your knowledge with team members</li>
                  </ul>
                </CardContent>
              </Card>
            </section>

            {/* 5. Testimonial */}
            <section className="space-y-3">
              <h2 className="text-xl font-bold flex items-center gap-2">
                <span className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 text-sm font-bold">5</span>
                Testimonial
              </h2>
              <Card className="bg-gray-50">
                <CardContent className="pt-4">
                  {appState.feedback.find(f => f.type === 'testimonial') ? (
                    <div className="space-y-2">
                      <p className="text-sm italic">
                        {appState.feedback.find(f => f.type === 'testimonial').answers?.wentWell || 
                         'Audio testimonial recorded (see audio file)'}
                      </p>
                      {appState.feedback.find(f => f.type === 'testimonial').audio && (
                        <p className="text-xs text-muted-foreground">
                          Audio duration: {appState.feedback.find(f => f.type === 'testimonial').audio.duration}s
                        </p>
                      )}
                    </div>
                  ) : (
                    <p className="text-sm text-muted-foreground">No testimonial provided</p>
                  )}
                </CardContent>
              </Card>
            </section>
          </CardContent>
        </Card>

        {/* Download Options */}
        <Card>
          <CardHeader>
            <CardTitle>Download Report</CardTitle>
            <CardDescription>Choose your preferred format</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="grid md:grid-cols-3 gap-3">
              <Button onClick={() => handleDownload('pdf')} variant="outline" className="h-auto py-4">
                <div className="text-center">
                  <FileText className="w-8 h-8 mx-auto mb-2 text-red-600" />
                  <div className="font-semibold">PDF</div>
                  <div className="text-xs text-muted-foreground">Portable Document</div>
                </div>
              </Button>
              <Button onClick={() => handleDownload('docx')} variant="outline" className="h-auto py-4">
                <div className="text-center">
                  <FileText className="w-8 h-8 mx-auto mb-2 text-blue-600" />
                  <div className="font-semibold">DOCX</div>
                  <div className="text-xs text-muted-foreground">Word Document</div>
                </div>
              </Button>
              <Button onClick={() => handleDownload('html')} variant="outline" className="h-auto py-4">
                <div className="text-center">
                  <FileText className="w-8 h-8 mx-auto mb-2 text-green-600" />
                  <div className="font-semibold">HTML</div>
                  <div className="text-xs text-muted-foreground">Web Page</div>
                </div>
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Completion Message */}
        {completedModules.length === 4 && (
          <Card className="bg-gradient-to-r from-green-500 to-emerald-600 text-white border-0">
            <CardContent className="pt-6 text-center">
              <CheckCircle className="w-16 h-16 mx-auto mb-4" />
              <h3 className="text-2xl font-bold mb-2">Congratulations!</h3>
              <p className="text-green-100">
                You've completed the AI Upgrade program. Your final report is ready for download.
              </p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}

