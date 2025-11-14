import './App.css'
import React from 'react'

function App() {        //If it returns jsx then it is compenent otherwise it is function and First letter start with capital letter
  let msg = "This is jsx expresion";
  let lang = ["C","C++","Java"];
  let langs = [
    {id: 1, lang1: "C", book: "Programming in C"},
    {id: 2, lang1: "C++"},
    {id: 3, lang1: "Java"},
    {id: 4, lang1: "Javascript"}
  ];
  return (
    <>
    <h1>First react webpage</h1>
    <h1>{`This is string littress ${msg}`}</h1> 
    <div id = "list">
    {langs.map((obj) => (<li key={obj.id}>
      {obj.book?`lang: ${obj.lang1} and Book: ${obj.book}`:`lang: ${obj.lang1}`}
    </li>))}
    {lang.map((item,index)=>(<li key ={index}>{item}</li>))}
    </div>
    <h1>Second line</h1>
    </>
  );
  
}

export default App      // If it is default then we can 'import App' but not default then 'import {App}' and One file will have only one default

// We can change default by our requirement
