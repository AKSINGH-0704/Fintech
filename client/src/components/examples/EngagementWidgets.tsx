import EngagementWidgets from '../EngagementWidgets';

export default function EngagementWidgetsExample() {
  const handleHabitToggle = (habitId: string, completed: boolean) => {
    console.log(`Habit ${habitId} toggled:`, completed);
  };

  const handleChallengeJoin = (challengeId: string) => {
    console.log('Joined challenge:', challengeId);
  };

  return (
    <EngagementWidgets
      onHabitToggle={handleHabitToggle}
      onChallengeJoin={handleChallengeJoin}
    />
  );
}