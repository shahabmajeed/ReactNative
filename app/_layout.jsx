import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { Stack } from 'expo-router'
import { StatusBar } from 'expo-status-bar'
import { useFonts } from "expo-font";
import { UserProvider } from '../contexts/UserContext';
import { BlogsProvider } from '../contexts/BlogsContext';


const _layout = () => {
  const [loaded] = useFonts({
    Edu: require("../assets/fonts/Edu/EduNSWACTCursive-Regular.ttf"),
    Poppins: require("../assets/fonts/Lato/Lato-Regular.ttf"),
    PoppinsBold: require("../assets/fonts/Lato/Lato-Bold.ttf"),
  });
  return (
    <UserProvider>
      <BlogsProvider>
        <StatusBar style="auto" backgroundColor="#000" />
        <Stack screenOptions={{
            headerStyle: {backgroundColor: "#2e569b"},
            headerTintColor: "#fff",
            headerBackButtonDisplayMode: "generic"
        }}>
            <Stack.Screen name='index' options={{title: 'Home', headerShown: false}}/>
            <Stack.Screen name='(auth)' options={{headerShown: false }}/>
            <Stack.Screen name='(dashboard)' options={{headerShown: false }}/>
            <Stack.Screen name='about' options={{title: 'About Us'}}/>
        </Stack>
      </BlogsProvider>
    </UserProvider>
  )
}

export default _layout

const styles = StyleSheet.create({
    container: {
    flex: 1,
    backgroundColor: 'white'
  }
})