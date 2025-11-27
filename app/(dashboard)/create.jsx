import { Keyboard, StyleSheet, Text, TextInput, View, TouchableWithoutFeedback, ActivityIndicator } from 'react-native'
import React, { useState } from 'react'
import ThemeView from '../../components/ThemeView'
import ThemeText from '../../components/ThemeText'
import ThemeInput from '../../components/ThemeInput'
import ThemeButton from '../../components/ThemeButton'
import { useBlog } from '../../hooks/useBlog'
import { useRouter } from 'expo-router'

const createBlogs = () => {

    const [title, setTitle] = useState("");
    const [author, setAuthor] = useState("");
    const [description, setDescription] = useState("");
    const [loading, setLoading] = useState(false);

    const { createBlog } = useBlog()
    const router = useRouter()

    const handleSubmitBlogs = async () => {
        // console.log("SUbmitted")
        if(!title.trim() || !author.trim() || !description.trim()) return

        setLoading(true)

        await createBlog({ title, author, description})

        setTitle("")
        setAuthor("")
        setDescription("")

        router.replace("/main")

        setLoading(false)
    }

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
    <ThemeView safe={true} style={styles.card}>
        <ThemeText style={{fontSize: 26, marginBottom: 5, fontFamily: "PoppinsBold", color: "rgba(39, 1, 145, 1)"}}>Create a Blog</ThemeText>
        <ThemeText style={{marginBottom: 30}}>Enter the details.</ThemeText>

        <ThemeInput style={[styles.input]} placeholder="Title" onChangeText={setTitle} value={title} />
        <ThemeInput style={[styles.input]} placeholder="Author" onChangeText={setAuthor} value={author} />
        <ThemeInput style={[styles.multiline]} placeholder="Description" multiline={true} onChangeText={setDescription} value={description} />
        <ThemeButton onPress={handleSubmitBlogs} disabled={loading} style={{marginTop: 20, width: "85%", alignItems: 'center', }}>
            <ThemeText style={{ color: "#fff", fontSize: 16}}>
            {loading ? "Saving..." : "Submit"}
            </ThemeText>
        </ThemeButton>
    </ThemeView>
   </TouchableWithoutFeedback>
  )
}

export default createBlogs

const styles = StyleSheet.create({
    card: {
        backgroundColor: "#fff",
        padding: 20,
        width: "90%",
        margin: "auto",
        alignItems: "center",
        borderRadius: 10,
        boxShadow: "0 4px 6px #ccc"
    },
    input: {
        width: "85%",
        marginBottom: 10
    },
    multiline: {
         width: "85%",
        marginBottom: 10,
        height: 200
    }
})