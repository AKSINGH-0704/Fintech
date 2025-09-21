import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';
import { TrendingUp, Shield, Calendar, AlertTriangle, Target, DollarSign } from 'lucide-react';

interface MonthlyProjection {
  month: string;
  projected: number;
  actual: number;
  confidence: number;
}

interface CashFlowData {
  date: string;
  income: number;
  expenses: number;
  balance: number;
}

interface PredictiveInsightsProps {
  onInsightClick?: (insightType: string) => void;
}

export default function PredictiveInsights({ onInsightClick }: PredictiveInsightsProps) {
  const [selectedTimeframe, setSelectedTimeframe] = useState<'3m' | '6m' | '12m'>('6m');
  const [selectedInsight, setSelectedInsight] = useState<string | null>(null);

  // TODO: remove mock functionality
  const monthlyProjections: MonthlyProjection[] = [
    { month: 'Oct', projected: 4200, actual: 4150, confidence: 95 },
    { month: 'Nov', projected: 4300, actual: 4250, confidence: 92 },
    { month: 'Dec', projected: 4800, actual: 4650, confidence: 88 },
    { month: 'Jan', projected: 4400, actual: 0, confidence: 85 },
    { month: 'Feb', projected: 4200, actual: 0, confidence: 82 },
    { month: 'Mar', projected: 4350, actual: 0, confidence: 78 }
  ];

  const cashFlowData: CashFlowData[] = [
    { date: 'Week 1', income: 1675, expenses: 1050, balance: 5625 },
    { date: 'Week 2', income: 1675, expenses: 1200, balance: 6100 },
    { date: 'Week 3', income: 1675, expenses: 980, balance: 6795 },
    { date: 'Week 4', income: 1675, expenses: 1150, balance: 7320 },
    { date: 'Week 5', income: 1675, expenses: 1080, balance: 7915 },
    { date: 'Week 6', income: 1675, expenses: 1250, balance: 8340 }
  ];

  const emergencyFundTarget = 15000;
  const currentEmergencyFund = 8500;
  const monthlyContribution = 500;
  const monthsToGoal = Math.ceil((emergencyFundTarget - currentEmergencyFund) / monthlyContribution);

  const handleTimeframeChange = (timeframe: '3m' | '6m' | '12m') => {
    setSelectedTimeframe(timeframe);
    console.log('Timeframe changed to:', timeframe);
  };

  const handleInsightClick = (insightType: string) => {
    setSelectedInsight(selectedInsight === insightType ? null : insightType);
    onInsightClick?.(insightType);
    console.log('Insight clicked:', insightType);
  };

  const getConfidenceColor = (confidence: number) => {
    if (confidence >= 90) return 'text-chart-2';
    if (confidence >= 75) return 'text-chart-3';
    return 'text-destructive';
  };

  const getProjectionTrend = () => {
    const recent = monthlyProjections.slice(-3);
    const avgProjected = recent.reduce((sum, item) => sum + item.projected, 0) / recent.length;
    const currentMonthProjected = recent[recent.length - 1].projected;
    
    if (currentMonthProjected > avgProjected * 1.05) return 'increasing';
    if (currentMonthProjected < avgProjected * 0.95) return 'decreasing';
    return 'stable';
  };

  return (
    <div className="space-y-6" data-testid="predictive-insights">
      {/* Monthly Projection Meter */}
      <Card className="hover-elevate">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="h-5 w-5" />
            Monthly Expense Projections
            <div className="ml-auto flex gap-1">
              {(['3m', '6m', '12m'] as const).map((timeframe) => (
                <Button
                  key={timeframe}
                  size="sm"
                  variant={selectedTimeframe === timeframe ? 'default' : 'outline'}
                  onClick={() => handleTimeframeChange(timeframe)}
                  data-testid={`button-timeframe-${timeframe}`}
                >
                  {timeframe}
                </Button>
              ))}
            </div>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-64 mb-4">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={monthlyProjections}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip 
                  formatter={(value: number, name: string) => [
                    `$${value.toLocaleString()}`, 
                    name === 'projected' ? 'Projected' : 'Actual'
                  ]}
                />
                <Line 
                  type="monotone" 
                  dataKey="projected" 
                  stroke="hsl(var(--primary))" 
                  strokeWidth={2}
                  strokeDasharray="5 5"
                  name="projected"
                />
                <Line 
                  type="monotone" 
                  dataKey="actual" 
                  stroke="hsl(var(--chart-2))" 
                  strokeWidth={2}
                  name="actual"
                />
              </LineChart>
            </ResponsiveContainer>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="text-center">
              <p className="text-2xl font-bold text-primary">$4,400</p>
              <p className="text-sm text-muted-foreground">Next Month Projection</p>
              <Badge variant="outline" className="text-xs mt-1">
                85% confidence
              </Badge>
            </div>
            <div className="text-center">
              <p className={`text-2xl font-bold ${
                getProjectionTrend() === 'increasing' ? 'text-destructive' :
                getProjectionTrend() === 'decreasing' ? 'text-chart-2' : 'text-foreground'
              }`}>
                {getProjectionTrend() === 'increasing' ? '+5.2%' :
                 getProjectionTrend() === 'decreasing' ? '-3.1%' : '±1.5%'}
              </p>
              <p className="text-sm text-muted-foreground">vs. Current Month</p>
              <Badge variant={getProjectionTrend() === 'increasing' ? 'destructive' : 'secondary'} className="text-xs mt-1">
                {getProjectionTrend()}
              </Badge>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-chart-3">92%</p>
              <p className="text-sm text-muted-foreground">Prediction Accuracy</p>
              <Badge variant="default" className="text-xs mt-1">
                Improving
              </Badge>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Cash Flow Timeline */}
      <Card className="hover-elevate" onClick={() => handleInsightClick('cashflow')}>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calendar className="h-5 w-5" />
            Cash Flow Timeline
            {selectedInsight === 'cashflow' && (
              <Badge variant="outline" className="ml-auto">Expanded</Badge>
            )}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-48 mb-4">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={cashFlowData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" />
                <YAxis />
                <Tooltip formatter={(value: number) => [`$${value.toLocaleString()}`]} />
                <Area 
                  type="monotone" 
                  dataKey="balance" 
                  stroke="hsl(var(--primary))" 
                  fill="hsl(var(--primary))"
                  fillOpacity={0.1}
                />
                <Line 
                  type="monotone" 
                  dataKey="income" 
                  stroke="hsl(var(--chart-2))" 
                  strokeWidth={2}
                />
                <Line 
                  type="monotone" 
                  dataKey="expenses" 
                  stroke="hsl(var(--destructive))" 
                  strokeWidth={2}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          {selectedInsight === 'cashflow' && (
            <div className="space-y-3 pt-3 border-t">
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="font-medium text-chart-2">Weekly Income</p>
                  <p className="text-muted-foreground">Consistent $1,675</p>
                </div>
                <div>
                  <p className="font-medium text-destructive">Avg Weekly Expenses</p>
                  <p className="text-muted-foreground">$1,118 (varies ±15%)</p>
                </div>
                <div>
                  <p className="font-medium text-primary">Balance Growth</p>
                  <p className="text-muted-foreground">+$557/week average</p>
                </div>
                <div>
                  <p className="font-medium text-chart-3">Next Month Outlook</p>
                  <p className="text-muted-foreground">+$2,200 projected</p>
                </div>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Emergency Fund Tracker */}
      <Card className="hover-elevate" onClick={() => handleInsightClick('emergency')}>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Shield className="h-5 w-5" />
            Emergency Fund Progress
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <div>
                <p className="text-2xl font-bold text-primary">
                  ${currentEmergencyFund.toLocaleString()}
                </p>
                <p className="text-sm text-muted-foreground">
                  of ${emergencyFundTarget.toLocaleString()} goal
                </p>
              </div>
              <div className="text-right">
                <p className="text-lg font-medium text-chart-3">{monthsToGoal} months</p>
                <p className="text-sm text-muted-foreground">to reach goal</p>
              </div>
            </div>

            <div className="w-full bg-muted rounded-full h-3">
              <div 
                className="h-3 rounded-full bg-gradient-to-r from-chart-2 to-primary transition-all"
                style={{ width: `${(currentEmergencyFund / emergencyFundTarget) * 100}%` }}
              />
            </div>

            <div className="flex justify-between text-sm text-muted-foreground">
              <span>0</span>
              <span>{Math.round((currentEmergencyFund / emergencyFundTarget) * 100)}% complete</span>
              <span>${emergencyFundTarget.toLocaleString()}</span>
            </div>

            {selectedInsight === 'emergency' && (
              <div className="space-y-3 pt-3 border-t">
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="font-medium">Monthly Contribution</p>
                    <p className="text-muted-foreground">${monthlyContribution}</p>
                  </div>
                  <div>
                    <p className="font-medium">Remaining Amount</p>
                    <p className="text-muted-foreground">
                      ${(emergencyFundTarget - currentEmergencyFund).toLocaleString()}
                    </p>
                  </div>
                  <div>
                    <p className="font-medium">Coverage Period</p>
                    <p className="text-muted-foreground">4.2 months expenses</p>
                  </div>
                  <div>
                    <p className="font-medium">Target Coverage</p>
                    <p className="text-muted-foreground">6 months expenses</p>
                  </div>
                </div>

                <div className="bg-chart-2/10 border border-chart-2 rounded-lg p-3">
                  <div className="flex items-center gap-2">
                    <Target className="h-4 w-4 text-chart-2" />
                    <p className="text-sm font-medium">Optimization Tip</p>
                  </div>
                  <p className="text-sm text-muted-foreground mt-1">
                    Increase your contribution to $650/month to reach your goal 2 months earlier.
                  </p>
                </div>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Quick Insights Summary */}
      <Card className="hover-elevate">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <DollarSign className="h-5 w-5" />
            AI Insights Summary
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <div className="flex items-start gap-3 p-3 rounded-lg border border-chart-2 bg-chart-2/5">
              <TrendingUp className="h-4 w-4 text-chart-2 mt-0.5" />
              <div>
                <p className="font-medium text-sm">Positive Trend</p>
                <p className="text-sm text-muted-foreground">
                  Your expenses are trending 8% below projections this quarter
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-3 rounded-lg border border-chart-3 bg-chart-3/5">
              <AlertTriangle className="h-4 w-4 text-chart-3 mt-0.5" />
              <div>
                <p className="font-medium text-sm">Seasonal Alert</p>
                <p className="text-sm text-muted-foreground">
                  Holiday spending typically increases 25% in December - budget accordingly
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-3 rounded-lg border border-primary bg-primary/5">
              <Target className="h-4 w-4 text-primary mt-0.5" />
              <div>
                <p className="font-medium text-sm">Goal Achievement</p>
                <p className="text-sm text-muted-foreground">
                  You're on track to exceed your annual savings goal by $1,200
                </p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}