import * as Yup from 'yup';
import {
  Button,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import React, { useState } from 'react';
import { Formik } from 'formik';
import BouncyCheckbox from 'react-native-bouncy-checkbox';
import { SafeAreaView } from 'react-native-safe-area-context';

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
    const symbolCharacters = '!@#$%^&*()_+-=[]{}|;:<>,./?';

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
    setLowercase(true);
    setUppercase(false);
    setNumbers(false);
    setSymbols(false);
    setisPasswordGenerated(false);
  };

  return (
    <ScrollView
      keyboardShouldPersistTaps="handled"
      contentContainerStyle={{ flexGrow: 1 }}
    >
      <SafeAreaView style={styles.container}>
        <View style={styles.formContainer}>
          <Text style={styles.title}>Password Generator</Text>
          <Formik
            initialValues={{ passwordLength: '' }}
            validationSchema={PasswordSchema}
            onSubmit={values => {
              console.log(values);
              generatePasswordString(+values.passwordLength);
            }}
          >
            {({
              handleChange,
              handleSubmit,
              values,
              errors,
              touched,
              isValid,
              handleReset,
            }) => (
              <>
                <View style={styles.inputWrapper}>
                  <View style={styles.inputColumn}>
                    <Text style={styles.heading}>Password Length</Text>
                    {touched.passwordLength && errors.passwordLength && (
                      <Text style={styles.errorText}>
                        {errors.passwordLength}
                      </Text>
                    )}
                  </View>
                  <TextInput
                    style={styles.inputStyle}
                    value={values.passwordLength}
                    onChangeText={handleChange('passwordLength')}
                    placeholder="e.g: 8"
                    placeholderTextColor={'rgba(255,255,255,0.78)'}
                    keyboardType="numeric"
                  />
                </View>
                <View style={styles.inputWrapper}>
                  <View style={{ flexDirection: 'row', gap: 8, alignItems: 'center' }}>
                    <Text style={{ backgroundColor: '#6FD8BE', paddingVertical: 4, paddingHorizontal: 8, borderRadius: 8, fontWeight: '500', fontSize: 12 }}>abc</Text>
                    <Text style={styles.heading}>Lowercase</Text>
                  </View>
                  <BouncyCheckbox
                    useBuiltInState={false}
                    isChecked={lowercase}
                    onPress={() => setLowercase(!lowercase)}
                    fillColor="#6FD8BE"
                  />
                </View>
                <View style={styles.inputWrapper}>
                  <View style={{ flexDirection: 'row', gap: 8, alignItems: 'center' }}>
                    <Text style={{ backgroundColor: '#7FC8F8', paddingVertical: 4, paddingHorizontal: 8, borderRadius: 8, fontWeight: '500', fontSize: 12 }}>ABC</Text>
                    <Text style={styles.heading}>Uppercase</Text>
                  </View>
                  <BouncyCheckbox
                    useBuiltInState={false}
                    isChecked={uppercase}
                    onPress={() => setUppercase(!uppercase)}
                    fillColor="#7FC8F8"
                  />
                </View>
                <View style={styles.inputWrapper}>
                  <View style={{ flexDirection: 'row', gap: 8, alignItems: 'center' }}>
                    <Text style={{ backgroundColor: '#FFD97D', paddingVertical: 4, paddingHorizontal: 8, borderRadius: 8, fontWeight: '500', fontSize: 12 }}>123</Text>
                    <Text style={styles.heading}>Numbers</Text>
                  </View>
                  <BouncyCheckbox
                    useBuiltInState={false}
                    isChecked={numbers}
                    onPress={() => setNumbers(!numbers)}
                    fillColor="#FFD97D"
                  />
                </View>
                <View style={styles.inputWrapper}>
                  <View style={{ flexDirection: 'row', gap: 8, alignItems: 'center' }}>
                    <Text style={{ backgroundColor: '#FF8FA3', paddingVertical: 4, paddingHorizontal: 8, borderRadius: 8, fontWeight: '500', fontSize: 12 }}>!@#</Text>
                    <Text style={styles.heading}>Symbols</Text>
                  </View>
                  <BouncyCheckbox
                    useBuiltInState={false}
                    isChecked={symbols}
                    onPress={() => setSymbols(!symbols)}
                    fillColor="#FF8FA3"
                  />
                </View>

                <View style={styles.formActions}>
                  <TouchableOpacity
                    disabled={!isValid}
                    style={styles.primaryButton}
                    onPress={handleSubmit}
                  >
                    <Text style={styles.primaryButtonText}>Generate 🎲</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={styles.secondaryButton}
                    onPress={() => {
                      handleReset();
                      resetPassword();
                    }}
                  >
                    <Text style={styles.secondaryButtonText}>Reset 🔄</Text>
                  </TouchableOpacity>
                </View>
              </>
            )}
          </Formik>
        </View>
        {isPasswordGenerated ? (
          <View style={[styles.card, styles.cardElevated]}>
            <Text style={styles.subTitle}>Your Password 🔐</Text>
            <Text style={styles.description}>Long Press to Copy</Text>
            <Text selectable style={styles.generatedPassword}>
              {password}
            </Text>
          </View>
        ) : null}
      </SafeAreaView>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#8E7CC3',
  },
  formContainer: {
    margin: 12,
    marginTop: 20,
    padding: 16,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 25,
  },
  title: {
    fontSize: 32,
    fontWeight: '600',
    marginBottom: 16,
    color: '#ffffff',
  },
  subTitle: {
    fontSize: 26,
    fontWeight: '600',
    marginBottom: 4,
    color: '#4A3F6B',
  },
  description: {
    color: '#758283',
    marginBottom: 8,
  },
  heading: {
    fontSize: 15,
    color: '#ffffff',
    fontWeight: '500',
  },
  inputWrapper: {
    marginBottom: 15,
    justifyContent: 'space-between',
    flexDirection: 'row',
  },
  formActions: {
    flexDirection: 'row',
    justifyContent: 'center',
  },
  inputColumn: {
    flexDirection: 'column',
  },
  inputStyle: {
    padding: 8,
    width: '30%',
    borderWidth: 1,
    borderRadius: 4,
    borderColor: '#ffffff',
    color: '#ffffff',
    fontWeight: '500',
  },
  errorText: {
    fontSize: 12,
    color: '#FFD3D8',
  },
  primaryButton: {
    width: 120,
    padding: 12,
    borderRadius: 50,
    marginHorizontal: 8,
    backgroundColor: '#FF8FA3',
  },
  primaryButtonText: {
    color: '#fff',
    textAlign: 'center',
    fontWeight: '700',
  },
  secondaryButton: {
    width: 120,
    padding: 12,
    borderRadius: 50,
    marginHorizontal: 8,
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderColor: '#CAD5E2',
    borderWidth: 2,
    justifyContent: 'center',
  },
  secondaryButtonText: {
    textAlign: 'center',
    fontWeight: '700',
    color: '#fff',
  },
  card: {
    padding: 16,
    borderRadius: 25,
    marginHorizontal: 16,
  },
  cardElevated: {
    backgroundColor: '#ffffff',
    elevation: 1,
    shadowOffset: {
      width: 1,
      height: 1,
    },
    shadowColor: '#333',
    shadowOpacity: 0.2,
    shadowRadius: 2,
  },
  generatedPassword: {
    fontSize: 28,
    textAlign: 'center',
    marginBottom: 12,
    color: '#4A3F6B',
    fontWeight: '700',
  },
});
