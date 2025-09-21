import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import { Target, Flame, CheckCircle, TrendingUp, Calendar, Award } from 'lucide-react';

interface Challenge {
  id: string;
  title: string;
  description: string;
  target: number;
  current: number;
  type: 'savings' | 'spending' | 'habit';
  endDate: string;
  reward?: string;
}

interface Habit {
  id: string;
  title: string;
  description: string;
  completed: boolean;
  streak: number;
  category: string;
}

interface EngagementWidgetsProps {
  onHabitToggle?: (habitId: string, completed: boolean) => void;
  onChallengeJoin?: (challengeId: string) => void;
}

export default function EngagementWidgets({ 
  onHabitToggle, 
  onChallengeJoin 
}: EngagementWidgetsProps) {
  const [spendingCounter, setSpendingCounter] = useState(0);
  const [currentStreak, setCurrentStreak] = useState(12);
  const [habits, setHabits] = useState<Habit[]>([]);

  // TODO: remove mock functionality
  const challenges: Challenge[] = [
    {
      id: '1',
      title: 'No Spend Week',
      description: 'Avoid non-essential purchases for 7 days',
      target: 7,
      current: 3,
      type: 'spending',
      endDate: '2024-01-20',
      reward: '$25 cashback'
    },
    {
      id: '2',
      title: 'Save $500 This Month',
      description: 'Reach your monthly savings goal',
      target: 500,
      current: 320,
      type: 'savings',
      endDate: '2024-01-31',
      reward: 'Achievement Badge'
    },
    {
      id: '3',
      title: 'Track Every Expense',
      description: 'Log all transactions for 14 days',
      target: 14,
      current: 8,
      type: 'habit',
      endDate: '2024-01-25',
      reward: 'Premium Features'
    }
  ];

  const initialHabits: Habit[] = [
    {
      id: '1',
      title: 'Check Account Balance',
      description: 'Review your account balances daily',
      completed: false,
      streak: 5,
      category: 'Monitoring'
    },
    {
      id: '2',
      title: 'Log All Expenses',
      description: 'Record every transaction made today',
      completed: true,
      streak: 12,
      category: 'Tracking'
    },
    {
      id: '3',
      title: 'Review Budget Progress',
      description: 'Check your budget status for the week',
      completed: false,
      streak: 3,
      category: 'Planning'
    },
    {
      id: '4',
      title: 'Save Spare Change',
      description: 'Round up purchases and save the difference',
      completed: true,
      streak: 8,
      category: 'Saving'
    }
  ];

  useEffect(() => {
    setHabits(initialHabits);
    
    // Animate spending counter on load
    const timer = setInterval(() => {
      setSpendingCounter(prev => {
        if (prev < 1247) return prev + 50;
        clearInterval(timer);
        return 1247;
      });
    }, 100);

    return () => clearInterval(timer);
  }, []);

  const handleHabitToggle = (habitId: string) => {
    setHabits(prev => prev.map(habit => {
      if (habit.id === habitId) {
        const newCompleted = !habit.completed;
        const newStreak = newCompleted ? habit.streak + 1 : Math.max(0, habit.streak - 1);
        
        onHabitToggle?.(habitId, newCompleted);
        console.log(`Habit ${habitId} toggled:`, newCompleted);
        
        return { ...habit, completed: newCompleted, streak: newStreak };
      }
      return habit;
    }));
  };

  const handleChallengeJoin = (challengeId: string) => {
    onChallengeJoin?.(challengeId);
    console.log('Joined challenge:', challengeId);
  };

  const getProgressPercentage = (current: number, target: number) => {
    return Math.min((current / target) * 100, 100);
  };

  const getChallengeColor = (type: string) => {
    switch (type) {
      case 'savings': return 'bg-chart-2';
      case 'spending': return 'bg-chart-3';
      case 'habit': return 'bg-primary';
      default: return 'bg-muted';
    }
  };

  return (
    <div className="space-y-6" data-testid="engagement-widgets">
      {/* Spending Counter */}
      <Card className="hover-elevate">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="h-5 w-5" />
            Today's Spending
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center">
            <div className="text-3xl font-bold text-primary mb-2" data-testid="spending-counter">
              ${spendingCounter.toLocaleString()}
            </div>
            <p className="text-sm text-muted-foreground">
              23% below daily average
            </p>
            <div className="flex justify-center gap-2 mt-4">
              <Badge variant="secondary" className="text-xs">
                Goal: $150
              </Badge>
              <Badge variant={spendingCounter <= 150 ? 'default' : 'destructive'} className="text-xs">
                {spendingCounter <= 150 ? 'On Track' : 'Over Budget'}
              </Badge>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Streak Counter */}
      <Card className="hover-elevate">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Flame className="h-5 w-5 text-chart-3" />
            Budget Streak
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center">
            <div className="text-3xl font-bold text-chart-3 mb-2" data-testid="streak-counter">
              {currentStreak} days
            </div>
            <p className="text-sm text-muted-foreground mb-4">
              Staying within your daily budget
            </p>
            <div className="flex items-center justify-center gap-1">
              {[...Array(7)].map((_, i) => (
                <div
                  key={i}
                  className={`w-3 h-3 rounded-full ${
                    i < (currentStreak % 7) ? 'bg-chart-3' : 'bg-muted'
                  }`}
                />
              ))}
            </div>
            <p className="text-xs text-muted-foreground mt-2">
              This week's progress
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Challenge Progress Bars */}
      <Card className="hover-elevate">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Target className="h-5 w-5" />
            Active Challenges
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {challenges.map((challenge) => (
            <div 
              key={challenge.id} 
              className="space-y-2"
              data-testid={`challenge-${challenge.id}`}
            >
              <div className="flex justify-between items-center">
                <div>
                  <p className="font-medium text-sm">{challenge.title}</p>
                  <p className="text-xs text-muted-foreground">{challenge.description}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-medium">
                    {challenge.current}/{challenge.target}
                    {challenge.type === 'savings' ? '$' : challenge.type === 'habit' ? ' days' : ' days'}
                  </p>
                  {challenge.reward && (
                    <Badge variant="outline" className="text-xs">
                      {challenge.reward}
                    </Badge>
                  )}
                </div>
              </div>

              <div className="w-full bg-muted rounded-full h-2">
                <div 
                  className={`h-2 rounded-full transition-all ${getChallengeColor(challenge.type)}`}
                  style={{ width: `${getProgressPercentage(challenge.current, challenge.target)}%` }}
                />
              </div>

              <div className="flex justify-between items-center text-xs text-muted-foreground">
                <span>Ends {new Date(challenge.endDate).toLocaleDateString()}</span>
                <span>{Math.round(getProgressPercentage(challenge.current, challenge.target))}% complete</span>
              </div>

              {getProgressPercentage(challenge.current, challenge.target) < 100 && (
                <Button
                  size="sm"
                  variant="outline"
                  className="w-full mt-2"
                  onClick={() => handleChallengeJoin(challenge.id)}
                  data-testid={`button-join-${challenge.id}`}
                >
                  <Award className="h-4 w-4 mr-1" />
                  Boost Progress
                </Button>
              )}
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Habit Tracking Checkboxes */}
      <Card className="hover-elevate">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <CheckCircle className="h-5 w-5" />
            Daily Habits
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {habits.map((habit) => (
            <div 
              key={habit.id}
              className={`flex items-center space-x-3 p-3 rounded-lg border transition-all hover-elevate ${
                habit.completed ? 'bg-chart-2/10 border-chart-2' : ''
              }`}
              data-testid={`habit-${habit.id}`}
            >
              <Checkbox
                id={habit.id}
                checked={habit.completed}
                onCheckedChange={() => handleHabitToggle(habit.id)}
                data-testid={`checkbox-${habit.id}`}
              />
              
              <div className="flex-1">
                <label 
                  htmlFor={habit.id}
                  className={`font-medium text-sm cursor-pointer ${
                    habit.completed ? 'line-through text-muted-foreground' : ''
                  }`}
                >
                  {habit.title}
                </label>
                <p className="text-xs text-muted-foreground">{habit.description}</p>
              </div>

              <div className="text-right">
                <div className="flex items-center gap-1">
                  <Flame className="h-3 w-3 text-chart-3" />
                  <span className="text-sm font-medium">{habit.streak}</span>
                </div>
                <Badge variant="outline" className="text-xs mt-1">
                  {habit.category}
                </Badge>
              </div>
            </div>
          ))}

          <div className="text-center pt-2 border-t">
            <p className="text-sm text-muted-foreground">
              Complete all habits to earn bonus rewards!
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}