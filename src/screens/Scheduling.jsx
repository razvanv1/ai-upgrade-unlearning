import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Calendar, Clock, Video, ArrowLeft, Check } from 'lucide-react'

export default function Scheduling({ appState, updateAppState }) {
  const navigate = useNavigate()
  const [selectedDate, setSelectedDate] = useState(null)
  const [selectedTime, setSelectedTime] = useState(null)
  const [confirmed, setConfirmed] = useState(false)

  const availableDates = [
    { date: '2025-10-20', label: 'Mon, Oct 20' },
    { date: '2025-10-21', label: 'Tue, Oct 21' },
    { date: '2025-10-22', label: 'Wed, Oct 22' },
    { date: '2025-10-23', label: 'Thu, Oct 23' },
    { date: '2025-10-24', label: 'Fri, Oct 24' }
  ]

  const availableTimes = [
    '09:00', '10:00', '11:00', '14:00', '15:00', '16:00'
  ]

  const handleConfirm = () => {
    if (selectedDate && selectedTime) {
      const appointment = {
        date: selectedDate,
        time: selectedTime,
        duration: 90,
        link: 'https://meet.example.com/ai-upgrade-session'
      }
      
      updateAppState({
        schedulingComplete: true,
        appointments: [...appState.appointments, appointment]
      })
      
      setConfirmed(true)
      
      setTimeout(() => {
        navigate('/home')
      }, 2000)
    }
  }

  if (confirmed) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
        <Card className="w-full max-w-md shadow-xl">
          <CardContent className="pt-12 pb-12 text-center space-y-4">
            <div className="mx-auto w-20 h-20 bg-green-100 rounded-full flex items-center justify-center">
              <Check className="w-10 h-10 text-green-600" />
            </div>
            <h2 className="text-2xl font-bold">Appointment Confirmed!</h2>
            <p className="text-muted-foreground">
              Your appointment is confirmed. You will receive a reminder 24h before.
            </p>
          </CardContent>
        </Card>
      </div>
    )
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
            <h1 className="text-3xl font-bold">Choose or Reschedule Session</h1>
            <p className="text-muted-foreground">Select a date and time for your live session</p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Date & Time Selection */}
          <div className="space-y-6">
            {/* Date Selection */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calendar className="w-5 h-5" />
                  Select Date
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                {availableDates.map((dateOption) => (
                  <Button
                    key={dateOption.date}
                    variant={selectedDate === dateOption.date ? 'default' : 'outline'}
                    className="w-full justify-start"
                    onClick={() => setSelectedDate(dateOption.date)}
                  >
                    {dateOption.label}
                  </Button>
                ))}
              </CardContent>
            </Card>

            {/* Time Selection */}
            {selectedDate && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Clock className="w-5 h-5" />
                    Select Time
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-3 gap-2">
                    {availableTimes.map((time) => (
                      <Button
                        key={time}
                        variant={selectedTime === time ? 'default' : 'outline'}
                        onClick={() => setSelectedTime(time)}
                      >
                        {time}
                      </Button>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}
          </div>

          {/* Preparation Info */}
          <div className="space-y-6">
            <Card className="bg-blue-50 border-blue-200">
              <CardHeader>
                <CardTitle>Prepare</CardTitle>
                <CardDescription>What to bring to the session</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <h4 className="font-semibold text-sm">Materials to bring:</h4>
                  <ul className="text-sm space-y-1 text-muted-foreground">
                    <li>• Your 3 real work examples</li>
                    <li>• Questions for the AI assistant</li>
                    <li>• Meeting recording (if available)</li>
                    <li>• Any relevant documents</li>
                  </ul>
                </div>
                
                <div className="space-y-2">
                  <h4 className="font-semibold text-sm">Session details:</h4>
                  <ul className="text-sm space-y-1 text-muted-foreground">
                    <li>• Duration: 90 minutes</li>
                    <li>• Format: Live video call</li>
                    <li>• Interactive and hands-on</li>
                  </ul>
                </div>

                {selectedDate && selectedTime && (
                  <div className="pt-4 border-t">
                    <h4 className="font-semibold text-sm mb-2">Access link:</h4>
                    <div className="flex items-center gap-2 p-3 bg-white rounded-lg border">
                      <Video className="w-5 h-5 text-blue-600" />
                      <span className="text-sm text-blue-600 font-medium">
                        meet.example.com/session
                      </span>
                    </div>
                    <p className="text-xs text-muted-foreground mt-2">
                      Link will be sent via email before the session
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Confirm Button */}
            {selectedDate && selectedTime && (
              <Button 
                onClick={handleConfirm}
                className="w-full h-12 text-base font-semibold"
                size="lg"
              >
                Confirm Appointment
              </Button>
            )}
          </div>
        </div>

        {/* Existing Appointments */}
        {appState.appointments.length > 0 && (
          <Card>
            <CardHeader>
              <CardTitle>Your Appointments</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {appState.appointments.map((apt, index) => (
                  <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                    <div>
                      <p className="font-semibold">
                        {new Date(apt.date).toLocaleDateString('en-US', { 
                          weekday: 'long', 
                          year: 'numeric', 
                          month: 'long', 
                          day: 'numeric' 
                        })}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {apt.time} • {apt.duration} minutes
                      </p>
                    </div>
                    <Button variant="outline" size="sm">
                      Reschedule
                    </Button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}

