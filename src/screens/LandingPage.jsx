import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { 
  Sparkles, ArrowRight, CheckCircle, Users, Clock, Target, 
  Zap, Mail, Phone, Send, Play, Star, TrendingUp, Award
} from 'lucide-react'

export default function LandingPage() {
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      // Send email using FormSubmit.co (free email service)
      const response = await fetch('https://formsubmit.co/ajax/razvan@unlearning.ro', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          phone: formData.phone || 'Not provided',
          message: formData.message,
          _subject: 'New AI Upgrade Inquiry from ' + formData.name,
          _template: 'table'
        })
      })

      if (response.ok) {
        setSubmitted(true)
        setFormData({ name: '', email: '', phone: '', message: '' })
        setTimeout(() => setSubmitted(false), 5000)
      } else {
        alert('Failed to send message. Please email directly to razvan@unlearning.ro')
      }
    } catch (error) {
      console.error('Email error:', error)
      alert('Failed to send message. Please email directly to razvan@unlearning.ro')
    } finally {
      setIsSubmitting(false)
    }
  }

  const problems = [
    {
      icon: Clock,
      title: "Time Wasted on Repetitive Tasks",
      description: "You spend hours on tasks that could be automated with AI"
    },
    {
      icon: TrendingUp,
      title: "Falling Behind Competitors",
      description: "Others are using AI to work faster and smarter"
    },
    {
      icon: Zap,
      title: "Overwhelmed by AI Tools",
      description: "Too many tools, no clear path on where to start"
    }
  ]

  const outcomes = [
    {
      icon: Sparkles,
      title: "Personalized AI Assistant",
      description: "Custom instructions in ChatGPT, Claude & Gemini tailored to your workflow"
    },
    {
      icon: Award,
      title: "Automated Meeting Reports",
      description: "Transform recordings into structured reports with action items"
    },
    {
      icon: Target,
      title: "Live Webpage Published",
      description: "Build and deploy a professional webpage using AI assistance"
    },
    {
      icon: Users,
      title: "Custom Chatbot",
      description: "Create a chatbot trained on your specific content and knowledge"
    }
  ]

  const targetAudience = [
    "Entrepreneurs who want to scale without hiring",
    "Professionals looking to 10x their productivity",
    "Business owners ready to embrace AI transformation",
    "Consultants who want to deliver more value faster"
  ]

  return (
    <div className="min-h-screen bg-white">
      {/* Header/Navigation */}
      <header className="fixed top-0 left-0 right-0 z-50 glass border-b border-border">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-primary to-accent rounded-xl flex items-center justify-center shadow-soft">
              <Sparkles className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-gradient">AI Upgrade</h1>
              <p className="text-xs text-muted-foreground">The Unlearning School</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <a href="mailto:razvan@unlearning.ro" className="hidden md:flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-smooth">
              <Mail className="w-4 h-4" />
              razvan@unlearning.ro
            </a>
            <Button onClick={() => navigate('/login')} className="btn-3d bg-primary hover:bg-primary-dark">
              Enter Program
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-20 left-10 w-72 h-72 bg-primary/5 rounded-full blur-3xl animate-float"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent/5 rounded-full blur-3xl animate-float stagger-2"></div>
        </div>
        
        <div className="container mx-auto max-w-6xl relative z-10">
          <div className="text-center space-y-8 animate-fade-in-up">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full text-primary font-semibold text-sm">
              <Star className="w-4 h-4" />
              1-on-1 Personalized AI Transformation
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold leading-tight">
              Stop Wasting Time.<br />
              <span className="text-gradient">Start Using AI.</span>
            </h1>
            
            <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Transform your workflow with AI in 4 practical modules. 
              Live 1-on-1 sessions, hands-on practice, real deliverables.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button 
                onClick={() => document.getElementById('contact').scrollIntoView({ behavior: 'smooth' })}
                size="lg" 
                className="btn-3d bg-primary hover:bg-primary-dark text-lg px-8 py-6 h-auto"
              >
                Start Your Transformation
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
              <Button 
                variant="outline" 
                size="lg"
                onClick={() => document.getElementById('video').scrollIntoView({ behavior: 'smooth' })}
                className="text-lg px-8 py-6 h-auto border-2 hover:border-primary hover:bg-primary/5"
              >
                <Play className="w-5 h-5 mr-2" />
                Watch How It Works
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Problems Section */}
      <section className="py-20 px-4 bg-secondary/50">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16 animate-fade-in-up">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Sound Familiar?
            </h2>
            <p className="text-xl text-muted-foreground">
              These are the problems we solve
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {problems.map((problem, index) => (
              <Card 
                key={index} 
                className={`p-8 hover-lift border-2 border-border hover:border-primary/30 animate-fade-in-up stagger-${index + 1}`}
              >
                <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mb-6">
                  <problem.icon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-2xl font-bold mb-4">{problem.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{problem.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Video Section */}
      <section id="video" className="py-20 px-4">
        <div className="container mx-auto max-w-5xl">
          <div className="text-center mb-12 animate-fade-in-up">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              How <span className="text-gradient">AI Upgrade</span> Works
            </h2>
            <p className="text-xl text-muted-foreground">
              Watch this 2-minute overview
            </p>
          </div>
          
          <Card className="overflow-hidden shadow-xl-custom border-2 animate-scale-in">
            <div className="aspect-video bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center relative group cursor-pointer">
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-smooth"></div>
              <div className="relative z-10 text-center">
                <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center mb-4 mx-auto shadow-xl-custom group-hover:scale-110 transition-smooth">
                  <Play className="w-12 h-12 text-primary ml-1" />
                </div>
                <p className="text-white font-semibold text-lg">Click to Play</p>
              </div>
              {/* Placeholder for actual video */}
              <div className="absolute inset-0 flex items-center justify-center">
                <p className="text-white/50 text-sm">Video: Introduction to AI Upgrade Program</p>
              </div>
            </div>
          </Card>
        </div>
      </section>

      {/* Outcomes Section */}
      <section className="py-20 px-4 bg-secondary/50">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16 animate-fade-in-up">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              What You'll <span className="text-gradient">Achieve</span>
            </h2>
            <p className="text-xl text-muted-foreground">
              4 modules, 4 concrete deliverables
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8">
            {outcomes.map((outcome, index) => (
              <Card 
                key={index} 
                className={`p-8 hover-lift border-2 border-border hover:border-primary/30 animate-fade-in-up stagger-${index + 1}`}
              >
                <div className="flex items-start gap-6">
                  <div className="w-14 h-14 bg-gradient-to-br from-primary to-accent rounded-2xl flex items-center justify-center flex-shrink-0 shadow-soft">
                    <outcome.icon className="w-7 h-7 text-white" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold mb-3">{outcome.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">{outcome.description}</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Target Audience */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-4xl">
          <div className="text-center mb-16 animate-fade-in-up">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Is This <span className="text-gradient">For You?</span>
            </h2>
            <p className="text-xl text-muted-foreground">
              This program is perfect for:
            </p>
          </div>
          
          <div className="space-y-4">
            {targetAudience.map((audience, index) => (
              <Card 
                key={index} 
                className={`p-6 hover-lift border-2 border-border hover:border-primary/30 animate-slide-in-right stagger-${index + 1}`}
              >
                <div className="flex items-center gap-4">
                  <CheckCircle className="w-8 h-8 text-primary flex-shrink-0" />
                  <p className="text-lg font-medium">{audience}</p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <section id="contact" className="py-20 px-4 bg-gradient-to-br from-primary/5 to-accent/5">
        <div className="container mx-auto max-w-4xl">
          <div className="text-center mb-12 animate-fade-in-up">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Ready to <span className="text-gradient">Transform</span>?
            </h2>
            <p className="text-xl text-muted-foreground">
              Get in touch and start your AI journey today
            </p>
          </div>
          
          <Card className="p-8 md:p-12 shadow-xl-custom border-2 animate-scale-in">
            {submitted ? (
              <div className="text-center py-12">
                <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <CheckCircle className="w-10 h-10 text-green-600" />
                </div>
                <h3 className="text-2xl font-bold mb-2">Message Sent!</h3>
                <p className="text-muted-foreground">
                  We'll get back to you at razvan@unlearning.ro within 24 hours.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold mb-2">Name *</label>
                    <Input 
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                      placeholder="Your full name"
                      className="h-12 border-2"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold mb-2">Email *</label>
                    <Input 
                      required
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                      placeholder="your@email.com"
                      className="h-12 border-2"
                    />
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-semibold mb-2">Phone (optional)</label>
                  <Input 
                    value={formData.phone}
                    onChange={(e) => setFormData({...formData, phone: e.target.value})}
                    placeholder="+40 xxx xxx xxx"
                    className="h-12 border-2"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-semibold mb-2">Message *</label>
                  <Textarea 
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                    placeholder="Tell us about your goals and how AI could help..."
                    rows={6}
                    className="border-2 resize-none"
                  />
                </div>
                
                <Button 
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full h-14 text-lg font-semibold btn-3d bg-primary hover:bg-primary-dark"
                >
                  {isSubmitting ? (
                    <>Processing...</>
                  ) : (
                    <>
                      Send Message
                      <Send className="w-5 h-5 ml-2" />
                    </>
                  )}
                </Button>
                
                <p className="text-center text-sm text-muted-foreground">
                  We'll respond to <strong>razvan@unlearning.ro</strong> within 24 hours
                </p>
              </form>
            )}
          </Card>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 bg-foreground text-background">
        <div className="container mx-auto max-w-6xl">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center">
                  <Sparkles className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="font-bold text-lg">AI Upgrade</h3>
                  <p className="text-sm text-background/70">The Unlearning School</p>
                </div>
              </div>
              <p className="text-background/70 text-sm">
                Transform your workflow with AI in 4 practical modules.
              </p>
            </div>
            
            <div>
              <h4 className="font-bold mb-4">Contact</h4>
              <div className="space-y-2 text-sm text-background/70">
                <a href="mailto:razvan@unlearning.ro" className="flex items-center gap-2 hover:text-primary transition-smooth">
                  <Mail className="w-4 h-4" />
                  razvan@unlearning.ro
                </a>
              </div>
            </div>
            
            <div>
              <h4 className="font-bold mb-4">Program</h4>
              <ul className="space-y-2 text-sm text-background/70">
                <li>4 Practical Modules</li>
                <li>Live 1-on-1 Sessions</li>
                <li>Hands-on Practice</li>
                <li>Real Deliverables</li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-background/20 pt-8 text-center text-sm text-background/70">
            <p>© 2025 The Unlearning School. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

