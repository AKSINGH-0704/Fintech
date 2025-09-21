import { useState } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card } from "@/components/ui/card";
import FinancialHealthScore from './FinancialHealthScore';
import ExpenseDashboard from './ExpenseDashboard';
import SmartActionCards from './SmartActionCards';
import EngagementWidgets from './EngagementWidgets';
import PredictiveInsights from './PredictiveInsights';
import IntelligentNudges from './IntelligentNudges';

interface InteractiveDashboardProps {
  className?: string;
}

export default function InteractiveDashboard({ className }: InteractiveDashboardProps) {
  const [activeTab, setActiveTab] = useState('overview');

  // TODO: remove mock functionality
  const mockExpenseData = [
    { category: 'Food & Dining', amount: 1200, color: 'hsl(var(--chart-1))', percentage: 30 },
    { category: 'Transportation', amount: 800, color: 'hsl(var(--chart-2))', percentage: 20 },
    { category: 'Shopping', amount: 600, color: 'hsl(var(--chart-3))', percentage: 15 },
    { category: 'Entertainment', amount: 400, color: 'hsl(var(--chart-4))', percentage: 10 },
    { category: 'Bills & Utilities', amount: 1000, color: 'hsl(var(--chart-5))', percentage: 25 }
  ];

  const mockMonthlyData = [
    { month: 'Jan', income: 6000, expenses: 4200, savings: 1800 },
    { month: 'Feb', income: 6200, expenses: 4100, savings: 2100 },
    { month: 'Mar', income: 6000, expenses: 4500, savings: 1500 },
    { month: 'Apr', income: 6500, expenses: 4000, savings: 2500 },
    { month: 'May', income: 6300, expenses: 4300, savings: 2000 },
    { month: 'Jun', income: 6700, expenses: 4200, savings: 2500 }
  ];

  const handleTabChange = (value: string) => {
    setActiveTab(value);
    console.log('Dashboard tab changed to:', value);
  };

  return (
    <div className={`w-full ${className}`} data-testid="interactive-dashboard">
      <Tabs value={activeTab} onValueChange={handleTabChange} className="w-full">
        <TabsList className="grid w-full grid-cols-4 mb-6">
          <TabsTrigger value="overview" data-testid="tab-overview">Overview</TabsTrigger>
          <TabsTrigger value="analytics" data-testid="tab-analytics">Analytics</TabsTrigger>
          <TabsTrigger value="goals" data-testid="tab-goals">Goals</TabsTrigger>
          <TabsTrigger value="insights" data-testid="tab-insights">Insights</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Financial Health Score */}
            <div className="lg:col-span-1">
              <FinancialHealthScore score={78} />
            </div>
            
            {/* Smart Action Cards */}
            <div className="lg:col-span-2">
              <SmartActionCards />
            </div>
          </div>

          {/* Main Expense Dashboard */}
          <ExpenseDashboard
            totalBalance={25750}
            monthlyIncome={6700}
            monthlyExpenses={4200}
            expenseData={mockExpenseData}
            monthlyData={mockMonthlyData}
            budgetUtilization={78}
            savingsGoal={30000}
            currentSavings={24500}
          />

          {/* Intelligent Nudges */}
          <IntelligentNudges />
        </TabsContent>

        <TabsContent value="analytics" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Enhanced Expense Charts */}
            <Card className="lg:col-span-2 p-6">
              <ExpenseDashboard
                totalBalance={25750}
                monthlyIncome={6700}
                monthlyExpenses={4200}
                expenseData={mockExpenseData}
                monthlyData={mockMonthlyData}
                budgetUtilization={78}
                savingsGoal={30000}
                currentSavings={24500}
              />
            </Card>
          </div>

          {/* Predictive Insights */}
          <PredictiveInsights />
        </TabsContent>

        <TabsContent value="goals" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Engagement Widgets */}
            <div>
              <EngagementWidgets />
            </div>
            
            {/* Financial Health Breakdown */}
            <div>
              <FinancialHealthScore score={78} />
            </div>
          </div>

          {/* Smart Action Cards for Goals */}
          <SmartActionCards />
        </TabsContent>

        <TabsContent value="insights" className="space-y-6">
          {/* Predictive Analytics */}
          <PredictiveInsights />
          
          {/* AI-Generated Insights */}
          <IntelligentNudges />
          
          {/* Performance Metrics */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <FinancialHealthScore score={78} />
            <Card className="p-6">
              <h3 className="text-lg font-semibold mb-4">Monthly Performance</h3>
              <div className="space-y-4">
                <div className="flex justify-between items-center p-3 rounded-lg bg-chart-2/10">
                  <span className="font-medium">Savings Rate</span>
                  <span className="text-chart-2 font-bold">+2.3%</span>
                </div>
                <div className="flex justify-between items-center p-3 rounded-lg bg-chart-3/10">
                  <span className="font-medium">Budget Adherence</span>
                  <span className="text-chart-3 font-bold">89%</span>
                </div>
                <div className="flex justify-between items-center p-3 rounded-lg bg-primary/10">
                  <span className="font-medium">Goal Progress</span>
                  <span className="text-primary font-bold">+12%</span>
                </div>
              </div>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}