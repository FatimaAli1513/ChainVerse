import React, {useState} from 'react';
import {StatusBar} from 'react-native';
import {SafeAreaProvider} from 'react-native-safe-area-context';
import {Story} from './src/data/stories';
import HomeScreen from './src/screens/HomeScreen';
import PrivacyPolicyScreen from './src/screens/PrivacyPolicyScreen';
import StoryScreen from './src/screens/StoryScreen';

type AppScreen = 'home' | 'story' | 'privacy';

const App = () => {
  const [currentScreen, setCurrentScreen] = useState<AppScreen>('home');
  const [selectedStory, setSelectedStory] = useState<Story | null>(null);

  const handleSelectStory = (story: Story) => {
    setSelectedStory(story);
    setCurrentScreen('story');
  };

  const handleGoBack = () => {
    setSelectedStory(null);
    setCurrentScreen('home');
  };

  const handleOpenPrivacyPolicy = () => {
    setCurrentScreen('privacy');
  };

  const handleClosePrivacyPolicy = () => {
    setCurrentScreen('home');
  };

  return (
    <SafeAreaProvider>
      <StatusBar barStyle="light-content" />
      {currentScreen === 'privacy' ? (
        <PrivacyPolicyScreen onGoBack={handleClosePrivacyPolicy} />
      ) : currentScreen === 'story' && selectedStory ? (
        <StoryScreen story={selectedStory} onGoBack={handleGoBack} />
      ) : (
        <HomeScreen
          onSelectStory={handleSelectStory}
          onOpenPrivacyPolicy={handleOpenPrivacyPolicy}
        />
      )}
    </SafeAreaProvider>
  );
};

export default App;
