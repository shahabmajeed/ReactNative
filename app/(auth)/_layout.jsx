import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { Stack } from 'expo-router'
import { StatusBar } from 'expo-status-bar'
import { useUser } from '../../hooks/useUser'
import GuestOnly from '../../components/auth/GuestOnly'


const _layout = () => {

  const {user} = useUser()
  console.log("layout (Auth): User",user)
  return (
    <GuestOnly>

    <StatusBar style="light" backgroundColor="#000" />
    <Stack screenOptions={{
      headerStyle: {backgroundColor: "#2e569b"},
      headerTintColor: "#fff",
      headerBackButtonDisplayMode: "generic"
    }} />
    </GuestOnly>
  )
}

export default _layout

const styles = StyleSheet.create({
    container: {
    flex: 1,
    backgroundColor: 'white',
  }
})