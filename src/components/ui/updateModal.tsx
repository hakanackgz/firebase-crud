import React, { useState } from 'react';
import { Text, StyleSheet, Modal, View, Button, TextInput } from 'react-native';
import firestore from '@react-native-firebase/firestore';
import { Collections } from '../../screens/utils/collections';

const UpdateModal: React.FC<Props> = ({ visible, onClose,getUsers,user }) => {
  const [name, setName] = useState(user.name);
  const [pending, setPending] = useState(false);
  const [surname, setSurName] = useState(user.surname);
  const [email, setEmail] = useState(user.email);
  const [age, setAge] = useState(user.age);
  const [job, setJob] = useState(user.job);
  const [gender, setGender] = useState(user.gender);
  const updateUser = async () => {
    const data = {
      name,
      surname,
      email,
      age,
      job,
      gender,
    };
    setPending(true)
    console.log()
    await firestore()
      .collection(Collections.USERS)
      .doc(user.id)
      .update(data)
      .then(() => {
        console.log('User update!');
      })
      .catch(error => {
        console.log("hata",error);
      })
      .finally(()=>{
        setPending(false)
        onClose()
        getUsers()
      })
  };
  return (
    <Modal animationType="fade" visible={visible} transparent>
      <View
        style={{
          flex: 1,
          backgroundColor: 'rgba(0,0,0,0.25)',
          justifyContent: 'center',
          alignItems: 'center',
        }}
      >
        <View
          style={{
            backgroundColor: 'white',
            width: '90%',
            height: '75%',
            borderRadius: 10,
            padding: 10,
          }}
        >
          <View style={{ flex: 5 }}>
            <Text
              style={{
                fontSize: 21,
                fontWeight: 'bold',
                textAlign: 'center',
                marginVertical: 20,
              }}
            >
            Kullanıcı Güncelle
            </Text>
            <TextInput
              value={name}
              onChangeText={text => setName(text)}
              style={styles.input}
              placeholder="İsim bilgisi giriniz"
            />
            <TextInput
              value={surname}
              onChangeText={text => setSurName(text)}
              style={styles.input}
              placeholder="Soyisim bilgisi giriniz"
            />
            <TextInput
              value={email}
              onChangeText={text => setEmail(text)}
              style={styles.input}
              placeholder="Email bilgisi giriniz"
            />
            <TextInput
              value={String(age)}
              onChangeText={text => setAge(Number(text))}
              style={styles.input}
              placeholder="Yaş bilgisi giriniz"
            />
            <TextInput
              value={job}
              onChangeText={text => setJob(text)}
              style={styles.input}
              placeholder="Meslek bilgisi giriniz"
            />
            <TextInput
              value={gender}
              onChangeText={text => setGender(text)}
              style={styles.input}
              placeholder="Cinsiyet bilgisi giriniz"
            />
          </View>
          <View style={{ flex: 1, justifyContent: 'space-around' }}>
            <Button
            disabled={pending}
            onPress={updateUser} title="Güncelle" color={'orange'} />
            <Button onPress={() => onClose()} title="Vazgeç" color={'gray'} />
          </View>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    flex: 1,
    justifyContent: 'center',
  },
  input: {
    borderWidth: 1,
    marginVertical: 10,
    borderRadius: 10,
    padding: 10,
    borderColor: '#cccc',
  },
});

export default UpdateModal;
