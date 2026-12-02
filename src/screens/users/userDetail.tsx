import React, { useEffect, useState } from 'react';
import {
  SafeAreaView,
  Text,
  StyleSheet,
  View,
  ActivityIndicator,
  Image,
  ScrollView,
} from 'react-native';
import firestore from '@react-native-firebase/firestore';
import { Collections } from '../utils/collections';
import TextField from '../../components/ui/textField';
import { getLastSeen } from '../utils/fuctions';

const UserDetail: React.FC = ({ route }) => {
  const [user, setUser] = useState(null);
  const [pending, setPending] = useState(true);

  const userId = route.params.userId;
  const getUserInformation = async () => {
    setPending(true);
    await firestore()
      .collection(Collections.USERS)
      .doc(userId)
      .get()
      .then(data => {
        console.log(data.data());
        setUser(data.data());
      })
      .catch(err => console.log(err))
      .finally(() => {
        setPending(false);
      });
  };
  useEffect(() => {
    getUserInformation();
  }, []);
  const timeStamp = user?.createdAt;
  const date = new Date(timeStamp?._seconds * 1000);
  return (
    <SafeAreaView style={styles.container}>

        {pending ? (
          <View
            style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}
          >
            <ActivityIndicator color={'green'} size={'large'} />
          </View>
        ) : (
                  <ScrollView
        contentContainerStyle={{
          paddingBottom: 70,
        }}
      >
          <View>
            <View
              style={{
                justifyContent: 'center',
                alignItems: 'center',
                paddingVertical: 20,
              }}
            >
              <Image
                source={{ uri: user?.avatar }}
                style={{
                  width: 130,
                  height: 130,
                  borderRadius: 1000,
                  resizeMode: 'contain',
                }}
              />
              <Text
                style={{
                  fontSize: 21,
                  fontWeight: 'bold',
                  marginTop: 10,
                }}
              >
                {user.name} {user.surname}
              </Text>
              <View
                style={{
                  justifyContent: 'center',
                  alignItems: 'center',
                  flexDirection: 'row',
                  marginTop: 3,
                }}
              >
                <View
                  style={{
                    width: 15,
                    height: 15,
                    backgroundColor: user.isOnline ? '#37d67a' : '#ff8a65',
                    borderRadius: 100,
                  }}
                />
                <Text style={{ marginLeft: 5, fontSize: 16, color: 'gray' }}>
                  {user?.isOnline ? 'Aktif' : getLastSeen(user.lastSeen)}
                </Text>
              </View>
            </View>
            <View style={{ paddingHorizontal: 15 }}>
              <TextField label="Name" value={user.name} />
              <TextField label="Surname" value={user.surname} />
              <TextField label="Gender" value={user.gender} />
              <TextField label="Email" value={user.email} />
              <TextField label="Phone" value={user.phone} />
              <TextField label="Job" value={user.job} />
              <TextField label="Age" value={String(user.age)} />
              <TextField label="City" value={user.city} />
              <TextField label="Bio" value={user.bio} />
              <TextField
                label="Created At"
                value={date.toLocaleString('tr-TR')}
              />
            </View>
          </View>
      </ScrollView>

        )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
  },
});

export default UserDetail;
