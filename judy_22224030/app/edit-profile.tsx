import { View, Text, TextInput, Button } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useState } from 'react';
import { useProfile } from '../contexts/ProfileContext';

export default function EditProfile() {
  const params = useLocalSearchParams();
  const { setProfile } = useProfile();
  const router = useRouter();

  const [name, setName] = useState(String(params.name ?? ''));
  const [bio, setBio] = useState(String(params.bio ?? ''));
  const [programme, setProgramme] = useState(String(params.programme ?? ''));

  const handleSave = () => {
    setProfile((prev) => ({ ...prev, name, bio, programme }));
    router.back();
  };

  return (
    <View style={{ flex: 1, padding: 16 }}>
      <Text>Name</Text>
      <TextInput value={name} onChangeText={setName} style={{ borderWidth: 1, marginBottom: 12, padding: 8 }} />
      <Text>Bio</Text>
      <TextInput value={bio} onChangeText={setBio} style={{ borderWidth: 1, marginBottom: 12, padding: 8 }} />
      <Text>Programme</Text>
      <TextInput value={programme} onChangeText={setProgramme} style={{ borderWidth: 1, marginBottom: 12, padding: 8 }} />
      <Button title="Save" onPress={handleSave} />
    </View>
  );
}