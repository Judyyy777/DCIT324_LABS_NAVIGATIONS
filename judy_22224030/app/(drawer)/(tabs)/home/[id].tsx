import { View, Text, Button } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';

export default function EventDetails() {
  const { title, date, description } = useLocalSearchParams();
  const router = useRouter();
  return (
    <View style={{ flex: 1, padding: 16 }}>
      <Text style={{ fontSize: 22, fontWeight: 'bold' }}>{title}</Text>
      <Text style={{ marginVertical: 8 }}>{date}</Text>
      <Text>{description}</Text>
      <View style={{ marginTop: 20 }}>
        <Button title="Back" onPress={() => router.back()} />
      </View>
    </View>
  );
}