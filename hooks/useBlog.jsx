import { useContext } from "react";
import { BlogsContext } from "../contexts/BlogsContext";

export function useBlog(){
    const context = useContext(BlogsContext);

    if(!context){
        throw new Error("useBlog Error");
    }

    return context
}