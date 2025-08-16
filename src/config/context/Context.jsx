// // // import { createContext } from "react";
// // // import runChat from "../gemini";

// // // export const Context = createContext();

// // // const ContextProvider = (props) => {

// // //     const onSent = async (prompt) => {
// // //        await runChat(prompt);
// // //     }
// // //     onSent("what is react js")
// // //     return(
// // //         <Context.Provider value={contextValue}>
// // //             {props.children}
// // //         </Context.Provider>
// // //     )
// // // }


// // // export default ContextProvider

// // import { createContext, useState } from "react";
// // import runChat from "../gemini";

// // export const Context = createContext();

// // const ContextProvider = (props) => {
// //   const [prompt, setPrompt] = useState("");
// //   const [resultData, setResultData] = useState("");
// //   const [input,setInput] = useState("");
// //   const [recentPrompt,setRecentPrompt] = useState("");
// //   const [previousPrompt,setpreviousPrompt] = useState([]);
// //   const [showResult,setShowResult] = useState(false);
// //   const [loading,setLoading] = useState("");



// //   const onSent = async (prompt) => {
// //     const response = await runChat(input);
// //     setResultData("");
// //     setLoading(true);
// //     setShowResult(true)
// //     setResultData(response)
// //     setLoading(false);
// //     setInput("")
// //   };

// //   onSent("what is react js");

// //   const contextValue = {
// //     prompt,
// //     setPrompt,
// //     resultData,
// //     onSent,
// //     previousPrompt,
// //     setpreviousPrompt,
// //     setRecentPrompt,
// //     recentPrompt,
// //     showResult,
// //     loading,
// //     input,
// //     setInput
    
// //   };

// //   return (
// //     <Context.Provider value={contextValue}>
// //       {props.children} 
// //     </Context.Provider>
// //   );
// // };

// // export default ContextProvider;
// import { createContext, useState, useEffect } from "react";
// import runChat from "../gemini";

// export const Context = createContext();

// const ContextProvider = (props) => {
//   const [prompt, setPrompt] = useState("");
//   const [resultData, setResultData] = useState("");
//   const [input, setInput] = useState("");
//   const [recentPrompt, setRecentPrompt] = useState("");
//   const [previousPrompt, setPreviousPrompt] = useState([]);
//   const [showResult, setShowResult] = useState(false);
//   const [loading, setLoading] = useState(false);

//   const delayPara = (index,nex) => {
//     setTimeout(function (){
//       setResultData(prev=>prev+nextWord)
//     },75*index)
//   }


//   const onSent = async (prompt) => {
//     if (!prompt.trim()) return;

//     setLoading(true);
//     setShowResult(true);
//     setResultData(""); 
//     setPreviousPrompt(prev => [...prev, input]);
//     setRecentPrompt(input)
//     const response = await runChat(prompt);
//     let responseArray = response.split("**");
//     let newResponse = "" ;
//     for(let i=0 ; i<responseArray.length; i++)
//     {
//         if (i == 0 || i%2 !== 1){
//           newResponse += responseArray[i];
//         }
//         else{
//           newResponse += "<b>" +responseArray[i]+ "</b>"; 
//         }
//     }
//     let newResponse2 = newResponse.split("*").join("</br>")
//     let newresponseArray = newResponse2.split("");
//     for(let i=0; i < newresponseArray.length; i++)
//     {
//         const nextWord = newresponseArray[i];
//         delayPara(i,nextWord+"")
//     }
//     setResultData(newResponse2);
//     setLoading(false);
//     setInput("");
//     setRecentPrompt(prompt);
//     setPreviousPrompt(prev => [...prev, prompt]);
    
//   };

//   useEffect(() => {
//     onSent("what is React JS?");
//   }, []);

//    useEffect(() => {
//     setShowResult(false);
//   }, []);


//   const contextValue = {
//     prompt,
//     setPrompt,
//     resultData,
//     onSent,
//     previousPrompt,
//     setPreviousPrompt,
//     setRecentPrompt,
//     recentPrompt,
//     showResult,
//     loading,
//     input,
//     setInput,
//   };

//   return (
//     <Context.Provider value={contextValue}>
//       {props.children}
//     </Context.Provider>
//   );
// };

// export default ContextProvider;

import { createContext, useState, useEffect } from "react";
import runChat from "../gemini"; // Make sure this is your Gemini API function

export const Context = createContext();

const ContextProvider = (props) => {
  const [prompt, setPrompt] = useState("");
  const [resultData, setResultData] = useState("");
  const [input, setInput] = useState("");
  const [recentPrompt, setRecentPrompt] = useState("");
  const [previousPrompts, setPreviousPrompts] = useState([]); // ✅ renamed for clarity
  const [showResult, setShowResult] = useState(false);
  const [loading, setLoading] = useState(false);

  const delayPara = (index, next) => {
    setTimeout(() => {
      setResultData((prev) => prev + next);
    }, 75 * index);
  };

//  const onSent = async (prompt) => {
//   if (!prompt.trim()) return;

//   setLoading(true);
//   setShowResult(true);
//   setResultData("");

//   setRecentPrompt(prompt);
//   setPreviousPrompts((prev) => [...prev, prompt]);

//   const response = await runChat(prompt);

//   // Formatting the Gemini response
//   let responseArray = response.split("**");
//   let formattedResponse = "";

//   for (let i = 0; i < responseArray.length; i++) {
//     if (i === 0 || i % 2 !== 1) {
//       formattedResponse += responseArray[i];
//     } else {
//       formattedResponse += "<b>" + responseArray[i] + "</b>";
//     }
//   }

//   formattedResponse = formattedResponse.split("*").join("</br>");

//   const responseChars = formattedResponse.split("");
//   responseChars.forEach((char, index) => delayPara(index, char));

//   setResultData(formattedResponse);
//   setLoading(false);
//   setInput("");
// };

const onSent = async (prompt) => {
  if (!prompt.trim()) return;

  setLoading(true);
  setShowResult(true);
  setResultData("");
  setRecentPrompt(prompt);
  setPreviousPrompts((prev) => [...prev, prompt]);

  const response = await runChat(prompt);

  // Format response: bold **text** and line breaks *
  let formattedResponse = response
    .replace(/\*\*(.*?)\*\*/g, "<b>$1</b>")
    .replace(/\*/g, "<br/>");

  // Animate character-by-character display
  const responseChars = formattedResponse.split("");
  responseChars.forEach((char, index) => delayPara(index, char));

  // Remove if using animation:
  // setResultData(formattedResponse);

  setLoading(false);
  setInput("");
};

  useEffect(() => {
    onSent("What is React JS?");
  }, []);

  useEffect(() => {
    setShowResult(false);
  }, []);

  const contextValue = {
    prompt,
    setPrompt,
    resultData,
    onSent,
    previousPrompts,
    setPreviousPrompts,
    recentPrompt,
    setRecentPrompt,
    showResult,
    loading,
    input,
    setInput,
  };

  return (
    <Context.Provider value={contextValue}>
      {props.children}
    </Context.Provider>
  );
};

export default ContextProvider;
