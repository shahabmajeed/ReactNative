import { StyleSheet, Text, View } from 'react-native'
import React from 'react'

const ThemeError = ({style, ...props}) => {
  return (
    <Text style={[style, styles.error]}{...props} />
  )
}

export default ThemeError

const styles = StyleSheet.create({
    error:{
        color: "rgba(253, 3, 3, 1)",
        marginTop: 30,
        backgroundColor: "rgba(255, 221, 221, 1)",
        padding: 10,
        width: "85%",
        justifyContent: "center",
        borderRadius: 5,
        textAlign: "center"
    }
})