import { StyleSheet, Text, View } from 'react-native'
import React from 'react'

const ThemeView = ({style, ...props}) => {
  return (
    <Text style={[styles.text, style]}{...props} />
  )
}

export default ThemeView

const styles = StyleSheet.create({
    text: {
        color: "#000",
        fontSize: 14,
        fontFamily: "Poppins",
        letterSpacing: -0.5,
        includeFontPadding: true,
        paddingHorizontal: 10
    }
})