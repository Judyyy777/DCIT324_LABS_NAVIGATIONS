import { View, Text, Button } from 'react-native';
import { useRouter } from 'expo-router';
import { useProfile } from '../../../contexts/ProfileContext';

export default function Profile() {
  const { profile } = useProfile();
  const router = useRouter();
  return (
    <View style={{ flex: 1, padding: 16 }}>
      <Text style={{ fontSize: 20, fontWeight: 'bold', marginBottom: 12 }}>My Profile</Text>
      <Text>Name: {profile.name}</Text>
      <Text>Index Number: {profile.indexNumber}</Text>
      <Text>Programme: {profile.programme}</Text>
      <Text>Level: {profile.level}</Text>
      <View style={{ marginTop: 20 }}>
        <Button
          title="Edit Profile"
          onPress={() =>
            router.push({
              pathname: '/edit-profile',
              params: { name: profile.name, bio: profile.bio, programme: profile.programme },
            })
          }
        />
      </View>
    </View>
  );
}