import { View, Text, FlatList } from 'react-native';

const courses = [
  { code: 'DCIT 308', title: 'Data Structures & Algorithms II', credits: 3 },
  { code: 'DCIT 324', title: 'Mobile App Development', credits: 3 },
  { code: 'DCIT 316', title: 'Distributed Systems', credits: 3 },
  { code: 'DCIT 318', title: 'Software Engineering', credits: 3 },
  { code: 'DCIT 306', title: 'Networking', credits: 3 },
];

export default function Courses() {
  return (
    <View style={{ flex: 1, padding: 16 }}>
      <Text style={{ fontSize: 20, fontWeight: 'bold', marginBottom: 12 }}>Enrolled Courses</Text>
      <FlatList
        data={courses}
        keyExtractor={(item) => item.code}
        renderItem={({ item }) => (
          <View style={{ paddingVertical: 8 }}>
            <Text style={{ fontWeight: 'bold' }}>{item.code} — {item.title}</Text>
            <Text>{item.credits} credit hours</Text>
          </View>
        )}
      />
    </View>
  );
}