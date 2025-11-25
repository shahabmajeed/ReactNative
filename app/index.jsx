import { StyleSheet, Text, View,  Image } from 'react-native'
import React from 'react'
import { Link, router } from 'expo-router';
import ThemeView from '../components/ThemeView';
import ThemeText from '../components/ThemeText';
import ThemeButton from '../components/ThemeButton';

// Images Assets
import loginscreen from '../assets/image/loginscreen.png';
import logo from '../assets/image/logo.png';

const index = () => {
  const handleSubmitLogin = () => {
    router.push("/login");
  }
  const handleSubmitRegister = () => {
    router.push("/register");
  }
  return (
    <ThemeView safe={true} style={styles.container}>
      <Image source={logo} style={styles.img} />
      <ThemeText style={{color: "#030842", fontSize: 26, fontFamily: "PoppinsBold", marginBottom: 5, letterSpacing: -1 }}>Welcome! Let’s get started.</ThemeText>
      <ThemeText style={{color: "#030842", fontSize: 16}}>We’re glad to see you!</ThemeText>
      {/* <Text>Running your app</Text> */}
      {/* <Link href="/about">About Page</Link> */}

      <ThemeButton onPress={handleSubmitLogin} style={{marginTop: 30, width: "85%", alignItems: 'center'}}>
        <ThemeText style={{ color: "#ffffff", fontSize: 16}}>
          Login
        </ThemeText>
      </ThemeButton>
      <ThemeButton onPress={handleSubmitRegister} style={{marginTop: 0, width: "85%", alignItems: 'center', backgroundColor: "transparent", borderWidth: 1, borderColor: "#000"}}>
        <ThemeText style={{ color: "#000", fontSize: 16}}>
          Register
        </ThemeText>
      </ThemeButton>
      <ThemeText style={{ color: "#2e569b", marginTop: 10}}>
        Join us and stay connected
      </ThemeText>
    </ThemeView>
  )
}

export default index

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
    alignItems: 'center',
    justifyContent: "center",
    
  },
  img: {
    width: 250,
    height: 250,
    marginBottom: 40
  }

})