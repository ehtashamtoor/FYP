import React, { useState, useEffect } from 'react'
import styles from './UpperLower.module.css'

import { ToolDesc } from './ToolDesc';

import Tippy from '@tippyjs/react';
import 'tippy.js/dist/tippy.css';

import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

export const UpperLower = () => {

    let [textareaVal, setTextareaVal] = useState("");
    let [placeholderText, setplaceholderText] = useState("Type or Paste your text here to change text case");
    let [isPlaceholderOn, setisPlaceholderOn] = useState(true);

    let [CharCount, setCharCount] = useState(0)
    let [WordCount, setWordCount] = useState(0)

    let [toggleActive, settoggleActive] = useState(false)
    let [sentenceActive, setsentenceActive] = useState(false)
    let [lowerActive, setlowerActive] = useState(false)
    let [upperActive, setupperActive] = useState(false)
    let [CapActive, setCapActive] = useState(false)
    let [alternateActive, setalternateActive] = useState(false)

    let [isCopy, setisCopy] = useState(false);
    let [isClear, setisClear] = useState(false);

    const getWordCount = (textareaVal) => {
        let word = textareaVal.split(" ");
        if (textareaVal === "") {
            setWordCount(0)
        } else {
            setWordCount(word.length);
        }
    }
    const toggleCase = (textareaVal) => {
        let text = "";
        for (let i = 0; i < textareaVal.length; i++) {
            if (textareaVal[i].toUpperCase() === textareaVal[i]) {
                text += textareaVal[i].toLowerCase()
            } else {
                text += textareaVal[i].toUpperCase()
            }
        }

        if (isPlaceholderOn) {
            setplaceholderText(text);
        } else {
            setTextareaVal(text);
            setplaceholderText("Type or Paste your text here to change text case");
        }

        settoggleActive(true);
        setsentenceActive(false);
        setlowerActive(false);
        setupperActive(false);
        setCapActive(false);
        setalternateActive(false);
    }

    const makeSenCase = (text) => {

        let sentences = text.toLowerCase().split('. ');

        sentences = sentences.map(sentence => {
            const firstLetter = sentence.charAt(0).toUpperCase();
            const restOfSentence = sentence.slice(1);
            return firstLetter + restOfSentence;
        }).join('. ');

        if (isPlaceholderOn) {
            setplaceholderText(sentences);
        } else {
            // setisPlaceholderOn(false);
            setTextareaVal(sentences);
            setplaceholderText("Type or Paste your text here to change text case");
        }

        settoggleActive(false);
        setsentenceActive(true);
        setlowerActive(false);
        setupperActive(false);
        setCapActive(false);
        setalternateActive(false);
    }

    const makeUpper = (textareaVal) => {

        if (isPlaceholderOn) {
            let text = placeholderText;
            if (text.toLowerCase() === text) {
                setplaceholderText(text.toUpperCase())
            }
            else {
                setplaceholderText(text.toUpperCase())
            }
        } else {
            if (textareaVal.toLowerCase() === textareaVal) {
                setTextareaVal(textareaVal.toUpperCase())
            }
            else {
                setTextareaVal(textareaVal.toUpperCase())
            }
            // setisPlaceholderOn(false);
            setplaceholderText("Type or Paste your text here to change text case");
        }

        settoggleActive(false);
        setsentenceActive(false);
        setlowerActive(false);
        setupperActive(true);
        setCapActive(false);
        setalternateActive(false);
    }
    const makeLower = (textareaVal) => {

        if (isPlaceholderOn) {
            let text = placeholderText;
            if (text.toUpperCase() === text) {
                setplaceholderText(text.toLowerCase())
            }
            else {
                setplaceholderText(text.toLowerCase())
            }
        } else {
            if (textareaVal.toUpperCase() === textareaVal) {
                setTextareaVal(textareaVal.toLowerCase())
            }
            else {
                setTextareaVal(textareaVal.toLowerCase())
            }
            // setisPlaceholderOn(false);
            setplaceholderText("Type or Paste your text here to change text case");
        }

        settoggleActive(false);
        setsentenceActive(false);
        setlowerActive(true);
        setupperActive(false);
        setCapActive(false);
        setalternateActive(false);
    }

    const CapitalizeWord = (text) => {
        text = text.toLowerCase().split(' ').map((word) => {
            return (word.charAt(0).toUpperCase() + word.slice(1));
        }).join(' ');


        if (isPlaceholderOn) {
            setplaceholderText(text);
        } else {
            // setisPlaceholderOn(false);
            setTextareaVal(text);
            setplaceholderText("Type or Paste your text here to change text case");
        }

        settoggleActive(false);
        setsentenceActive(false);
        setlowerActive(false);
        setupperActive(false);
        setCapActive(true);
        setalternateActive(false);
    }

    const alternateCase = (text) => {
        let newText = "";
        for (let i = 0; i < text.length; i++) {
            if (i % 2 === 0) {
                newText += text[i].toLowerCase();
            } else {
                newText += text[i].toUpperCase();
            }
        }

        if (isPlaceholderOn) {
            setplaceholderText(newText);
        } else {
            // setisPlaceholderOn(false);
            setTextareaVal(newText);
            setplaceholderText("Type or Paste your text here to change text case");
        }

        settoggleActive(false);
        setsentenceActive(false);
        setlowerActive(false);
        setupperActive(false);
        setCapActive(false);
        setalternateActive(true);
    }

    const DownloadtxtFile = (text, e) => {
        const BlobObj = new Blob([text], { type: "text/plain" });

        const downloadURL = window.URL.createObjectURL(BlobObj);

        e.currentTarget.download = "Change Text Case";
        e.currentTarget.href = downloadURL;
    }

    const handleCopy = (text) => {
        copyTextToClipboard(text)
            .then(() => {
                setisCopy(true);
                setTimeout(() => {
                    setisCopy(false)
                }, 1500);
            })
            .catch((err) => {
                console.log(err)
            })
    }

    async function copyTextToClipboard(text) {
        if ('clipboard' in navigator) {
            return await navigator.clipboard.writeText(text);
        } else {
            return document.execCommand('copy', true, text);
        }
    }

    useEffect(() => {
        window.scrollTo(0, 0)
    }, []);

    return (
        <>
            <ToastContainer />
            <div className={`col-md-9 col-12 mt-2 m-2 ${styles.toolWrapper}`}>
                <div className={`col-12 p-2 ${styles.Heading} text-center`}>
                    <h4>
                        CHANGE TEXT CASE
                    </h4>
                </div>

                <div className={`col-12 text-center ${styles.ToolMain}`}>
                    <p>
                        Change Text Case is a handy web application that enables you to change the text case of any given text. Simply copy and paste the text into the text area below and click the required text case.
                    </p>

                    <form action="">

                        <div className={`form-outline m-auto ${styles.textarea}`}>
                            <textarea className={`form-control ${styles.text}`} rows="12" cols="50" placeholder={placeholderText}
                                value={textareaVal}
                                onChange={(e) => {
                                    setTextareaVal(e.target.value);
                                    setCharCount(e.target.value.length);
                                    getWordCount(e.target.value);
                                }}>
                            </textarea>
                        </div>
                    </form>

                    <div className={`d-flex justify-content-end ${styles.btnsWrapper}`}>
                        <div className='d-flex align-items-center'>
                            <Tippy content="Download">
                                <a onClick={(e) => {
                                    if (textareaVal === "") {
                                        toast("No content found to download file", {
                                            style: { background: "#EA5050", color: "white", height: "40px" },
                                            hideProgressBar: true,
                                            closeOnClick: true,
                                            pauseOnHover: true,
                                            type: "warning"
                                        })
                                    } else {
                                        DownloadtxtFile(textareaVal, e);
                                    }
                                }}>
                                    <button className={styles.copyDownBtn}></button>
                                </a>
                            </Tippy>

                            <Tippy content={isCopy ? "Copied" : "Copy to Clipboard"} hideOnClick={false}>
                                <button className={styles.copyAllBtn} onClick={() => {
                                    if (textareaVal === "") {
                                        toast("No content found to copy", {
                                            style: { background: "#EA5050", color: "white", height: "40px" },
                                            hideProgressBar: true,
                                            closeOnClick: true,
                                            pauseOnHover: true,
                                            type: "warning"
                                        })
                                    } else {
                                        handleCopy(textareaVal);
                                    }
                                }}></button>
                            </Tippy>

                            <button className='border-0' onClick={() => {
                                setisClear(true);
                                setTimeout(() => {
                                    setisClear(false);
                                }, 1500);
                                setTextareaVal("");
                                setplaceholderText("TYPE OR PASTE YOUR TEXT HERE TO CHANGE TEXT CASE");
                                setCharCount(0);
                                setWordCount(0)
                            }}>
                                <Tippy content={isClear ? "Cleared" : "Clear?"} hideOnClick={false}>
                                    <img src="https://smallseotools.com/webimages/clear_txt.svg" alt="clearAll" />
                                </Tippy>
                            </button>
                        </div>
                    </div>
                </div>

                <div className={`row ${styles.WordInfoBox}`}>
                    <div>
                        <span>Character Count: {CharCount}</span>
                    </div>
                    <div>
                        <span>Word Count: {WordCount}</span>
                    </div>
                </div>

                <div className={`col-12 ${styles.formatBtns}`}>
                    <button className={` ${toggleActive ? styles.btnActive : ""} `} onClick={() => {
                        if (textareaVal === "") {
                            isPlaceholderOn = true;
                            setisPlaceholderOn(isPlaceholderOn);
                            toggleCase("Type or Paste your text here to change text case");
                        } else {
                            isPlaceholderOn = false;
                            setisPlaceholderOn(isPlaceholderOn);
                            toggleCase(textareaVal);
                        }
                    }}>tOGGLE cASE</button>

                    <button className={` ${sentenceActive ? styles.btnActive : ""}`} onClick={() => {
                        if (textareaVal === "") {
                            isPlaceholderOn = true;
                            setisPlaceholderOn(isPlaceholderOn);
                            makeSenCase("Type or Paste your text here to change text case");
                        } else {
                            isPlaceholderOn = false;
                            setisPlaceholderOn(isPlaceholderOn);
                            makeSenCase(textareaVal);
                        }
                    }}>Sentence Case</button>

                    <button className={` ${lowerActive ? styles.btnActive : ""} `} onClick={(e) => {

                        if (textareaVal === "") {
                            isPlaceholderOn = true;
                            setisPlaceholderOn(isPlaceholderOn);
                            makeLower("Type or Paste your text here to change text case");
                        } else {
                            isPlaceholderOn = false;
                            setisPlaceholderOn(isPlaceholderOn);
                            makeLower(textareaVal);
                        }

                    }}>lower case</button>

                    <button className={`${upperActive ? styles.btnActive : ""} `} onClick={(e) => {

                        if (textareaVal === "") {
                            isPlaceholderOn = true;
                            setisPlaceholderOn(isPlaceholderOn);
                            makeUpper("Type or Paste your text here to change text case");
                        } else {
                            isPlaceholderOn = false;
                            setisPlaceholderOn(isPlaceholderOn);
                            makeUpper(textareaVal);
                        }

                    }}>UPPER CASE</button>

                    <button className={` ${CapActive ? styles.btnActive : ""}`} onClick={() => {

                        if (textareaVal === "") {
                            isPlaceholderOn = true;
                            setisPlaceholderOn(isPlaceholderOn);
                            CapitalizeWord("Type or Paste your text here to change text case");
                        } else {
                            isPlaceholderOn = false;
                            setisPlaceholderOn(isPlaceholderOn);
                            CapitalizeWord(textareaVal);
                        }

                    }}>Capitalize Word</button>

                    <button className={` ${alternateActive ? styles.btnActive : ""}`} onClick={() => {

                        if (textareaVal === "") {
                            isPlaceholderOn = true;
                            setisPlaceholderOn(isPlaceholderOn);
                            alternateCase("Type or Paste your text here to change text case");
                        } else {
                            isPlaceholderOn = false;
                            setisPlaceholderOn(isPlaceholderOn);
                            alternateCase(textareaVal)
                        }
                    }}>aLtErNaTe cAsE</button>
                </div>

                <div className="row m-2">
                    <div className={`col-12 text-center ${styles.mainBtns}`}>
                        <Tippy content={isCopy ? "Copied" : "Copy to Clipboard"} hideOnClick={false}>
                            <button onClick={() => {
                                if (textareaVal === "") {
                                    toast("No content found to copy", {
                                        style: { background: "#EA5050", color: "white", height: "40px" },
                                        hideProgressBar: true,
                                        closeOnClick: true,
                                        pauseOnHover: true,
                                        type: "warning",
                                    })
                                } else {
                                    handleCopy(textareaVal);
                                }
                            }}>Copy to Clipboard</button>
                        </Tippy>
                    </div>
                </div>
            </div>

            <ToolDesc />
        </>
    )
}
