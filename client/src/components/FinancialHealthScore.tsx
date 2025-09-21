import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { CircularProgressbar, buildStyles } from 'react-circular-progressbar';
import { TrendingUp, Award, Target, Shield, Info } from 'lucide-react';

interface HealthMetric {
  id: string;
  name: string;
  value: number;
  maxValue: number;
  weight: number;
  status: 'excellent' | 'good' | 'fair' | 'poor';
}

interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  unlocked: boolean;
  progress?: number;
}

interface FinancialHealthScoreProps {
  score?: number;
  onScoreClick?: () => void;
}

export default function FinancialHealthScore({ 
  score = 78, 
  onScoreClick 
}: FinancialHealthScoreProps) {
  const [showBreakdown, setShowBreakdown] = useState(false);
  const [selectedMetric, setSelectedMetric] = useState<string | null>(null);

  // TODO: remove mock functionality
  const healthMetrics: HealthMetric[] = [
    {
      id: 'savings',
      name: 'Savings Rate',
      value: 25,
      maxValue: 30,
      weight: 30,
      status: 'good'
    },
    {
      id: 'debt',
      name: 'Debt-to-Income',
      value: 15,
      maxValue: 30,
      weight: 25,
      status: 'excellent'
    },
    {
      id: 'emergency',
      name: 'Emergency Fund',
      value: 4,
      maxValue: 6,
      weight: 20,
      status: 'good'
    },
    {
      id: 'budget',
      name: 'Budget Adherence',
      value: 85,
      maxValue: 100,
      weight: 15,
      status: 'good'
    },
    {
      id: 'diversification',
      name: 'Investment Mix',
      value: 60,
      maxValue: 100,
      weight: 10,
      status: 'fair'
    }
  ];

  const achievements: Achievement[] = [
    {
      id: 'saver',
      title: 'Smart Saver',
      description: 'Saved 20% of income for 3 months',
      icon: <Award className="h-4 w-4" />,
      unlocked: true
    },
    {
      id: 'budgeter',
      title: 'Budget Master',
      description: 'Stayed within budget for 6 months',
      icon: <Target className="h-4 w-4" />,
      unlocked: true
    },
    {
      id: 'emergency',
      title: 'Emergency Ready',
      description: 'Built 6-month emergency fund',
      icon: <Shield className="h-4 w-4" />,
      unlocked: false,
      progress: 67
    },
    {
      id: 'investor',
      title: 'Investment Pro',
      description: 'Diversified portfolio across 5+ assets',
      icon: <TrendingUp className="h-4 w-4" />,
      unlocked: false,
      progress: 40
    }
  ];

  const getScoreColor = (score: number) => {
    if (score >= 80) return '#10b981'; // green
    if (score >= 60) return '#f59e0b'; // yellow
    return '#ef4444'; // red
  };

  const getScoreLabel = (score: number) => {
    if (score >= 80) return 'Excellent';
    if (score >= 60) return 'Good';
    if (score >= 40) return 'Fair';
    return 'Needs Work';
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'excellent': return 'text-chart-2';
      case 'good': return 'text-primary';
      case 'fair': return 'text-chart-3';
      case 'poor': return 'text-destructive';
      default: return 'text-muted-foreground';
    }
  };

  const handleScoreClick = () => {
    setShowBreakdown(!showBreakdown);
    onScoreClick?.();
    console.log('Financial health score clicked');
  };

  const handleMetricClick = (metricId: string) => {
    setSelectedMetric(selectedMetric === metricId ? null : metricId);
    console.log('Health metric clicked:', metricId);
  };

  return (
    <div className="space-y-4" data-testid="financial-health-score">
      <Card className="hover-elevate cursor-pointer" onClick={handleScoreClick}>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="h-5 w-5" />
            Financial Health Score
            <Button size="sm" variant="ghost" className="ml-auto">
              <Info className="h-4 w-4" />
            </Button>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-6">
            <div className="w-24 h-24" data-testid="health-score-circle">
              <CircularProgressbar
                value={score}
                text={`${score}`}
                styles={buildStyles({
                  textSize: '28px',
                  pathColor: getScoreColor(score),
                  textColor: getScoreColor(score),
                  trailColor: 'hsl(var(--muted))',
                  backgroundColor: 'hsl(var(--background))',
                })}
              />
            </div>
            
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-2">
                <Badge 
                  variant={score >= 80 ? 'default' : score >= 60 ? 'secondary' : 'destructive'}
                  className="text-sm"
                >
                  {getScoreLabel(score)}
                </Badge>
                <span className="text-sm text-muted-foreground">out of 100</span>
              </div>
              <p className="text-sm text-muted-foreground mb-3">
                Your financial health has improved by 5 points this month
              </p>
              
              {/* Achievement Badges */}
              <div className="flex gap-1 flex-wrap">
                {achievements.filter(a => a.unlocked).map((achievement) => (
                  <Badge 
                    key={achievement.id} 
                    variant="outline" 
                    className="text-xs flex items-center gap-1"
                    data-testid={`achievement-${achievement.id}`}
                  >
                    {achievement.icon}
                    {achievement.title}
                  </Badge>
                ))}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Detailed Breakdown */}
      {showBreakdown && (
        <Card className="hover-elevate">
          <CardHeader>
            <CardTitle className="text-base">Health Score Breakdown</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {healthMetrics.map((metric) => (
              <div 
                key={metric.id}
                className={`border rounded-lg p-3 cursor-pointer transition-all hover-elevate ${
                  selectedMetric === metric.id ? 'border-primary bg-primary/5' : ''
                }`}
                onClick={() => handleMetricClick(metric.id)}
                data-testid={`metric-${metric.id}`}
              >
                <div className="flex justify-between items-center mb-2">
                  <span className="font-medium">{metric.name}</span>
                  <div className="flex items-center gap-2">
                    <span className={`text-sm font-medium ${getStatusColor(metric.status)}`}>
                      {metric.status}
                    </span>
                    <Badge variant="outline" className="text-xs">
                      {metric.weight}% weight
                    </Badge>
                  </div>
                </div>
                
                <div className="space-y-1">
                  <div className="flex justify-between text-sm">
                    <span>Current: {metric.value}{metric.id === 'savings' || metric.id === 'budget' ? '%' : metric.id === 'emergency' ? ' months' : ''}</span>
                    <span>Target: {metric.maxValue}{metric.id === 'savings' || metric.id === 'budget' ? '%' : metric.id === 'emergency' ? ' months' : ''}</span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-2">
                    <div 
                      className={`h-2 rounded-full transition-all ${
                        metric.status === 'excellent' ? 'bg-chart-2' :
                        metric.status === 'good' ? 'bg-primary' :
                        metric.status === 'fair' ? 'bg-chart-3' : 'bg-destructive'
                      }`}
                      style={{ width: `${(metric.value / metric.maxValue) * 100}%` }}
                    />
                  </div>
                </div>

                {selectedMetric === metric.id && (
                  <div className="mt-3 pt-3 border-t text-sm text-muted-foreground">
                    <p>
                      {metric.id === 'savings' && 'Aim to save 20-30% of your income for optimal financial health.'}
                      {metric.id === 'debt' && 'Keep total debt payments below 30% of your income.'}
                      {metric.id === 'emergency' && 'Build an emergency fund covering 3-6 months of expenses.'}
                      {metric.id === 'budget' && 'Track and stay within your monthly budget consistently.'}
                      {metric.id === 'diversification' && 'Diversify investments across different asset classes.'}
                    </p>
                  </div>
                )}
              </div>
            ))}
          </CardContent>
        </Card>
      )}

      {/* Achievements Progress */}
      <Card className="hover-elevate">
        <CardHeader>
          <CardTitle className="text-base">Achievement Progress</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {achievements.filter(a => !a.unlocked).map((achievement) => (
            <div 
              key={achievement.id} 
              className="space-y-2"
              data-testid={`achievement-progress-${achievement.id}`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  {achievement.icon}
                  <span className="font-medium text-sm">{achievement.title}</span>
                </div>
                <span className="text-sm text-muted-foreground">
                  {achievement.progress}%
                </span>
              </div>
              <div className="w-full bg-muted rounded-full h-1.5">
                <div 
                  className="h-1.5 rounded-full bg-primary transition-all"
                  style={{ width: `${achievement.progress}%` }}
                />
              </div>
              <p className="text-xs text-muted-foreground">{achievement.description}</p>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}