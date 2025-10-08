import { createContext, useState } from "react";
import runChat from "../config/gemini";


export const Context = createContext();

const ContextProvider = (props) => {

    const [input, setInput] = useState("");
    const [recentPrompt, setRecentPrompt] = useState("");
    const [prevPrompt, setPrevPrompt] = useState([]);
    const [showResult, setShowResult] = useState(false);
    const [loading, setLoading] = useState(false);
    const [resultData, setResultData] = useState("");

    const delayPara = (index, nextWord) => {
        setTimeout(() => {
            setResultData(prev=>prev+nextWord)
        }, 75*index);
    }
    
    const onSend = async (prompt) => {
        // console.log("onSend triggered with:", prompt);
        // if (!prompt) return;
        setResultData("")
        setLoading(true)
        setShowResult(true)
        setRecentPrompt(input)
        const response = await runChat(input)
        
        let responseArray = response.split("**");
        let newResponce;
        for (let i=0; i < responseArray.length; i++)
        {
            if(i==0 || i%2 == 0){
                newResponce += responseArray[i];
            }else{
                newResponce += "<b>"+responseArray[i]+"</b>";
            }
        }

        // const newResponce= response.split(/(\*\*.?\*\*|\*)/g);
        // let newResponceArray = newResponce.split(" ");
        // for(let i=0; i<newResponceArray.length; i++){
        //     const nextWord = newResponceArray[i];
        //     delayPara(i,nextWord+" ")
        // }

        setResultData(newResponce)
        setLoading(false)
        setInput("")
        // console.log(loading);
        
    }

    // onSend ("css full form")

    const contextValue = {
        prevPrompt,
        setPrevPrompt,
        onSend,
        setRecentPrompt,
        recentPrompt,
        showResult,
        loading,
        resultData,
        input,
        setInput
    }

    return(
        <Context.Provider value={contextValue}>
            {props.children}
        </Context.Provider>
    )
}

export default ContextProvider