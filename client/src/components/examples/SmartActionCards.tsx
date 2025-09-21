import SmartActionCards from '../SmartActionCards';

export default function SmartActionCardsExample() {
  const handleCardAction = (cardId: string, action: string) => {
    console.log(`Card action: ${cardId} -> ${action}`);
  };

  return (
    <SmartActionCards onCardAction={handleCardAction} />
  );
}