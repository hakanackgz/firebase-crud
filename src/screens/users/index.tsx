import React, { useEffect, useState } from 'react';
import {
  Text,
  StyleSheet,
  FlatList,
  View,
  ActivityIndicator,
} from 'react-native';
import { RouteType } from '../routes/RouteType';
import firestore, { query } from '@react-native-firebase/firestore';
import UserCard from '../../components/users/userCard';
import FloatActionButton from '../../components/ui/floatActionButton';
import CustomModal from '../../components/ui/customModal';
import { Collections } from '../utils/collections';
type Props = RouteType<'UserList'>;

const UserList: React.FC<Props> = ({ navigation, route }) => {
  const [users, setUsers] = useState([]);
  const [pending, setPending] = useState(true);
  const [pendingMore, setPendingMore] = useState(false);
  const [visible, setVisible] = useState(false);
  const [lastDoc, setLastDoc] = useState(null);
  const [hasMore, setHasMore] = useState(null);
  const getUsers = async () => {
    setPending(true);
    await firestore()
      .collection(Collections.USERS)
      .orderBy('createdAt', 'desc')
      .limit(20)
      .get()
      .then(querySnapshot => {
        let data = [];
        querySnapshot?.forEach(documentSnapshot => {
          data.push({
            id: documentSnapshot?.id,
            ...documentSnapshot?.data(),
          });
        });
        setLastDoc(querySnapshot.docs[querySnapshot.docs.length - 1]);
        setHasMore(querySnapshot.docs.length === 20);
        setUsers(data);
      })
      .catch(error => {
        console.log(error);
      })
      .finally(() => {
        setPending(false);
      });
  };
  const loadMoreUser = async () => {
    if (pendingMore || !hasMore || !lastDoc) return;
    console.log('çalıştı', lastDoc);
    setPendingMore(true);
    await firestore()
      .collection(Collections.USERS)
      .orderBy('createdAt', 'desc')
      .startAfter(lastDoc)
      .limit(20)
      .get()
      .then(data => {
        const list = [];
        data?.forEach(documentSnapshot => {
          list.push({
            id: documentSnapshot?.id,
            ...documentSnapshot?.data(),
          });
        });
        console.log('en son gelen veri', list);
        setUsers(prev => [...prev, ...list]);
        setLastDoc(data.docs[data.docs.length - 1]);
        setHasMore(data.docs.length === 20);
      })
      .catch(err=>console.log(err))
      .finally(()=>{
        setPendingMore(false)
      })
  };
  useEffect(() => {
    getUsers();
  }, []);

  return (
    <View style={styles.container}>
      <View style={{ flex: 1, paddingHorizontal: 10 }}>
        {pending ? (
          <View
            style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}
          >
            <ActivityIndicator color={'green'} size={'large'} />
          </View>
        ) : (
          <FlatList
            ListEmptyComponent={<Text>Henüz kullanıcı yok !</Text>}
            data={users}
            renderItem={({ item }) => (
              <UserCard user={item} getUsers={() => getUsers()} />
            )}
            onEndReached={loadMoreUser}
            onEndReachedThreshold={0.5}
            ListFooterComponent={
              pendingMore ? (
                <View
                  style={{
                    height: 100,
                    justifyContent: 'center',
                    alignItems: 'center',
                  }}
                >
                  <ActivityIndicator size={'large'} color={'green'} />
                </View>
              ) : null
            }
          />
        )}
        <FloatActionButton onPress={() => setVisible(true)} />
      </View>
      <CustomModal
        getUsers={() => getUsers()}
        onClose={() => setVisible(false)}
        visible={visible}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: 'white',
    flex: 1,
  },
});

export default UserList;
