import React from 'react';
import {
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {STORIES, Story} from '../data/stories';

type HomeScreenProps = {
  onSelectStory: (story: Story) => void;
  onOpenPrivacyPolicy: () => void;
};

const HomeScreen = ({onSelectStory, onOpenPrivacyPolicy}: HomeScreenProps) => {
  const insets = useSafeAreaInsets();

  const renderStoryCard = ({item}: {item: Story}) => (
    <TouchableOpacity
      style={styles.card}
      onPress={() => onSelectStory(item)}
      activeOpacity={0.7}
      accessibilityRole="button"
      accessibilityLabel={`Read story: ${item.title}`}>
      <View style={styles.cardHeader}>
        <Text style={styles.emoji}>{item.emoji}</Text>
        <View style={styles.cardBadge}>
          <Text style={styles.cardBadgeText}>{item.category}</Text>
        </View>
      </View>
      <Text style={styles.cardTitle}>{item.title}</Text>
      <Text style={styles.cardPreview}>{item.preview}</Text>
      <View style={styles.cardFooter}>
        <Text style={styles.readTime}>📖 {item.readTime}</Text>
        <Text style={styles.readMore}>Read →</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={[styles.container, {paddingTop: insets.top}]}>
      <View style={styles.header}>
        <Text style={styles.logo}>⛓️ ChainVerse</Text>
        <Text style={styles.subtitle}>Binance Stories Made Simple</Text>
      </View>
      <FlatList
        data={STORIES}
        renderItem={renderStoryCard}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        ListFooterComponent={
          <TouchableOpacity
            onPress={onOpenPrivacyPolicy}
            style={styles.privacyLink}
            accessibilityRole="button"
            accessibilityLabel="Open Privacy Policy">
            <Text style={styles.privacyLinkText}>Privacy Policy</Text>
          </TouchableOpacity>
        }
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0B0E11',
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 12,
  },
  logo: {
    fontSize: 28,
    fontWeight: '800',
    color: '#F0B90B',
    letterSpacing: 0.5,
  },
  subtitle: {
    fontSize: 14,
    color: '#848E9C',
    marginTop: 4,
  },
  listContent: {
    paddingHorizontal: 20,
    paddingBottom: 30,
  },
  card: {
    backgroundColor: '#1E2329',
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#2B3139',
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  emoji: {
    fontSize: 32,
  },
  cardBadge: {
    backgroundColor: '#2B3139',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
  },
  cardBadgeText: {
    fontSize: 11,
    fontWeight: '600',
    color: '#F0B90B',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  cardTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#EAECEF',
    marginBottom: 8,
  },
  cardPreview: {
    fontSize: 14,
    color: '#848E9C',
    lineHeight: 20,
    marginBottom: 12,
  },
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  readTime: {
    fontSize: 12,
    color: '#5E6673',
  },
  readMore: {
    fontSize: 14,
    fontWeight: '600',
    color: '#F0B90B',
  },
  privacyLink: {
    alignItems: 'center',
    paddingVertical: 20,
    marginTop: 8,
  },
  privacyLinkText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#5E6673',
    textDecorationLine: 'underline',
  },
});

export default HomeScreen;
