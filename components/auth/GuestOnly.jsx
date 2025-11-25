import { useRouter } from "expo-router";
import { useUser } from "../../hooks/useUser";
import { useEffect } from "react";
import { ActivityIndicator, Text } from "react-native";

const GuestOnly = ({children}) => {
    const {user, authChecked } = useUser()
    const router = useRouter()

    useEffect(() => {
        if(authChecked && user !== null){
            router.replace('/main')
        }
    },[user, authChecked])

    if(!authChecked || user){
        return (
            <ActivityIndicator size="large" color="#000"/>
        )
    }

    return children
}

export default GuestOnly