import React, { useState } from 'react';
import {
  SafeAreaView,
  TextInput,
  StyleSheet,
  Text,
  View,
  Button,
  Pressable,
  Alert,
} from 'react-native';
import { RouteType } from '../routes/RouteType';
import { APPROUTES } from '../../utils/routes';
import { getAuth, signInWithEmailAndPassword,signInAnonymously } from '@react-native-firebase/auth';
type Props = RouteType<'signIn'>;

const SignIn: React.FC<Props> = ({ navigation, route }) => {
  const [email, setEmail] = useState('serhat@gmail.com');
  const [password, setPasword] = useState('123456');
    const signInUser = async () => {
      if (email && password) {
        await signInWithEmailAndPassword(getAuth(), email, password)
          .then(() => {
            console.log('signed in!');
          })
          .catch(error => {
            if (error.code === 'auth/invalid-credential') {
             Alert.alert("Hata","Kullanıcı bilgileri hatalı")
            }
  
            console.error("Hata",error);
          });
      }
      else{
          Alert.alert("Uyarı","Lütfen tüm alanları doldurunuz")
      }
    };
    const signInAnonymousUser=async()=>{
await signInAnonymously(getAuth())
  .then(() => {
    console.log('User signed in anonymously');
  })
  .catch(error => {
    if (error.code === 'auth/operation-not-allowed') {
      console.log('Enable anonymous in your firebase console.');
    }

    console.error(error);
  });
    }
  return (
    <SafeAreaView style={styles.container}>
      <View style={{ paddingHorizontal: 15, flex: 1 }}>
        <View style={{ flex: 1, justifyContent: 'center' }}>
          <Text style={styles.title}>Hesabınıza giriş yapınız</Text>
          <Text style={styles.label}>E-posta</Text>
          <TextInput
            value={email}
            onChangeText={text => setEmail(text)}
            style={styles.input}
            placeholder="Email bilgisi giriniz"
          />
          <Text style={styles.label}>Şifre</Text>
          <TextInput
            value={password}
            onChangeText={text => setPasword(text)}
            style={styles.input}
            placeholder="Şifre bilgisi giriniz"
          />
        </View>
        <View style={{ flex: 1, justifyContent: 'center' }}>
          <Button onPress={signInUser} title="Giriş Yap" color={'green'} />
          <Text style={styles.or}>-veya-</Text>
          <Button onPress={signInAnonymousUser} title="Misafir olarak devam et" color={'gray'} />
          <Pressable
          onPress={()=>navigation.navigate(APPROUTES.SIGNUP)}
          >
            <Text style={styles.or}>
              Henüz bir hesabın yokmu?
              <Text style={styles.register}>  Kayıt Ol</Text>
            </Text>
          </Pressable>
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
  },
  input: {
    borderWidth: 1,
    marginVertical: 10,
    borderRadius: 10,
    padding: 10,
    borderColor: '#cccc',
    fontSize: 16,
  },
  label: {
    fontSize: 18,
    fontWeight: '600',
  },
  title: {
    fontSize: 24,
    textAlign: 'center',
    marginBottom: 30,
    fontWeight: '600',
  },
  or: {
    color: 'gray',
    textAlign: 'center',
    fontSize: 18,
    marginVertical: 20,
  },
  register: {
    color: 'green',
    fontSize: 18,
    marginLeft:10
  },
});

export default SignIn;
