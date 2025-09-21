import FinancialHealthScore from '../FinancialHealthScore';

export default function FinancialHealthScoreExample() {
  const handleScoreClick = () => {
    console.log('Financial health score breakdown toggled');
  };

  return (
    <FinancialHealthScore 
      score={78}
      onScoreClick={handleScoreClick}
    />
  );
}