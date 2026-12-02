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
import {
  getAuth,
  createUserWithEmailAndPassword,signOut
} from '@react-native-firebase/auth';
import firestore from '@react-native-firebase/firestore';
import { Collections } from '../utils/collections';
const SignUp: React.FC = ({ navigation, route }) => {
  const [email, setEmail] = useState('serhat@gmail.com');
  const [password, setPasword] = useState('123456');
  const [confirmpassword, setPaswordConfirm] = useState('123456');
  const addNewAccount = async (uid:string | null, values:object) => {
    if(uid){
        await firestore()
      .collection(Collections.ACCOUNTS)
      .doc(uid)
      .set(values)
      .then(() => {
        console.log('User added!');
      });
    }
  };
  const createUser = async () => {
    if (email && password) {
      await createUserWithEmailAndPassword(getAuth(), email, password)
        .then(async data => {
          const values = {
            email: data.user.email,
            job: "",
            lastSeen: "",
            surname: "",
            phone: "",
            gender: "",
            name: "",
            avatar: "",
            isOnline: false,
            age: "",
            createdAt: data.user.metadata.creationTime,
            bio: "",
            city: "",
          };
           addNewAccount(data?.user?.email,values)
        })
        .catch(error => {
          if (error.code === 'auth/email-already-in-use') {
            Alert.alert('Hata', 'Bu mail adresi ile daha önce kayıt alındı');
          }

          if (error.code === 'auth/invalid-email') {
            Alert.alert('Hata', 'Geçersiz e-posta adresi girdiniz');
          }
          if (error.code === 'auth/weak-password') {
            Alert.alert(
              'Hata',
              'Geçersiz şifre girdiniz,Lütfen en az 6 karakter bir şifre oluşturunuz',
            );
          }
        });
    } else {
      Alert.alert('Uyarı', 'Lütfen tüm alanları doldurunuz');
    }
  };
  return (
    <SafeAreaView style={styles.container}>
      <View style={{ paddingHorizontal: 15, flex: 1 }}>
        <View style={{ flex: 1, justifyContent: 'center' }}>
          <Text style={styles.title}>Yeni hesap oluştur</Text>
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
          <Text style={styles.label}>Şifre Tekrar</Text>
          <TextInput
            value={confirmpassword}
            onChangeText={text => setPaswordConfirm(text)}
            style={styles.input}
            placeholder="Şifre bilgisi giriniz"
          />
        </View>
        <View style={{ flex: 1, justifyContent: 'center' }}>
          <Button onPress={createUser} title="Kayıt Ol" color={'green'} />
          <Text style={styles.or}>-veya-</Text>
          <Pressable onPress={() => navigation.goBack()}>
            <Text style={styles.or}>
              Zanten bir hesabın varmı?
              <Text style={styles.register}> Giriş Yap</Text>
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
    marginLeft: 10,
  },
});

export default SignUp;
