import React from 'react';
import { Bot, ArrowRight, Wrench, Cog, Lightbulb, MessageCircle } from 'lucide-react';
import { Button } from './ui/button';
import { Card } from './ui/card';

interface WelkomPageProps {
  onStartChat: () => void;
  profileName?: string;
}

export function WelkomPage({ onStartChat, profileName }: WelkomPageProps) {
  const features = [
    {
      icon: <Wrench className="w-6 h-6" />,
      title: "Technische Ondersteuning",
      description: "Krijg directe hulp bij reparaties en onderhoud"
    },
    {
      icon: <Cog className="w-6 h-6" />,
      title: "Apparaat Diagnose",
      description: "Identificeer problemen met gedetailleerde analyses"
    },
    {
      icon: <Lightbulb className="w-6 h-6" />,
      title: "Slimme Oplossingen",
      description: "AI-gedreven aanbevelingen voor elke situatie"
    },
    {
      icon: <MessageCircle className="w-6 h-6" />,
      title: "24/7 Beschikbaar",
      description: "Altijd bereikbaar wanneer je hulp nodig hebt"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800">
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto text-center">
          {/* Hero Section */}
          <div className="mb-12">
            <div className="flex items-center justify-center mb-6">
              <div className="flex items-center justify-center w-20 h-20 bg-primary rounded-2xl shadow-lg">
                <Bot className="w-12 h-12 text-primary-foreground" />
              </div>
            </div>
            
            <h1 className="text-4xl font-bold text-foreground mb-4">
              Welkom bij Manuel AI
            </h1>
            
            <p className="text-xl text-muted-foreground mb-2">
              {profileName ? `Hallo ${profileName}!` : 'Hallo daar!'} 
            </p>
            
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
              Jouw persoonlijke technische assistent is klaar om je te helpen. 
              Ik ben hier om al je vragen over reparaties, onderhoud en technische problemen te beantwoorden.
            </p>
            
            <Button 
              onClick={onStartChat}
              size="lg"
              className="text-lg px-8 py-3"
            >
              Start een gesprek
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
          </div>

          {/* Features Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {features.map((feature, index) => (
              <Card key={index} className="p-6 text-center hover:shadow-lg transition-shadow">
                <div className="flex items-center justify-center w-12 h-12 bg-primary/10 rounded-lg mx-auto mb-4">
                  <div className="text-primary">
                    {feature.icon}
                  </div>
                </div>
                <h3 className="font-semibold mb-2">{feature.title}</h3>
                <p className="text-sm text-muted-foreground">{feature.description}</p>
              </Card>
            ))}
          </div>

          {/* Quick Start Examples */}
          <div className="bg-card rounded-2xl p-8 shadow-sm">
            <h2 className="text-2xl font-semibold mb-6">Voorbeeldvragen om mee te beginnen</h2>
            <div className="grid md:grid-cols-2 gap-4 text-left">
              <div className="space-y-3">
                <div className="flex items-start gap-3 p-3 bg-muted/50 rounded-lg">
                  <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                  <p className="text-sm">"Mijn wasmachine maakt vreemde geluiden tijdens het centrifugeren"</p>
                </div>
                <div className="flex items-start gap-3 p-3 bg-muted/50 rounded-lg">
                  <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                  <p className="text-sm">"Hoe kan ik de filters van mijn airconditioner schoonmaken?"</p>
                </div>
              </div>
              <div className="space-y-3">
                <div className="flex items-start gap-3 p-3 bg-muted/50 rounded-lg">
                  <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                  <p className="text-sm">"Mijn auto start niet op koude ochtenden"</p>
                </div>
                <div className="flex items-start gap-3 p-3 bg-muted/50 rounded-lg">
                  <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                  <p className="text-sm">"Welke gereedschappen heb ik nodig voor loodgieterswerk?"</p>
                </div>
              </div>
            </div>
          </div>

          {/* Trust Indicators */}
          <div className="mt-12 flex items-center justify-center gap-8 text-center">
            <div>
              <p className="text-2xl font-bold text-primary">99%</p>
              <p className="text-sm text-muted-foreground">Nauwkeurigheid</p>
            </div>
            <div className="w-px h-12 bg-border"></div>
            <div>
              <p className="text-2xl font-bold text-primary">24/7</p>
              <p className="text-sm text-muted-foreground">Beschikbaar</p>
            </div>
            <div className="w-px h-12 bg-border"></div>
            <div>
              <p className="text-2xl font-bold text-primary">1000+</p>
              <p className="text-sm text-muted-foreground">Opgeloste problemen</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}