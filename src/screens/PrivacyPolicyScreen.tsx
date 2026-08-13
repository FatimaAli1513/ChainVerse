import React from 'react';
import {ScrollView, StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';

type PrivacyPolicyScreenProps = {
  onGoBack: () => void;
};

const SECTIONS = [
  {
    title: 'Summary',
    body:
      'ChainVerse is an educational reading app. We do not require account registration, we do not collect personal information, and we do not sell user data.',
  },
  {
    title: '1. Information We Collect',
    body:
      'ChainVerse does not collect name, email, phone number, account credentials, payment information, location data, contacts, photos, microphone, camera data, advertising identifiers, or usage analytics tied to your identity. All story content is stored locally within the app.',
  },
  {
    title: '2. Automatically Collected Information',
    body:
      'We do not use third-party analytics, advertising, or tracking SDKs. Your device operating system or app store provider may collect limited technical information related to downloads, updates, or crashes under their own privacy policies.',
  },
  {
    title: '3. How We Use Information',
    body:
      'Because we do not collect personal information, we do not use personal data for marketing, profiling, or advertising. The app functions as a local educational reading experience.',
  },
  {
    title: '4. Data Sharing and Disclosure',
    body:
      'We do not sell, rent, trade, or share your personal information with third parties. We may disclose information only if required by law or to protect the rights, safety, and security of users and the public.',
  },
  {
    title: "5. Children's Privacy",
    body:
      'ChainVerse is not directed to children under 13, and we do not knowingly collect personal information from children. If you believe a child has provided personal information to us, please contact us.',
  },
  {
    title: '6. Data Security',
    body:
      'We take reasonable measures to maintain the security and integrity of the app. Our minimal-data approach reduces privacy risk for users.',
  },
  {
    title: '7. Data Retention',
    body:
      'We do not retain personal information because we do not collect it. Uninstalling the app removes locally stored app data according to your device settings.',
  },
  {
    title: '8. Your Rights',
    body:
      'Depending on your location, you may have privacy rights under applicable laws. Since ChainVerse does not collect personal information, these rights generally do not apply to data held by us.',
  },
  {
    title: '9. Third-Party Services and Disclaimer',
    body:
      'ChainVerse provides educational content related to blockchain and cryptocurrency topics. ChainVerse is not affiliated with, endorsed by, or sponsored by Binance or any cryptocurrency exchange. The app does not provide financial advice, trading services, or investment recommendations.',
  },
  {
    title: '10. Changes to This Policy',
    body:
      'We may update this Privacy Policy from time to time. Continued use of the app after changes become effective constitutes your acknowledgment of the updated policy.',
  },
  {
    title: '11. Contact Us',
    body:
      'If you have questions about this Privacy Policy, contact us at privacy@chainverse.app.',
  },
];

const PrivacyPolicyScreen = ({onGoBack}: PrivacyPolicyScreenProps) => {
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.container, {paddingTop: insets.top}]}>
      <View style={styles.topBar}>
        <TouchableOpacity
          onPress={onGoBack}
          style={styles.backButton}
          accessibilityRole="button"
          accessibilityLabel="Go back">
          <Text style={styles.backText}>← Back</Text>
        </TouchableOpacity>
        <Text style={styles.topBarTitle}>Privacy Policy</Text>
        <View style={styles.topBarSpacer} />
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}>
        <Text style={styles.heading}>Privacy Policy</Text>
        <Text style={styles.meta}>Effective Date: August 13, 2026</Text>
        <Text style={styles.intro}>
          This Privacy Policy describes how ChainVerse handles information when you use our
          mobile application. We are committed to protecting your privacy and being transparent
          about our practices.
        </Text>

        {SECTIONS.map(section => (
          <View key={section.title} style={styles.section}>
            <Text style={styles.sectionTitle}>{section.title}</Text>
            <Text style={styles.sectionBody}>{section.body}</Text>
          </View>
        ))}

        <Text style={styles.footer}>© 2026 ChainVerse. All rights reserved.</Text>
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
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#2B3139',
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
  topBarTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#EAECEF',
  },
  topBarSpacer: {
    width: 60,
  },
  scrollContent: {
    paddingHorizontal: 24,
    paddingBottom: 40,
  },
  heading: {
    fontSize: 28,
    fontWeight: '800',
    color: '#F0B90B',
    marginTop: 20,
    marginBottom: 8,
  },
  meta: {
    fontSize: 13,
    color: '#5E6673',
    marginBottom: 16,
  },
  intro: {
    fontSize: 16,
    color: '#D1D4DC',
    lineHeight: 26,
    marginBottom: 20,
  },
  section: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: '#F0B90B',
    marginBottom: 8,
  },
  sectionBody: {
    fontSize: 15,
    color: '#D1D4DC',
    lineHeight: 24,
  },
  footer: {
    fontSize: 13,
    color: '#5E6673',
    textAlign: 'center',
    marginTop: 12,
    paddingTop: 20,
    borderTopWidth: 1,
    borderTopColor: '#2B3139',
  },
});

export default PrivacyPolicyScreen;
