import { View, Text, FlatList } from 'react-native';

const announcements = [
  { title: 'Registration Deadline Extended', date: 'Jul 28, 2026', text: 'Course registration now closes Friday.' },
  { title: 'Library Hours Update', date: 'Jul 26, 2026', text: 'Balme Library now open until midnight.' },
  { title: 'Wifi Maintenance', date: 'Jul 25, 2026', text: 'Campus wifi will be down 2-4am Wednesday.' },
  { title: 'Scholarship Applications Open', date: 'Jul 22, 2026', text: 'Apply for the VC scholarship before Aug 15.' },
  { title: 'Shuttle Route Change', date: 'Jul 20, 2026', text: 'Night shuttle now stops at Commonwealth Hall.' },
];

export default function Announcements() {
  return (
    <View style={{ flex: 1, padding: 16 }}>
      <Text style={{ fontSize: 20, fontWeight: 'bold', marginBottom: 12 }}>Announcements</Text>
      <FlatList
        data={announcements}
        keyExtractor={(item, i) => i.toString()}
        renderItem={({ item }) => (
          <View style={{ paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: '#eee' }}>
            <Text style={{ fontWeight: 'bold' }}>{item.title}</Text>
            <Text style={{ color: '#666' }}>{item.date}</Text>
            <Text>{item.text}</Text>
          </View>
        )}
      />
    </View>
  );
}