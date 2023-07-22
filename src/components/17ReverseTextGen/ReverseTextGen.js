import React, { useState } from 'react'
import styles from './ReverseTextGen.module.css'

import { ToolDesc } from './ToolDesc';

import Tippy from '@tippyjs/react';
import 'tippy.js/dist/tippy.css';

import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import axios from 'axios';


export const ReverseTextGen = () => {
    let [textareaVal, setTextareaVal] = useState("");
    let [SectextareaVal, setSecTextareaVal] = useState("");

    let [CharCount, setCharCount] = useState(0)
    let [WordCount, setWordCount] = useState(0);
    let [isCopy, setisCopy] = useState(false);
    let [isClear, setisClear] = useState(false);

    //Btn color states
    let [reverseText, setreverseText] = useState(false);
    let [flipText, setflipText] = useState(false);
    let [reverseWord, setreverseWord] = useState(false);
    let [flipWord, setflipWord] = useState(false);
    let [reverseEachWord, setreverseEachWord] = useState(false);
    let [upsideDown, setupsideDown] = useState(false);

    // get word count
    const getWordCount = (textareaVal) => {
        let word = textareaVal.split(" ");
        if (textareaVal === "") {
            setWordCount(0)
        } else {
            setWordCount(word.length);
        }
    }

    const makeReverseText = (text) => {
        if (WordCount >= 2) {
            text = text.split("").reverse().join("");
            setSecTextareaVal(text);
        } else {
            toast("Please add some text", {
                style: { background: "#EA5050", color: "white", height: "40px" },
                hideProgressBar: true,
                closeOnClick: true,
                pauseOnHover: true,
                type: "warning"
            })
        }

        setreverseText(true);
        setflipText(false);
        setreverseWord(false);
        setflipWord(false);
        setreverseEachWord(false);
        setupsideDown(false);
    }
    const makeflipText = (text) => {

        if (WordCount >= 2) {
            text = text.split("").reverse().join("");
            setSecTextareaVal(text);
        } else {
            toast("Please add some text", {
                style: { background: "#EA5050", color: "white", height: "40px" },
                hideProgressBar: true,
                closeOnClick: true,
                pauseOnHover: true,
                type: "warning"
            })
        }


        setreverseText(false);
        setflipText(true);
        setreverseWord(false);
        setflipWord(false);
        setreverseEachWord(false);
        setupsideDown(false);
    }
    const makeReverseWord = (text) => {

        if (WordCount >= 2) {
            text = text.split(" ").reverse().join(" ");
            setSecTextareaVal(text);
        } else {
            toast("Please add some text", {
                style: { background: "#EA5050", color: "white", height: "40px" },
                hideProgressBar: true,
                closeOnClick: true,
                pauseOnHover: true,
                type: "warning"
            })
        }

        setreverseText(false);
        setflipText(false);
        setreverseWord(true);
        setflipWord(false);
        setreverseEachWord(false);
        setupsideDown(false);
    }
    const makeflipWord = (text) => {

        if (WordCount >= 2) {
            text = text.split(" ").reverse().join(" ");
            setSecTextareaVal(text);
        } else {
            toast("Please add some text", {
                style: { background: "#EA5050", color: "white", height: "40px" },
                hideProgressBar: true,
                closeOnClick: true,
                pauseOnHover: true,
                type: "warning"
            })
        }


        setreverseText(false);
        setflipText(false);
        setreverseWord(false);
        setflipWord(true);
        setreverseEachWord(false);
        setupsideDown(false);
    }
    const makeReverseEWord = (text) => {

        if (WordCount >= 2) {
            text = text.split("").reverse().join("");
            text = text.split(" ").reverse().join(" ");
        } else {
            toast("Please add some text", {
                style: { background: "#EA5050", color: "white", height: "40px" },
                hideProgressBar: true,
                closeOnClick: true,
                pauseOnHover: true,
                type: "warning"
            })
        }


        setSecTextareaVal(text);

        setreverseText(false);
        setflipText(false);
        setreverseWord(false);
        setflipWord(false);
        setreverseEachWord(true);
        setupsideDown(false);
    }
    //upside down
    const makeUpsideDown = async (oldText, code) => {
        oldText = { text: oldText };

        if (WordCount >= 2) {
            try {
                let resp = await axios.post('/reverseText', oldText);
                console.log(resp.data);
                SectextareaVal = resp.data;
                setSecTextareaVal(SectextareaVal);
            } catch (error) {
                console.log(error.message);
            }
        } else {
            toast("Please add some text", {
                style: { background: "#EA5050", color: "white", height: "40px" },
                hideProgressBar: true,
                closeOnClick: true,
                pauseOnHover: true,
                type: "warning"
            })
        }

        setreverseText(false);
        setflipText(false);
        setreverseWord(false);
        setflipWord(false);
        setreverseEachWord(false);
        setupsideDown(true);

    }

    //handle format function if the screen resolution is low 
    const handleFormat = (value) => {
        if (value === "Reverse Text") {
            makeReverseText(textareaVal);
        } else if (value === "Flip Text") {
            makeflipText(textareaVal);
        } else if (value === "Reverse Wording") {
            makeReverseWord(textareaVal);
        } else if (value === "Flip Wording") {
            makeflipWord(textareaVal);
        } else if (value === "Reverse Each Word's Lettering") {
            makeReverseEWord(textareaVal);
        } else if (value === "Upside Down") {
            makeUpsideDown(textareaVal);
        }
    }



    // download txt  file
    const DownloadtxtFile = (text, e) => {
        const BlobObj = new Blob([text], { type: "text/plain" });

        const downloadURL = window.URL.createObjectURL(BlobObj);

        e.currentTarget.download = "reverse-text-generator";
        e.currentTarget.href = downloadURL;
    }

    // handles copy to clipboard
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

    return (
        <>
            <ToastContainer />
            <div className={`col-md-9 col-12 mt-2 m-2 ${styles.toolWrapper}`}>

                <div className={`col-12 p-2 ${styles.Heading} text-center`}>
                    <h4>
                        Reverse Text Generator
                    </h4>
                </div>

                <div className={`col-12 pb-1 p-3 ${styles.ToolMain}`}>
                    <p className='text-center'>
                        Reverse text generator helps you to generate backward, mirrored, flipped text. Copy and paste or enter your simple text to create its reverse version.
                    </p>

                    <div className={`${styles.Wrapper} mb-3`}>

                        <div className={`col-12 ${styles.formatBtnsSelect}`}>
                            <select className="form-select" onChange={(e) => {
                                handleFormat(e.target.value);
                            }}>
                                <option defaultChecked>Select Action</option>
                                <option value="Reverse Text">Reverse Text</option>
                                <option value="Flip Text">Flip Text</option>
                                <option value="Reverse Wording">Reverse Wording</option>
                                <option value="Flip Wording">Flip Wording</option>
                                <option value="Reverse Each Word's Lettering">Reverse Each Word's Lettering</option>
                                <option value="Upside Down">Upside Down</option>
                            </select>
                        </div>

                        <div className={`col-md-3 col-12 ${styles.formatBtns} p-0`}>
                            <button className={`${styles.revBtn} ${reverseText ? styles.blueColor : ""}`} onClick={() => {

                                makeReverseText(textareaVal)

                            }}>
                                Reverse Text</button>

                            <button className={`${styles.flipBtn} ${flipText ? styles.blueColor : ""}`} onClick={() => {
                                makeflipText(textareaVal);
                            }}>
                                Flip Text</button>

                            <button className={`${styles.revWBtn} ${reverseWord ? styles.blueColor : ""}`} onClick={() => {
                                makeReverseWord(textareaVal);
                            }}>
                                Reverse Wording</button>

                            <button className={`${styles.flipWBtn} ${flipWord ? styles.blueColor : ""}`} onClick={() => {
                                makeflipWord(textareaVal)
                            }}>
                                Flip Wording</button>

                            <button className={`${styles.flipWBtn} ${reverseEachWord ? styles.blueColor : ""}`} onClick={() => {
                                makeReverseEWord(textareaVal)
                            }}>
                                Reverse Each Word's Lettering</button>

                            <button className={`${styles.UpDownBtn} ${upsideDown ? styles.blueColor : ""}`} onClick={() => {
                                makeUpsideDown(textareaVal);
                            }}>
                                Upside Down</button>

                            <div className={`p-2  ${styles.uploadBtns}`}>
                                <button style={{ cursor: "pointer" }}>
                                    <label htmlFor="uploadFile" style={{ cursor: "pointer" }}>
                                        <input type="file" className='d-none' id='uploadFile' accept=".txt,.doc,.docx,.odt,.pdf,.rtf,.tex" />
                                        <span>Upload File</span>
                                    </label>
                                </button>
                                <a onClick={(e) => {
                                    if (textareaVal === "") {
                                        toast("No file found to download", {
                                            style: { background: "#EA5050", color: "white", height: "40px" },
                                            hideProgressBar: true,
                                            closeOnClick: true,
                                            pauseOnHover: true,
                                            type: "warning"
                                        })
                                    } else {
                                        DownloadtxtFile(SectextareaVal, e);
                                    }
                                }}>

                                    <button>Save as TXT</button>
                                </a>

                                <button className='bg-dark' onClick={() => {
                                    window.location.reload(false);
                                }}>Reset</button>
                            </div>
                        </div>

                        <div className="col-md-9 col-12 p-2">

                            <div className={` ${styles.textareaBox} mb-2`}>
                                <form action="">

                                    <div className={`form-outline ${styles.textarea}`}>
                                        <textarea className={`form-control ${styles.text}`} rows="8" cols="50" placeholder='Add your text here'
                                            value={textareaVal}
                                            onChange={(e) => {
                                                setTextareaVal(e.target.value);
                                                setCharCount(e.target.value.length);
                                                getWordCount(e.target.value);
                                            }}
                                        >
                                        </textarea>
                                    </div>
                                </form>

                                <div className={`d-flex align-items-center justify-content-end p-2 ${styles.btnsWrapper}`}>
                                    <div>
                                        <button className='border-0' onClick={() => {
                                            if (textareaVal === "") {
                                                toast("No content found", {
                                                    style: { background: "#EA5050", color: "white", height: "40px" },
                                                    hideProgressBar: true,
                                                    closeOnClick: true,
                                                    pauseOnHover: true,
                                                    type: "warning",
                                                })
                                            } else {
                                                setisClear(true);
                                                setTimeout(() => {
                                                    setisClear(false);
                                                }, 1500);
                                                setTextareaVal("");
                                                setSecTextareaVal("")
                                                setWordCount(0);
                                                setCharCount(0)
                                            }
                                        }}>

                                            <Tippy content={isClear ? "Cleared" : "Clear?"} hideOnClick={false}>
                                                <img src="https://smallseotools.com/webimages/clear_txt.svg" alt="clearAll" />
                                            </Tippy>
                                        </button>
                                    </div>
                                </div>
                            </div>

                            <div className={` ${styles.textareaBox}`}>
                                <form action="">

                                    <div className={`form-outline ${styles.textarea}`}>
                                        <textarea className={`form-control ${styles.text}`} rows="8" cols="50"
                                            value={SectextareaVal}
                                            onChange={(e) => {
                                                setSecTextareaVal(e.target.value)
                                            }}
                                        >
                                        </textarea>
                                    </div>
                                </form>
                                <div className={`d-flex align-items-center justify-content-end p-1 ${styles.btnsWrapper}`}>
                                    <div>
                                        <button className='border-0' onClick={() => {
                                            if (textareaVal === "" && SectextareaVal === "") {
                                                toast("No content found to copy", {
                                                    style: { background: "#EA5050", color: "white", height: "40px" },
                                                    hideProgressBar: true,
                                                    closeOnClick: true,
                                                    pauseOnHover: true,
                                                    type: "warning",
                                                })
                                            } else {
                                                handleCopy(SectextareaVal);
                                            }
                                        }}>
                                            <Tippy content={isCopy ? "Copied" : "Copy to Clipboard"} hideOnClick={false}>
                                                <img src="https://smallseotools.com/webimages/rtg-copy.svg" alt="copyAll" />
                                            </Tippy>
                                        </button>
                                    </div>
                                </div>

                                <div className={`col-md-11 m-1 ${styles.WordInfoBox}`}>
                                    <div>
                                        <span className='m-2'><b>Characters:</b> {CharCount}</span>
                                        <span><b>Words:</b> {WordCount}</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <ToolDesc />
        </>
    )
}
