import * as Yup from 'yup';
import { StyleSheet, Text, View } from 'react-native';
import React from 'react';

const PasswordSchema = Yup.object().shape({
  passwordLength: Yup.number()
    .min(4, 'Minimum 4 characters are required')
    .max(12, 'Maximum 12 characters only')
    .required(),
});

export default function App() {
  return (
    <View>
      <Text>App</Text>
    </View>
  );
}

const styles = StyleSheet.create({});
