import React from 'react';
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {Images} from '../assets';
import {Story} from '../data/stories';

type StoryScreenProps = {
  story: Story;
  onGoBack: () => void;
};

const StoryScreen = ({story, onGoBack}: StoryScreenProps) => {
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.container, {paddingTop: insets.top}]}>
      <View style={styles.topBar}>
        <TouchableOpacity
          onPress={onGoBack}
          style={styles.backButton}
          accessibilityRole="button"
          accessibilityLabel="Go back to stories">
          <Text style={styles.backText}>← Back</Text>
        </TouchableOpacity>
        <Text style={styles.readTime}>{story.readTime}</Text>
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}>
        <View style={styles.heroSection}>
          <Text style={styles.heroEmoji}>{story.emoji}</Text>
          <View style={styles.badge}>
            <Text style={styles.badgeText}>{story.category}</Text>
          </View>
          <Text style={styles.title}>{story.title}</Text>
        </View>

        <View style={styles.divider} />

        {story.paragraphs.map((paragraph, index) => (
          <Text key={index} style={styles.paragraph}>
            {paragraph}
          </Text>
        ))}

        <View style={styles.footer}>
          <Image
            source={Images.icon}
            style={styles.footerLogo}
            resizeMode="contain"
            accessibilityLabel="ChainVerse logo"
          />
          <Text style={styles.footerText}>ChainVerse</Text>
          <Text style={styles.footerSub}>Learn Crypto, One Story at a Time</Text>
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0B0E11',
  },
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 12,
  },
  backButton: {
    paddingVertical: 6,
    paddingRight: 12,
  },
  backText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#F0B90B',
  },
  readTime: {
    fontSize: 13,
    color: '#5E6673',
  },
  scrollContent: {
    paddingHorizontal: 24,
    paddingBottom: 40,
  },
  heroSection: {
    alignItems: 'center',
    paddingVertical: 24,
  },
  heroEmoji: {
    fontSize: 56,
    marginBottom: 16,
  },
  badge: {
    backgroundColor: '#2B3139',
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 10,
    marginBottom: 16,
  },
  badgeText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#F0B90B',
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  title: {
    fontSize: 26,
    fontWeight: '800',
    color: '#EAECEF',
    textAlign: 'center',
    lineHeight: 34,
  },
  divider: {
    height: 1,
    backgroundColor: '#2B3139',
    marginVertical: 20,
  },
  paragraph: {
    fontSize: 17,
    color: '#D1D4DC',
    lineHeight: 28,
    marginBottom: 20,
    letterSpacing: 0.2,
  },
  footer: {
    alignItems: 'center',
    marginTop: 20,
    paddingTop: 24,
    borderTopWidth: 1,
    borderTopColor: '#2B3139',
  },
  footerLogo: {
    width: 72,
    height: 72,
    marginBottom: 8,
  },
  footerText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#F0B90B',
  },
  footerSub: {
    fontSize: 12,
    color: '#5E6673',
    marginTop: 4,
  },
});

export default StoryScreen;
