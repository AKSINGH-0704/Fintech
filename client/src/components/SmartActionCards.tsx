import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ChevronLeft, ChevronRight, DollarSign, Bell, Target, TrendingUp, Calendar, AlertCircle } from 'lucide-react';

interface ActionCard {
  id: string;
  type: 'savings' | 'reminder' | 'alert' | 'opportunity';
  title: string;
  description: string;
  amount?: number;
  actionText: string;
  priority: 'high' | 'medium' | 'low';
  icon: React.ReactNode;
  dueDate?: string;
  category?: string;
}

interface SmartActionCardsProps {
  onCardAction?: (cardId: string, action: string) => void;
}

export default function SmartActionCards({ onCardAction }: SmartActionCardsProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [expandedCard, setExpandedCard] = useState<string | null>(null);

  // TODO: remove mock functionality
  const actionCards: ActionCard[] = [
    {
      id: '1',
      type: 'savings',
      title: 'Switch to Better Savings Account',
      description: 'Marcus by Goldman Sachs offers 4.5% APY - that\'s $180 more per year on your current balance.',
      amount: 180,
      actionText: 'Compare Rates',
      priority: 'high',
      icon: <DollarSign className="h-5 w-5" />,
      category: 'Banking'
    },
    {
      id: '2',
      type: 'reminder',
      title: 'Credit Card Payment Due',
      description: 'Your Capital One card payment of $324 is due in 3 days. Set up autopay to avoid late fees.',
      amount: 324,
      actionText: 'Pay Now',
      priority: 'high',
      icon: <Bell className="h-5 w-5" />,
      dueDate: '2024-01-15',
      category: 'Bills'
    },
    {
      id: '3',
      type: 'opportunity',
      title: 'Cashback Opportunity',
      description: 'Use your Chase Freedom card at grocery stores this quarter for 5% cashback instead of 1%.',
      amount: 48,
      actionText: 'Learn More',
      priority: 'medium',
      icon: <TrendingUp className="h-5 w-5" />,
      category: 'Rewards'
    },
    {
      id: '4',
      type: 'alert',
      title: 'Budget Alert: Dining Out',
      description: 'You\'ve spent 90% of your dining budget with 12 days left in the month.',
      amount: 45,
      actionText: 'View Budget',
      priority: 'high',
      icon: <AlertCircle className="h-5 w-5" />,
      category: 'Budget'
    },
    {
      id: '5',
      type: 'savings',
      title: 'Cancel Unused Subscription',
      description: 'Your Spotify Premium family plan hasn\'t been used by other members for 3 months.',
      amount: 96,
      actionText: 'Review Subscriptions',
      priority: 'low',
      icon: <Target className="h-5 w-5" />,
      category: 'Subscriptions'
    }
  ];

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'destructive';
      case 'medium': return 'secondary';
      case 'low': return 'outline';
      default: return 'outline';
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'savings': return 'text-chart-2';
      case 'reminder': return 'text-chart-3';
      case 'alert': return 'text-destructive';
      case 'opportunity': return 'text-primary';
      default: return 'text-muted-foreground';
    }
  };

  const nextCard = () => {
    setCurrentIndex((prev) => (prev + 1) % actionCards.length);
    console.log('Swiped to next card');
  };

  const prevCard = () => {
    setCurrentIndex((prev) => (prev - 1 + actionCards.length) % actionCards.length);
    console.log('Swiped to previous card');
  };

  const handleCardAction = (cardId: string, action: string) => {
    console.log(`Action taken: ${action} on card ${cardId}`);
    onCardAction?.(cardId, action);
  };

  const toggleExpanded = (cardId: string) => {
    setExpandedCard(expandedCard === cardId ? null : cardId);
  };

  const getVisibleCards = () => {
    const visible = [];
    for (let i = 0; i < Math.min(3, actionCards.length); i++) {
      const index = (currentIndex + i) % actionCards.length;
      visible.push(actionCards[index]);
    }
    return visible;
  };

  return (
    <div className="space-y-4" data-testid="smart-action-cards">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold">Smart Actions</h3>
        <div className="flex items-center gap-2">
          <Button
            size="sm"
            variant="outline"
            onClick={prevCard}
            disabled={actionCards.length <= 1}
            data-testid="button-prev-card"
          >
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <span className="text-sm text-muted-foreground">
            {currentIndex + 1} of {actionCards.length}
          </span>
          <Button
            size="sm"
            variant="outline"
            onClick={nextCard}
            disabled={actionCards.length <= 1}
            data-testid="button-next-card"
          >
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <div className="space-y-3">
        {getVisibleCards().map((card, index) => (
          <Card 
            key={card.id}
            className={`hover-elevate cursor-pointer transition-all ${
              index === 0 ? 'scale-100 opacity-100' : 
              index === 1 ? 'scale-95 opacity-75' : 'scale-90 opacity-50'
            } ${
              card.priority === 'high' ? 'border-destructive bg-destructive/5' :
              card.type === 'savings' ? 'border-chart-2 bg-chart-2/5' : ''
            }`}
            onClick={() => toggleExpanded(card.id)}
            data-testid={`action-card-${card.id}`}
          >
            <CardHeader className="pb-3">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-2">
                  <div className={`${getTypeIcon(card.type)}`}>
                    {card.icon}
                  </div>
                  <div className="flex-1">
                    <CardTitle className="text-base">{card.title}</CardTitle>
                    <div className="flex items-center gap-2 mt-1">
                      <Badge variant={getPriorityColor(card.priority)} className="text-xs">
                        {card.priority} priority
                      </Badge>
                      {card.category && (
                        <Badge variant="outline" className="text-xs">
                          {card.category}
                        </Badge>
                      )}
                    </div>
                  </div>
                </div>
                
                {card.amount && (
                  <div className="text-right">
                    <p className={`font-bold ${
                      card.type === 'savings' || card.type === 'opportunity' ? 'text-chart-2' : 
                      card.type === 'alert' ? 'text-destructive' : 'text-foreground'
                    }`}>
                      {card.type === 'savings' || card.type === 'opportunity' ? '+' : ''}${card.amount}
                    </p>
                    {card.type === 'savings' && <p className="text-xs text-muted-foreground">annual</p>}
                  </div>
                )}
              </div>
            </CardHeader>

            <CardContent className="pt-0">
              <p className="text-sm text-muted-foreground mb-4">{card.description}</p>
              
              {card.dueDate && (
                <div className="flex items-center gap-1 text-xs text-muted-foreground mb-3">
                  <Calendar className="h-3 w-3" />
                  Due: {new Date(card.dueDate).toLocaleDateString()}
                </div>
              )}

              {expandedCard === card.id && (
                <div className="space-y-3 pt-3 border-t">
                  <div className="text-sm space-y-2">
                    {card.type === 'savings' && (
                      <div>
                        <p className="font-medium">Potential Annual Savings: ${card.amount}</p>
                        <p className="text-muted-foreground">Based on current balance and market rates</p>
                      </div>
                    )}
                    {card.type === 'reminder' && (
                      <div>
                        <p className="font-medium">Payment Details</p>
                        <p className="text-muted-foreground">Minimum payment required to avoid fees</p>
                      </div>
                    )}
                    {card.type === 'opportunity' && (
                      <div>
                        <p className="font-medium">Estimated Monthly Benefit: ${card.amount}</p>
                        <p className="text-muted-foreground">Based on your average spending patterns</p>
                      </div>
                    )}
                    {card.type === 'alert' && (
                      <div>
                        <p className="font-medium">Remaining Budget: ${card.amount}</p>
                        <p className="text-muted-foreground">Consider meal planning to stay on track</p>
                      </div>
                    )}
                  </div>
                </div>
              )}

              <Button
                size="sm"
                variant={card.priority === 'high' ? 'default' : 'outline'}
                className="w-full mt-3"
                onClick={(e) => {
                  e.stopPropagation();
                  handleCardAction(card.id, card.actionText);
                }}
                data-testid={`button-action-${card.id}`}
              >
                {card.actionText}
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Card indicators */}
      <div className="flex justify-center gap-1">
        {actionCards.map((_, index) => (
          <button
            key={index}
            className={`w-2 h-2 rounded-full transition-all ${
              index === currentIndex ? 'bg-primary' : 'bg-muted'
            }`}
            onClick={() => setCurrentIndex(index)}
            data-testid={`indicator-${index}`}
          />
        ))}
      </div>
    </div>
  );
}