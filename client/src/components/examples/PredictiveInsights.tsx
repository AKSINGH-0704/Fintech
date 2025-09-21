import PredictiveInsights from '../PredictiveInsights';

export default function PredictiveInsightsExample() {
  const handleInsightClick = (insightType: string) => {
    console.log('Insight clicked:', insightType);
  };

  return (
    <PredictiveInsights onInsightClick={handleInsightClick} />
  );
}