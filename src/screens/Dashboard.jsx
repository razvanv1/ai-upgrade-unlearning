import { useNavigate } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { Checkbox } from '@/components/ui/checkbox'
import { ArrowLeft, Download, Calendar, CheckCircle, Clock, ExternalLink } from 'lucide-react'

export default function Dashboard({ appState, updateAppState }) {
  const navigate = useNavigate()

  const completedModules = appState.modules.filter(m => m.status === 'completed').length
  const totalModules = appState.modules.length
  const progressPercentage = (completedModules / totalModules) * 100

  const handleTaskToggle = (taskId) => {
    const updatedTasks = appState.tasks.map(task =>
      task.id === taskId ? { ...task, completed: !task.completed } : task
    )
    updateAppState({ tasks: updatedTasks })
  }

  const openTasks = appState.tasks.filter(t => !t.completed).slice(0, 3)

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8 px-4">
      <div className="max-w-6xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" onClick={() => navigate('/home')}>
              <ArrowLeft className="w-5 h-5" />
            </Button>
            <div>
              <h1 className="text-3xl font-bold">Progress Dashboard</h1>
              <p className="text-muted-foreground">Track your AI transformation journey</p>
            </div>
          </div>
          <Button onClick={() => navigate('/export-report')}>
            <Download className="w-4 h-4 mr-2" />
            Download Report
          </Button>
        </div>

        {/* Overall Progress */}
        <Card className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white border-0">
          <CardHeader>
            <CardTitle className="text-2xl">Overall Progress</CardTitle>
            <CardDescription className="text-blue-100">
              {completedModules} of {totalModules} modules completed
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Progress value={progressPercentage} className="h-3 bg-blue-400" />
            <div className="flex justify-between text-sm">
              <span>{Math.round(progressPercentage)}% Complete</span>
              <span>{totalModules - completedModules} modules remaining</span>
            </div>
          </CardContent>
        </Card>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Module Progress */}
          <Card>
            <CardHeader>
              <CardTitle>Module Progress</CardTitle>
              <CardDescription>Your learning journey</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {appState.modules.map((module) => (
                <div key={module.id} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      {module.status === 'completed' ? (
                        <CheckCircle className="w-5 h-5 text-green-600" />
                      ) : module.status === 'in_progress' ? (
                        <Clock className="w-5 h-5 text-blue-600" />
                      ) : (
                        <div className="w-5 h-5 rounded-full border-2 border-gray-300" />
                      )}
                      <div>
                        <p className="font-semibold text-sm">Module {module.id}</p>
                        <p className="text-xs text-muted-foreground capitalize">
                          {module.status.replace('_', ' ')}
                        </p>
                      </div>
                    </div>
                    <Button 
                      variant="outline" 
                      size="sm"
                      onClick={() => navigate(`/module/${module.id}`)}
                    >
                      {module.status === 'completed' ? 'Review' : 'Continue'}
                    </Button>
                  </div>
                  {module.status === 'completed' && module.deliverable && (
                    <div className="ml-8 p-2 bg-green-50 rounded text-xs text-green-700">
                      ✓ Deliverable completed
                    </div>
                  )}
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Next Session */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="w-5 h-5" />
                Next Session
              </CardTitle>
            </CardHeader>
            <CardContent>
              {appState.appointments.length > 0 ? (
                <div className="space-y-4">
                  <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                    <p className="font-semibold text-lg mb-1">
                      {new Date(appState.appointments[0].date).toLocaleDateString('en-US', {
                        weekday: 'long',
                        month: 'long',
                        day: 'numeric'
                      })}
                    </p>
                    <p className="text-muted-foreground">
                      {appState.appointments[0].time} • {appState.appointments[0].duration} minutes
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="outline" className="flex-1" onClick={() => navigate('/scheduling')}>
                      Reschedule
                    </Button>
                    <Button className="flex-1" onClick={() => navigate('/live-session')}>
                      Join Session
                    </Button>
                  </div>
                </div>
              ) : (
                <div className="text-center py-8">
                  <Calendar className="w-12 h-12 mx-auto mb-3 text-gray-400" />
                  <p className="text-muted-foreground mb-4">No upcoming sessions</p>
                  <Button onClick={() => navigate('/scheduling')}>
                    Schedule Session
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Deliverables */}
        <Card>
          <CardHeader>
            <CardTitle>Your Deliverables</CardTitle>
            <CardDescription>All completed outputs from the program</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {appState.modules
                .filter(m => m.status === 'completed' && m.deliverable)
                .map((module) => (
                  <Card key={module.id} className="bg-green-50 border-green-200">
                    <CardContent className="pt-4">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <p className="font-semibold mb-1">Module {module.id} Deliverable</p>
                          <div className="text-sm text-muted-foreground space-y-1">
                            {module.id === 1 && (
                              <>
                                <p>• {module.deliverable.instructions}</p>
                                <p>• Test Score: {module.deliverable.testScore}</p>
                              </>
                            )}
                            {module.id === 2 && (
                              <>
                                <p>• Meeting Report: {module.deliverable.meetingTitle}</p>
                                <p>• {module.deliverable.actions?.length || 0} action items</p>
                              </>
                            )}
                            {module.id === 3 && (
                              <>
                                <p>• Page Structure: {module.deliverable.structure}</p>
                                <p>• Live URL: <a href={module.deliverable.liveUrl} className="text-blue-600 hover:underline" target="_blank" rel="noopener noreferrer">View Page</a></p>
                              </>
                            )}
                            {module.id === 4 && (
                              <>
                                <p>• Chatbot with {module.deliverable.contentSources} sources</p>
                                <p>• Validation: {module.deliverable.validationScore}</p>
                              </>
                            )}
                          </div>
                        </div>
                        <Button variant="outline" size="sm">
                          <ExternalLink className="w-4 h-4 mr-2" />
                          View
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              
              {appState.modules.filter(m => m.status === 'completed').length === 0 && (
                <div className="text-center py-8 text-muted-foreground">
                  <p>Complete modules to see your deliverables here</p>
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Open Tasks */}
        <Card>
          <CardHeader>
            <CardTitle>Open Tasks</CardTitle>
            <CardDescription>Max 3 tasks between sessions</CardDescription>
          </CardHeader>
          <CardContent>
            {openTasks.length > 0 ? (
              <div className="space-y-3">
                {openTasks.map((task) => (
                  <div key={task.id} className="flex items-start gap-3 p-3 border rounded-lg">
                    <Checkbox
                      checked={task.completed}
                      onCheckedChange={() => handleTaskToggle(task.id)}
                      className="mt-1"
                    />
                    <div className="flex-1">
                      <p className="font-medium">{task.title}</p>
                      {task.dueDate && (
                        <p className="text-sm text-muted-foreground">
                          Due: {new Date(task.dueDate).toLocaleDateString()}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8">
                <CheckCircle className="w-12 h-12 mx-auto mb-3 text-green-600" />
                <p className="text-muted-foreground">All tasks completed! 🎉</p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <div className="flex flex-wrap gap-3 justify-center">
          <Button variant="outline" onClick={() => navigate('/materials')}>
            View Materials
          </Button>
          <Button variant="outline" onClick={() => navigate('/feedback/general')}>
            Leave Feedback
          </Button>
          <Button variant="outline" onClick={() => navigate('/essential-tools')}>
            Essential AI Tools
          </Button>
          {completedModules === totalModules && (
            <Button onClick={() => navigate('/export-report')}>
              <Download className="w-4 h-4 mr-2" />
              Download Final Report
            </Button>
          )}
        </div>
      </div>
    </div>
  )
}

