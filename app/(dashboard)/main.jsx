import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import ThemeView from '../../components/ThemeView'

const main = () => {
  return (
    <ThemeView safe={true}>
      <Text>Homepage</Text>
    </ThemeView>
  )
}

export default main

const styles = StyleSheet.create({})