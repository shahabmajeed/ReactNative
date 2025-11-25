import { Keyboard, StyleSheet, Text, TextInput, View, TouchableWithoutFeedback, ActivityIndicator } from 'react-native'
import React, { useState } from 'react'
import { Link } from 'expo-router'
import ThemeView from '../../components/ThemeView'
import ThemeText from '../../components/ThemeText';
import ThemeButton from '../../components/ThemeButton';
import ThemeInput from '../../components/ThemeInput';
import { useUser } from '../../hooks/useUser';
import ThemeError from '../../components/ThemeError';

const login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMessage, setError] = useState(null);

  const { user, login } = useUser();

   const handleSubmitLogin = async () => {
      setError(null)
      try {
        await login(email, password);
      } catch(error) {
        // console.log("Register Error:", error.message)
        setError(error.message)
      }
    }
  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
    <ThemeView safe={true} style={styles.container}>
      <ThemeText style={{fontSize: 26, marginBottom: 5, fontFamily: "PoppinsBold", color: "rgba(39, 1, 145, 1)"}}>Account Login</ThemeText>
      <ThemeText>Enter your credentials to proceed.</ThemeText>

      <ThemeInput 
      style={[
        styles.input,
        // errorMessage ? styles.error : null
      ]}
      placeholder="Email" 
      keyboardType="email-address"
      onChangeText={setEmail}
      value={email}
      />
      <ThemeInput 
      placeholder="Password"
      style={[
        styles.input,
        // errorMessage ? styles.error : null
      ]}
      onChangeText={setPassword}
      value={password}
      secureTextEntry
       />
      <ThemeButton onPress={handleSubmitLogin} style={{marginTop: 20, width: "85%", alignItems: 'center', }}>
        <ThemeText style={{ color: "#fff", fontSize: 16}}>
          Submit
        </ThemeText>
      </ThemeButton>
      <ThemeText>If you dont have an account then <Link href="/register" style={{textDecorationLine: "underline"}}>Sign Up</Link></ThemeText>
      {errorMessage && <ThemeError>{errorMessage}</ThemeError>}
    </ThemeView>

    </TouchableWithoutFeedback>
  )
}

export default login

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
    alignItems: 'center',
  },
  input: {
    marginTop: 20, 
    width: "85%",
    borderColor: "#2e569b"
  },
  error: {
    borderColor: "#f00",
    textDecorationLine: "underline"
  }
})