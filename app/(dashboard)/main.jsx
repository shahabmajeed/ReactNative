import { StyleSheet, Text, View, FlatList, Pressable } from 'react-native'
import React from 'react'
import ThemeView from '../../components/ThemeView'
import ThemeText from '../../components/ThemeText'
import { useBlog } from '../../hooks/useBlog'
import { Ionicons } from '@expo/vector-icons'
import { useRouter } from 'expo-router'

const main = () => {

   const { blogs } = useBlog()
   const router = useRouter()

   console.log("Main.jsx: ",blogs)
  return (
    <ThemeView style={{backgroundColor: "#fff"}}>
      <FlatList data={blogs} 
      keyExtractor={(item) => item.$id} 
      contentContainerStyle={styles.list} 
      renderItem={({item})=>(
        <Pressable onPress={() => router.push(`/blogs/${item.$id}`)} style={styles.card}>
          <View>
            <ThemeText style={styles.title}>
              {item.Title}
            </ThemeText>
            <ThemeText style={styles.author}>
              {item.Author}
            </ThemeText>
          </View>
          <Ionicons name='chevron-forward-outline' size={18} color="#2e569b" ></Ionicons>
        </Pressable>
      )} />
    </ThemeView>
  )
}

export default main

const styles = StyleSheet.create({
  list: {
  },
  card: {
    backgroundColor: "#ffffffff",
    padding: 15,
    paddingVertical: 20,
    borderBottomWidth: 1,
    borderBottomColor: "#dadadaff",
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between"
  },
  title: {
    fontSize: 20,
    fontWeight: "500",
    color: "#2e569b",
    fontFamily: "Poppinsbold"
  },
  author: {
    fontSize: 14,
    color: "#b1b1b1ff",
    marginTop: 3,
    fontFamily: "Poppinsbold",
    fontWeight: "300",
    letterSpacing: -1
  }
})