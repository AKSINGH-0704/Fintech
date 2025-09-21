import { useState } from "react";
import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";

// Import Components
import AppHeader from "@/components/AppHeader";
import MobileNavigation from "@/components/MobileNavigation";
import InteractiveDashboard from "@/components/InteractiveDashboard";
import SMSTransactionParser from "@/components/SMSTransactionParser";
import OCRBillScanner from "@/components/OCRBillScanner";
import AICategorizationEngine from "@/components/AICategorizationEngine";
import SmartPriceComparison from "@/components/SmartPriceComparison";
import IntelligentNudges from "@/components/IntelligentNudges";
import TransactionModal from "@/components/TransactionModal";

function Dashboard() {
  return (
    <div className="pb-24 p-4">
      <InteractiveDashboard />
    </div>
  );
}

function Scanner() {
  return (
    <div className="p-4 pb-24 space-y-6">
      <OCRBillScanner />
      <SMSTransactionParser />
    </div>
  );
}

function Categorize() {
  // TODO: remove mock functionality
  const mockTransactions = [
    {
      id: '1',
      description: 'Coffee and pastry purchase',
      amount: 12.50,
      merchant: 'Starbucks',
      suggestedCategory: 'Food & Dining',
      confidence: 0.95,
      alternativeCategories: ['Entertainment', 'Personal Care']
    },
    {
      id: '2', 
      description: 'Gas station fuel purchase',
      amount: 45.80,
      merchant: 'Shell Gas Station',
      suggestedCategory: 'Transportation',
      confidence: 0.88,
      alternativeCategories: ['Business', 'Travel']
    },
    {
      id: '3',
      description: 'Electronics store purchase',
      amount: 299.99,
      merchant: 'Best Buy',
      suggestedCategory: 'Shopping',
      confidence: 0.72,
      alternativeCategories: ['Business', 'Education', 'Entertainment']
    }
  ];

  return (
    <div className="p-4 pb-24">
      <AICategorizationEngine transactions={mockTransactions} />
    </div>
  );
}

function Compare() {
  return (
    <div className="p-4 pb-24">
      <SmartPriceComparison />
    </div>
  );
}

function Insights() {
  return (
    <div className="p-4 pb-24 space-y-6">
      <IntelligentNudges />
    </div>
  );
}

function Router() {
  return (
    <Switch>
      <Route path="/" component={Dashboard} />
      <Route path="/scanner" component={Scanner} />
      <Route path="/categorize" component={Categorize} />
      <Route path="/compare" component={Compare} />
      <Route path="/insights" component={Insights} />
      <Route component={Dashboard} />
    </Switch>
  );
}

function App() {
  const [currentPage, setCurrentPage] = useState('dashboard');
  const [isTransactionModalOpen, setIsTransactionModalOpen] = useState(false);

  const handleNavigation = (itemId: string) => {
    setCurrentPage(itemId);
    // Navigate using wouter programmatically
    const routes = {
      dashboard: '/',
      scanner: '/scanner',
      categorize: '/categorize',
      compare: '/compare',
      insights: '/insights'
    };
    const route = routes[itemId as keyof typeof routes] || '/';
    window.history.pushState({}, '', route);
  };

  const handleQuickAdd = () => {
    setIsTransactionModalOpen(true);
  };

  const handleTransactionSave = (transaction: any) => {
    console.log('New transaction added:', transaction);
    // TODO: remove mock functionality - save to storage
  };

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <div className="min-h-screen bg-background">
          <AppHeader 
            userName="Sarah Johnson"
            notificationCount={3}
          />
          
          <main className="min-h-[calc(100vh-4rem)]">
            <Router />
          </main>

          <MobileNavigation 
            onNavigate={handleNavigation}
            onQuickAdd={handleQuickAdd}
          />

          <TransactionModal
            isOpen={isTransactionModalOpen}
            onClose={() => setIsTransactionModalOpen(false)}
            onSave={handleTransactionSave}
            mode="add"
          />
        </div>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
