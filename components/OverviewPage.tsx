import { ImageWithFallback } from './figma/ImageWithFallback';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { 
  Shield, 
  Globe, 
  Code, 
  ArrowRightLeft, 
  Receipt, 
  Building2,
  ChevronRight,
  HelpCircle,
  Mail,
  BookOpen,
  MessageSquare,
  Phone
} from 'lucide-react';

interface OverviewPageProps {
  setActiveSection?: (section: string) => void;
}

export function OverviewPage({ setActiveSection }: OverviewPageProps) {
  const handleNavigation = (section: string) => {
    if (setActiveSection) {
      setActiveSection(section);
    }
  };

  const whyChooseUsCards = [
    {
      icon: <Shield className="h-8 w-8 text-primary" />,
      title: "Secure Transactions",
      description: "Bank-grade security for all API interactions with end-to-end encryption and compliance standards."
    },
    {
      icon: <Globe className="h-8 w-8 text-primary" />,
      title: "Wide Range of Services",
      description: "From money transfers to government payments, airtime purchases, and international remittances."
    },
    {
      icon: <Code className="h-8 w-8 text-primary" />,
      title: "Developer-Friendly",
      description: "Clear documentation, sample code, and comprehensive SDKs for quick and easy integration."
    }
  ];

  const featuredApis = [
    {
      icon: <ArrowRightLeft className="h-6 w-6 text-primary" />,
      title: "Money Transfer APIs",
      description: "Seamlessly transfer funds to NMB accounts, mobile money wallets, or other banks with real-time processing.",
      link: "transfer-nmb-docs",
      badge: "Transfer"
    },
    {
      icon: <Receipt className="h-6 w-6 text-secondary" />,
      title: "Payments APIs", 
      description: "Process bulk payments, QR payments, government bills, airtime top-ups, and Luku electricity tokens.",
      link: "bulk-payments-docs",
      badge: "Payments"
    },
    {
      icon: <Building2 className="h-6 w-6 text-blue-600" />,
      title: "Remittance APIs",
      description: "Facilitate secure cross-border transfers with comprehensive correspondent bank network coverage.",
      link: "international-docs",
      badge: "Remittance"
    }
  ];

  const supportOptions = [
    {
      icon: <HelpCircle className="h-6 w-6 text-primary" />,
      title: "Help Center",
      description: "Browse our comprehensive documentation, guides, and frequently asked questions.",
      action: "Browse Help Center"
    },
    {
      icon: <BookOpen className="h-6 w-6 text-primary" />,
      title: "API Documentation",
      description: "Access detailed technical documentation for all our APIs with code examples.",
      action: "View Documentation"
    },
    {
      icon: <MessageSquare className="h-6 w-6 text-primary" />,
      title: "Community Forum",
      description: "Connect with other developers, share experiences, and get community support.",
      action: "Join Community"
    },
    {
      icon: <Mail className="h-6 w-6 text-primary" />,
      title: "Direct Support",
      description: "Get direct assistance from our technical support team for complex issues.",
      action: "Contact Support"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Jumbotron Section with Background Image and Blue Gradient */}
      <section className="relative h-[400px] flex items-center justify-center overflow-hidden">
        {/* Background Image */}
        
        {/* Blue Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary/80 via-primary/70 to-blue-600/80"></div>
        
        {/* Content */}
        <div className="relative z-10 text-center text-white max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold mb-4">
            Unlock the Future of Finance. Build with NMB Bank APIs
          </h1>
          <p className="text-lg mb-8 max-w-2xl mx-auto">
            Empower your financial products with our robust suite of secure, scalable, and developer-friendly APIs—built for seamless money transfers, real-time payments, cross-border remittances, and more. Whether you're a fintech startup or a financial institution, our platform enables you to launch and scale faster with enterprise-grade reliability, bank-level security, and effortless integration..
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg" 
              className="bg-white text-primary hover:bg-white/90 px-8 py-3 text-base"
              onClick={() => handleNavigation('apis')}
            >
              Explore APIs
              <ChevronRight className="ml-2 h-4 w-4" />
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="border-white text-[rgba(255,255,255,1)] hover:bg-white/10 px-8 py-3 text-base text-[16px] bg-[rgba(220,139,73,1)]"
              onClick={() => handleNavigation('quickstart')}
            >
              Get Started
            </Button>
          </div>
        </div>
      </section>

      {/* Why Choose NMB Bank APIs Section */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-primary mb-4">
              Why Choose NMB Bank APIs?
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Build with confidence using Tanzania's leading digital banking infrastructure
            </p>
          </div>
          
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 mb-12">
            {whyChooseUsCards.map((card, index) => (
              <Card key={index} className="text-center border-0 shadow-sm hover:shadow-md transition-shadow duration-300">
                <CardHeader className="pb-4">
                  <div className="mx-auto mb-4 p-3 bg-primary/10 rounded-lg w-fit">
                    {card.icon}
                  </div>
                  <CardTitle className="text-xl">{card.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base">
                    {card.description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
          
          <div className="text-center">
            <Button 
              size="default" 
              className="bg-[rgba(255,156,50,1)] hover:bg-secondary text-primary-foreground transition-colors duration-300"
              onClick={() => handleNavigation('apis')}
            >
              View Documentation
            </Button>
          </div>
        </div>
      </section>

      {/* Featured APIs Section */}
      <section className="py-20 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-primary mb-4">
              Explore Our APIs
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Comprehensive financial services APIs designed for modern applications
            </p>
          </div>
          
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {featuredApis.map((api, index) => (
              <Card key={index} className="border-0 shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1">
                <CardHeader>
                  <div className="flex items-center justify-between mb-4">
                    <div className="p-2 bg-background rounded-lg">
                      {api.icon}
                    </div>
                    <Badge variant="outline" className="text-xs">
                      {api.badge}
                    </Badge>
                  </div>
                  <CardTitle className="text-xl">{api.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base mb-6">
                    {api.description}
                  </CardDescription>
                  <Button 
                    variant="link" 
                    className="text-primary hover:text-secondary p-0 h-auto transition-colors duration-300"
                    onClick={() => handleNavigation(api.link)}
                  >
                    Learn More
                    <ChevronRight className="ml-1 h-4 w-4" />
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Support Section */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-primary mb-4">
              Get Support
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              We're here to help you succeed with comprehensive support options
            </p>
          </div>
          
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {supportOptions.map((option, index) => (
              <Card key={index} className="text-center border-0 shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1">
                <CardHeader className="pb-4">
                  <div className="mx-auto mb-4 p-3 bg-primary/10 rounded-lg w-fit">
                    {option.icon}
                  </div>
                  <CardTitle className="text-lg">{option.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-sm mb-4">
                    {option.description}
                  </CardDescription>
                  <Button 
                    variant="outline" 
                    size="sm"
                    className="text-primary border-primary hover:bg-primary hover:text-primary-foreground transition-colors duration-300"
                  >
                    {option.action}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Get Started Section */}
      <section className="py-20 bg-muted/30">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="mb-12">
            <h2 className="text-3xl font-bold text-primary mb-4">
              Ready to Build?
            </h2>
            <p className="text-xl text-muted-foreground mb-8">
              Join our developer community and start integrating with NMB Bank APIs today.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg" 
                className="bg-primary hover:bg-secondary text-primary-foreground px-8 py-3 text-base transition-colors duration-300"
                onClick={() => handleNavigation('quickstart')}
              >
                Sign Up for API Access
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                className="border-primary text-primary hover:bg-primary hover:text-primary-foreground px-8 py-3 text-base transition-colors duration-300"
                onClick={() => handleNavigation('apis')}
              >
                Browse API Catalogue
              </Button>
            </div>
          </div>
          
          {/* Quick Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 pt-12 border-t border-border">
            <div className="text-center">
              <div className="text-2xl font-bold text-primary mb-2">15+</div>
              <div className="text-sm text-muted-foreground">APIs Available</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-primary mb-2">99.9%</div>
              <div className="text-sm text-muted-foreground">Uptime SLA</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-primary mb-2">24/7</div>
              <div className="text-sm text-muted-foreground">Support</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-primary mb-2">100+</div>
              <div className="text-sm text-muted-foreground">Developers</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}