import { View, Text, FlatList, Pressable } from 'react-native';
import { useRouter } from 'expo-router';

const events = [
  { id: '1', title: 'Freshers Orientation', date: 'Aug 5, 2026', description: 'Welcome event for all new students at the Great Hall.' },
  { id: '2', title: 'SRC Elections', date: 'Aug 12, 2026', description: 'Vote for your student representatives at the JQB.' },
  { id: '3', title: 'Career Fair', date: 'Aug 20, 2026', description: 'Meet top employers at the Night Market grounds.' },
  { id: '4', title: 'Inter-Hall Games', date: 'Sep 1, 2026', description: 'Annual sports competition between halls.' },
  { id: '5', title: 'Tech Week', date: 'Sep 10, 2026', description: 'A week of coding workshops hosted by the CS department.' },
];

export default function Feed() {
  const router = useRouter();
  return (
    <View style={{ flex: 1, padding: 16 }}>
      <Text style={{ fontSize: 20, fontWeight: 'bold', marginBottom: 12 }}>Campus Feed</Text>
      <FlatList
        data={events}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <Pressable
            onPress={() =>
              router.push({
                pathname: '/(drawer)/(tabs)/home/[id]',
                params: { id: item.id, title: item.title, date: item.date, description: item.description },
              })
            }
            style={{ paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: '#ccc' }}
          >
            <Text style={{ fontWeight: 'bold' }}>{item.title}</Text>
            <Text>{item.date}</Text>
          </Pressable>
        )}
      />
    </View>
  );
}