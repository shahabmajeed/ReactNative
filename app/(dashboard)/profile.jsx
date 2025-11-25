import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { useUser } from '../../hooks/useUser'
import ThemeView from '../../components/ThemeView'

const profile = () => {
    const {user} = useUser()
  return (
    <ThemeView safe={true}>
      <Text>{user.email}</Text>
    </ThemeView>
  )
}

export default profile

const styles = StyleSheet.create({})