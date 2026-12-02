import React, { use, useState } from 'react';
import {
  SafeAreaView,
  Text,
  StyleSheet,
  Pressable,
  View,
  Button,
  Image,
} from 'react-native';
import { RouteType } from '../routes/RouteType';
import UpdateModal from '../ui/updateModal';
import firestore from '@react-native-firebase/firestore';
import { Collections } from '../../screens/utils/collections';
import { Call, Location, Sms } from 'iconsax-react-nativejs';
import { useNavigation } from '@react-navigation/native';
import { APPROUTES } from '../../utils/routes';
type Props = RouteType<'userCard'>;

const UserCard: React.FC<Props> = ({ user, getUsers }) => {
  const navigation = useNavigation();
  const [visible, setVisible] = useState(false);

  const deleteUser = async () => {
    await firestore()
      .collection(Collections.USERS)
      .doc(user.id)
      .delete()
      .then(() => console.log('user silindi'))
      .catch(error => console.log(error))
      .finally(() => getUsers());
  };
  return (
    <Pressable
      onPress={() =>
        navigation.navigate(APPROUTES.USERDETAIL, { userId: user.id })
      }
      style={styles.container}
    >
      <UpdateModal
        getUsers={() => getUsers()}
        onClose={() => setVisible(false)}
        visible={visible}
        user={user}
      />
      <View style={{ flexDirection: 'row' }}>
        <View>
          <Image
            source={{ uri: user.avatar }}
            style={{
              width: 60,
              height: 60,
              borderRadius: 100,
              resizeMode: 'contain',
            }}
          />
          <View
            style={{
              width: 15,
              height: 15,
              backgroundColor: user.isOnline ? '#37d67a' : '#ff8a65',
              borderRadius: 100,
              position: 'absolute',
              bottom: 0,
              right: 0,
            }}
          />
        </View>
        <View style={{ paddingLeft: 15 }}>
          <Text style={{ fontSize: 21, fontWeight: '700' }}>
            {user.name} {user.surname}
          </Text>
          <Text style={{ fontSize: 16, color: 'gray' }}>{user.job}</Text>
        </View>
      </View>
      <View style={{ flex: 2, marginTop: 10 }}>
        <View style={{ flexDirection: 'row', marginTop: 10 }}>
          <Sms size={21} variant="Bold" color="gray" />
          <Text style={{ fontSize: 16, marginLeft: 10 }}>{user.email}</Text>
        </View>
        <View style={{ flexDirection: 'row', marginTop: 10 }}>
          <Call size={21} variant="Bold" color="gray" />
          <Text style={{ fontSize: 16, marginLeft: 10 }}>{user.phone}</Text>
        </View>
        <View style={{ flexDirection: 'row', marginTop: 10 }}>
          <Location size={21} variant="Bold" color="gray" />
          <Text style={{ fontSize: 16, marginLeft: 10 }}>{user.city}</Text>
        </View>
      </View>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 10,
    borderBottomWidth: 1,
    borderColor: '#dadada',
    borderRadius: 10,
  },
});

export default UserCard;
