import React from 'react';
import { SafeAreaView, Text, StyleSheet, TextInput, View } from 'react-native';
import { RouteType } from '../routes/RouteType';

type Props = RouteType<'textField'>;

const TextField: React.FC<Props> = ({ label, value }) => {
  return (
    <View style={styles.container}>
      <Text style={{ fontSize: 16, color: 'gray' }}>{label}</Text>
      <TextInput style={styles.input} value={value} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    borderWidth: 0.15,
    color: 'gray',
    padding: 10,
    borderRadius: 10,
    marginTop:10
  },
  input: {
    fontSize: 18,
    fontWeight:"600"
  },
});

export default TextField;
