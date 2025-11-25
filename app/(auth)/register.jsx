import { Keyboard, StyleSheet, Text, TextInput, View, TouchableWithoutFeedback } from 'react-native'
import React, { useState } from 'react'
import { Link } from 'expo-router'
import ThemeView from '../../components/ThemeView'
import ThemeText from '../../components/ThemeText';
import ThemeButton from '../../components/ThemeButton';
import ThemeInput from '../../components/ThemeInput';
import { useUser } from '../../hooks/useUser';


const register = () => {
  const [fullname, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMessage, setMessage] = useState("");

  const { user, register } = useUser();
   const handleSubmitLogin = async () => {
      try {
        await register(email, password,fullname, phone);
      } catch(error) {
        console.log("Register Error:", error.message)
      }
    }
  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
    <ThemeView safe={true} style={styles.container}>
      <ThemeText style={{fontSize: 26, marginBottom: 5, fontFamily: "PoppinsBold", color: "rgba(39, 1, 145, 1)"}}>Register Your Account</ThemeText>
      <ThemeText>Enter your details to proceed.</ThemeText>

      <ThemeInput 
      style={[
        styles.input,
        // errorMessage ? styles.error : null
      ]}
      placeholder="Full Name" 
      onChangeText={setFullName}
      value={fullname}
      />
      <ThemeInput 
      style={[
        styles.input,
        // errorMessage ? styles.error : null
      ]}
      placeholder="Phone Number" 
      keyboardType="number-pad"
      onChangeText={setPhone}
      value={phone}
      />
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
      <ThemeInput 
      placeholder="Confirm Password"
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
          Register
        </ThemeText>
      </ThemeButton>
      <ThemeText style={{marginTop: 20}}>If you have an account then <Link href="/login" style={{textDecorationLine: "underline"}}>Login</Link></ThemeText>
      <ThemeText>{errorMessage}</ThemeText>
    </ThemeView>
    </TouchableWithoutFeedback>
  )
}

export default register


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
    borderColor: "#f00"
  }
})