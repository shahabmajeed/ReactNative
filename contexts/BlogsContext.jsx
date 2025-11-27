import { createContext, useEffect, useState } from "react";
import { client, database } from "../lib/appwrite";
import { Client, Databases, ID, Permission, Query, Role } from "react-native-appwrite";
import { useUser } from "../hooks/useUser";

const DATABASE_ID = "6926b4ee00254d09a2f2";
const TABLE_NAME = "blogs";

export const BlogsContext = createContext()

export function BlogsProvider({children}){
    const [blogs, setBlogs] = useState([])
    const { user } = useUser()

    async function fetchBlogs() {
        try {
            const response = await database.listDocuments(
                 DATABASE_ID,
                 TABLE_NAME,
                [
                    Query.equal('UserID', user.$id)
                ]
            )

            setBlogs(response.documents)
            // console.log(response.documents);
            
            
        } catch (error) {
            console.log("fetchblog: ", error.message)
        }
    }
    async function fetchBlogsByID(id) {
        try {

            const response = await database.getDocument(
                DATABASE_ID, TABLE_NAME, id
            )
            return response
            
        } catch (error) {
            console.log("fetchBlogsByID: ",error.message)
        }
    }
    async function createBlog(data) {
        try {
            const newBlog = await database.createDocument(
                DATABASE_ID, TABLE_NAME, ID.unique(),
                {
                    Title: data.Title ?? data.title ?? '',
                    Author: data.Author ?? data.author ?? '',
                    Post: data.Description ?? data.description ?? '',
                    UserID: user.$id },
                [
                    Permission.read(Role.user(user.$id)),
                    Permission.update(Role.user(user.$id)),
                    Permission.delete(Role.user(user.$id)),
                ]
            )
            
        } catch (error) {
            console.log("createBlog: ",error.message)
        }
    }
    async function deleteBlog(id) {
        try {

            await database.deleteDocument(
                DATABASE_ID, TABLE_NAME, id
            )
            
        } catch (error) {
            console.log("deleteBlog: ",error.message)
        }
    }

    useEffect(() => {
        let unsubscribe 
        const channel = `databases.${DATABASE_ID}.collections.${TABLE_NAME}.documents`
        

        if(user) {
            fetchBlogs()

            unsubscribe = client.subscribe(channel, (response) => {
                const { payload, events } = response

                if(events[0].includes('create')){
                    setBlogs((prevBlogs) => [...prevBlogs, payload])
                }

                if(events[0].includes('delete')){
                    setBlogs((prevBlogs) => prevBlogs.filter((blog) => blog.$id !== payload.$id ))
                }
            })
        } else {
            setBlogs([])
        }

        return () => {
            if(unsubscribe) unsubscribe()
        }

    }, [user])

    return (
        <BlogsContext.Provider value={{blogs, fetchBlogs, fetchBlogsByID, createBlog, deleteBlog}}>
            {children}
        </BlogsContext.Provider>
    )
}