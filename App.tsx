import * as Yup from 'yup';
import { StyleSheet, Text, View } from 'react-native';
import React, { useState } from 'react';

const PasswordSchema = Yup.object().shape({
  passwordLength: Yup.number()
    .min(4, 'Minimum 4 characters are required')
    .max(12, 'Maximum 12 characters only')
    .required(),
});

export default function App() {
  const [password, setPassword] = useState('');
  const [isPasswordGenerated, setisPasswordGenerated] = useState(false);

  const [lowercase, setLowercase] = useState(true);
  const [uppercase, setUppercase] = useState(false);
  const [numbers, setNumbers] = useState(false);
  const [symbols, setSymbols] = useState(false);

  const generatePasswordString = (passwordLength: number) => {
    let characters = '';

    const upperCaseCharacters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    const lowerCaseCharacters = 'abcdefghijklmnopqrstuvwxyz';
    const digitCharacters = '1234567890';
    const symbolCharacters = '!@#$%^&*()_+{}|:[],;~/?><.';

    if (uppercase) {
      characters += upperCaseCharacters;
    }

    if (lowercase) {
      characters += lowerCaseCharacters;
    }

    if (numbers) {
      characters += digitCharacters;
    }

    if (symbols) {
      characters += symbolCharacters;
    }

    const passwordResult = createPassword(characters, passwordLength);

    setPassword(passwordResult);
    setisPasswordGenerated(true);
  };

  const createPassword = (characters: string, passwordLength: number) => {
    let password = '';
    for (let key = 0; key < passwordLength; key++) {
      const characterIndex = Math.floor(Math.random() * characters.length);
      password += characters.charAt(characterIndex);
    }
    return password;
  };

  const resetPassword = () => {
    setPassword('');
    setLowercase(false);
    setUppercase(false);
    setNumbers(false);
    setSymbols(false);
    setisPasswordGenerated(false);
  };

  return (
    <View>
      <Text>App</Text>
    </View>
  );
}

const styles = StyleSheet.create({});
