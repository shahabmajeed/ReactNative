import { StyleSheet, Text, View } from 'react-native'
import React, { useEffect, useState } from 'react'
import { useRouter, useLocalSearchParams } from 'expo-router'
import { useBlog } from '../../../hooks/useBlog'
import ThemeView from '../../../components/ThemeView'
import ThemeText from '../../../components/ThemeText'
import ThemeButton from '../../../components/ThemeButton'

const singleBlog = () => {

    const [blog, setBlog] = useState(null)

    const { id } = useLocalSearchParams()
    const { fetchBlogsByID, deleteBlog } = useBlog()
    const router = useRouter();

    const handleDelete = async () => {
        await deleteBlog(id)
        setBlog(null)
        router.replace("/main")
    }

    useEffect(() => {
        async function loadBlog() {
            const blogData = await fetchBlogsByID(id)
            setBlog(blogData)
        }

        loadBlog()

        console.log(blog)
        
    }, [id])

    if(!blog){
        return(
            <ThemeView>
                <Text>
                    loading...
                </Text>
            </ThemeView>
        )
    }

  return (
    <ThemeView>
        <ThemeText style={styles.title}>{blog.Title}</ThemeText>
        <ThemeText style={styles.author}>{blog.Author}</ThemeText>
        <ThemeText style={styles.content}>{blog.Post}</ThemeText>
        <ThemeButton onPress={handleDelete} style={styles.btn}>
            <Text style={{color: "#fff", textAlign: "center"}}>
                Delete Blog
            </Text>
        </ThemeButton>
    </ThemeView>
  )
}

export default singleBlog

const styles = StyleSheet.create({
    btn: {
        width: 180,
        marginTop: 30,
        margin: "auto"
    },
    title: {
        fontSize: 20,
        fontFamily: "PoppinsBold",
        paddingTop: 10,

    },
    author: {
        marginTop: 5,
        color: "#999",
    },
    content: {
        borderTopColor: "#999999",
        borderTopWidth: 1,
        padding: 20,
        marginTop: 10
    }
})