import React, {useState} from 'react';
import {StatusBar} from 'react-native';
import {SafeAreaProvider} from 'react-native-safe-area-context';
import {Story} from './src/data/stories';
import HomeScreen from './src/screens/HomeScreen';
import StoryScreen from './src/screens/StoryScreen';

const App = () => {
  const [selectedStory, setSelectedStory] = useState<Story | null>(null);

  const handleSelectStory = (story: Story) => {
    setSelectedStory(story);
  };

  const handleGoBack = () => {
    setSelectedStory(null);
  };

  return (
    <SafeAreaProvider>
      <StatusBar barStyle="light-content" />
      {selectedStory ? (
        <StoryScreen story={selectedStory} onGoBack={handleGoBack} />
      ) : (
        <HomeScreen onSelectStory={handleSelectStory} />
      )}
    </SafeAreaProvider>
  );
};

export default App;
