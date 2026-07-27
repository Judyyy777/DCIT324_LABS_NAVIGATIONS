import { View, Text, FlatList } from 'react-native';

const schedule = [
  { day: 'Monday', time: '8:00 - 10:00', course: 'DCIT 308', venue: 'JQB 12' },
  { day: 'Tuesday', time: '10:00 - 12:00', course: 'DCIT 324', venue: 'CS Lab 2' },
  { day: 'Wednesday', time: '13:00 - 15:00', course: 'DCIT 316', venue: 'JQB 5' },
  { day: 'Thursday', time: '9:00 - 11:00', course: 'DCIT 318', venue: 'JQB 12' },
  { day: 'Friday', time: '11:00 - 13:00', course: 'DCIT 306', venue: 'CS Lab 1' },
];

export default function Timetable() {
  return (
    <View style={{ flex: 1, padding: 16 }}>
      <Text style={{ fontSize: 20, fontWeight: 'bold', marginBottom: 12 }}>Timetable</Text>
      <FlatList
        data={schedule}
        keyExtractor={(item, i) => i.toString()}
        renderItem={({ item }) => (
          <View style={{ paddingVertical: 8 }}>
            <Text style={{ fontWeight: 'bold' }}>{item.day} — {item.time}</Text>
            <Text>{item.course} @ {item.venue}</Text>
          </View>
        )}
      />
    </View>
  );
}