import { ArrowRight, Code, Shield, Zap } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';

export function HeroSection() {
  const features = [
    {
      icon: <Code className="h-6 w-6" />,
      title: 'RESTful APIs',
      description: 'Clean, well-documented REST APIs with consistent patterns',
    },
    {
      icon: <Shield className="h-6 w-6" />,
      title: 'Secure & Compliant',
      description: 'Bank-grade security with OAuth 2.0 and regulatory compliance',
    },
    {
      icon: <Zap className="h-6 w-6" />,
      title: 'Real-time',
      description: 'Instant webhooks and real-time data for seamless integration',
    },
  ];

  return (
    <section className="bg-gradient-to-b from-muted/50 to-background py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6">
            Build the future of <span className="text-primary">banking</span>
          </h1>
          <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto">
            Access NMB Bank's comprehensive suite of banking APIs to create innovative financial 
            solutions. From payments to account management, we provide the tools you need.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <Button size="lg" className="px-8">
              Get Started
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
            <Button variant="outline" size="lg" className="px-8 border-secondary text-secondary hover:bg-secondary hover:text-secondary-foreground">
              View Documentation
            </Button>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <Card key={index} className="text-center">
              <CardContent className="pt-6">
                <div className="flex justify-center mb-4">
                  <div className={`p-3 rounded-lg ${
                    index === 1 ? 'bg-secondary/10' : 'bg-primary/10'
                  }`}>
                    <div className={index === 1 ? 'text-secondary' : 'text-primary'}>
                      {feature.icon}
                    </div>
                  </div>
                </div>
                <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}