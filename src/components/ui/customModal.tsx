import React, { useState } from 'react';
import { Text, StyleSheet, Modal, View, Button, TextInput } from 'react-native';
import firestore from '@react-native-firebase/firestore';
import { Collections } from '../../screens/utils/collections';
import { faker } from '@faker-js/faker';
const CustomModal: React.FC<Props> = ({ visible, onClose,getUsers }) => {
  const [name, setName] = useState('');
  const [pending, setPending] = useState(false);
  const [surname, setSurName] = useState('');
  const [email, setEmail] = useState('');
  const [age, setAge] = useState("");
  const [job, setJob] = useState('');
  const [gender, setGender] = useState("");
  const createNewUser = async () => {
    const user = {
      name,
      surname,
      email,
      age,
      job,
      gender,
    };
    setPending(true)
    await firestore()
      .collection(Collections.USERS)
      .add(user)
      .then(() => {
        console.log('User added!');
      })
      .catch(error => {
        console.log(error);
      })
      .finally(()=>{
        setPending(false)
        onClose()
        getUsers()
        setName("")
        setSurName("")
        setAge("")
        setEmail("")
        setGender("")
        setJob("")
      })
  };
  const seedUsersAdvanced = async () => {
  try {
    const batch = firestore().batch();

    for (let i = 0; i < 100; i++) {
      const docRef = firestore().collection(Collections.USERS).doc();

      const gender = faker.person.sex(); // 'male' | 'female'

      const user = {
        name: faker.person.firstName(gender),
        surname: faker.person.lastName(),
        age: faker.number.int({ min: 18, max: 65 }),
        job: faker.person.jobTitle(),
        gender: gender,

        // 📧 Email
        email: faker.internet.email(),

        // 📱 Telefon (TR format)
        phone: faker.phone.number('05## ### ## ##'),

        // 📍 Şehir (Türkiye ağırlıklı yapabiliriz)
        city: faker.location.city(),

        // 📸 Profil foto
        avatar: faker.image.avatar(),

        // 🟢 Online durumu
        isOnline: faker.datatype.boolean(),

        // ⏱️ Tarihler
        createdAt: firestore.FieldValue.serverTimestamp(),
        lastSeen: faker.date.recent(),

        // 🧠 Ekstra (istersen kullanırsın)
        bio: faker.lorem.sentence(),
      };

      batch.set(docRef, user);
    }

    await batch.commit();
    console.log('✅ 100 gerçekçi kullanıcı eklendi');
  } catch (error) {
    console.log('❌ Seed error:', error);
  }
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
              Yeni Kullanıcı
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
            onPress={createNewUser} title="Kaydet" color={'green'} />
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

export default CustomModal;
