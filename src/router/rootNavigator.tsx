import React, { useState, useEffect } from 'react';
import {
  SafeAreaView,
  Text,
  StyleSheet,
  View,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import UserList from '../screens/users';
import { APPROUTES } from '../utils/routes';
import UserDetail from '../screens/users/userDetail';
import SignIn from '../screens/auth/signIn';
import SignUp from '../screens/auth/signUp';
import { getAuth, onAuthStateChanged ,signOut} from '@react-native-firebase/auth';
import { Logout } from 'iconsax-react-nativejs';
const RootNavigator: React.FC = () => {
  const [initializing, setInitializing] = useState(true);
  const [accounts, setAccounta] = useState();
  const Stack = createNativeStackNavigator();

  // Handle user state changes
  function handleAuthStateChanged(accounts) {
    console.log("User",accounts);
    setAccounta(accounts);
    if (initializing) setInitializing(false);
  }
const signOutUser=async()=>{
  await signOut(getAuth())
  .then(() => console.log('User signed out!'));
}
  const askSignOut=()=>{
        Alert.alert('Uyarı', 'Çıkış yapmak istediğinize emin misiniz?', [
      {
        text: 'Vazgeç',
        onPress: () => console.log('Cancel Pressed'),
        style: 'cancel',
      },
      {text: 'Çıkış Yap', onPress: () => signOutUser()},
    ]);
  }
  useEffect(() => {
    const subscriber = onAuthStateChanged(getAuth(), handleAuthStateChanged);
    return subscriber; // unsubscribe on unmount
  }, []);

  if (initializing) return null;
  return (
    <Stack.Navigator
      screenOptions={{
        headerTitleAlign: 'center',
        headerShadowVisible: false,
      }}
    >
      {accounts ? (
        <Stack.Group
          screenOptions={{
            headerRight: () => (
              <View>
                <TouchableOpacity onPress={askSignOut}>
                  <Logout size={30} color="red" />
                </TouchableOpacity>
              </View>
            ),
          }}
        >
          <Stack.Screen name={APPROUTES.USERS} component={UserList} />
          <Stack.Screen name={APPROUTES.USERDETAIL} component={UserDetail} />
        </Stack.Group>
      ) : (
        <Stack.Group>
          <Stack.Screen name={APPROUTES.SIGNIN} component={SignIn} />
          <Stack.Screen name={APPROUTES.SIGNUP} component={SignUp} />
        </Stack.Group>
      )}
    </Stack.Navigator>
  );
};

export default RootNavigator;
