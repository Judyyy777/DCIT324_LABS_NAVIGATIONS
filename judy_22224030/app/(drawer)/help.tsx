import { View, Text } from 'react-native';

const faqs = [
  { q: 'How do I edit my profile?', a: 'Go to the Profile tab and tap Edit Profile.' },
  { q: 'How do I see event details?', a: 'Tap any item in the Home feed to view details.' },
  { q: 'Where can I find my timetable?', a: 'Open the Timetable tab from the Dashboard.' },
];

export default function Help() {
  return (
    <View style={{ flex: 1, padding: 16 }}>
      <Text style={{ fontSize: 20, fontWeight: 'bold', marginBottom: 12 }}>Help & Support</Text>
      {faqs.map((item, i) => (
        <View key={i} style={{ marginBottom: 14 }}>
          <Text style={{ fontWeight: 'bold' }}>{item.q}</Text>
          <Text>{item.a}</Text>
        </View>
      ))}
    </View>
  );
}