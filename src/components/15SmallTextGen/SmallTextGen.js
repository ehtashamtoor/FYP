import React, { useRef, useState } from 'react'
import styles from './SmallTextGen.module.css'
import { Link } from 'react-router-dom';

import { ToolDesc } from './ToolDesc';

import Tippy from '@tippyjs/react';
import 'tippy.js/dist/tippy.css';

import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import axios from 'axios';

export const SmallTextGen = () => {

    let [textareaVal, setTextareaVal] = useState("");
    let [readOnlyText, setreadOnlyText] = useState("");
    let textRef = useRef();
    let [WordCount, setWordCount] = useState(0);
    let [isCopy, setisCopy] = useState(false);
    let [isClear, setisClear] = useState(false);

    //Btn color states
    let [smallText, setsmallText] = useState(true);
    let [UpsideDown, setUpsideDown] = useState(false);
    let [SmallCaps, setSmallCaps] = useState(false);
    let [Bold, setBold] = useState(false);
    let [Bubble, setBubble] = useState(false);
    let [Backwards, setBackwards] = useState(false);

    // get word count
    const getWordCount = (textareaVal) => {
        let word = textareaVal.split(" ");
        if (textareaVal === "") {
            setWordCount(0)
        } else {
            setWordCount(word.length);
        }
    }

    // create small text
    const makeSmallText = (text) => {

        textRef.current.classList.remove(styles.bold);
        textRef.current.classList.remove(styles.upperCase);
        textRef.current.classList.remove(styles.font);
        textRef.current.classList.add(styles.smallText);
        textRef.current.classList.add(styles.lowercase);

        setsmallText(true);
        setUpsideDown(false);
        setSmallCaps(false);
        setBold(false);
        setBubble(false);
        setBackwards(false);
    }

    const makeUpsideDown = async (oldText, code) => {
        oldText = oldText.toLowerCase();
        console.log(oldText);
        oldText = { text: oldText, code: code };
        try {
            let resp = await axios.post('/smallText', oldText);
            console.log(resp.data);
            readOnlyText = resp.data;
            setreadOnlyText(readOnlyText);
        } catch (error) {
            console.log(error.message);
        }

        textRef.current.classList.add(styles.font);
        textRef.current.classList.remove(styles.smallText);

        if (code === "ud") {
            setUpsideDown(true);
            setBackwards(false);

        } else {
            setBackwards(true);
            setUpsideDown(false);
        }
        setsmallText(false);
        setSmallCaps(false);
        setBold(false);
        setBubble(false);
    }
    const makeSmallCaps = (text, oldText) => {

        oldText = oldText.toUpperCase();
        setreadOnlyText(oldText);

        textRef.current.classList.remove(styles.bold);
        textRef.current.classList.add(styles.upperCase);
        textRef.current.classList.add(styles.font);
        textRef.current.classList.remove(styles.smallText);

        setsmallText(false);
        setUpsideDown(false);
        setSmallCaps(true);
        setBold(false);
        setBubble(false);
        setBackwards(false);
    }
    const makeBold = (text, oldText) => {
        textRef.current.classList.add(styles.bold);
        textRef.current.classList.add(styles.font);
        textRef.current.classList.remove(styles.smallText);
        textRef.current.classList.remove(styles.upperCase);
        textRef.current.classList.add(styles.lowercase);

        setsmallText(false);
        setUpsideDown(false);
        setSmallCaps(false);
        setBold(true);
        setBubble(false);
        setBackwards(false);
    }
    const makeBubble = (oldText) => {

        let formattingObj = {
            'a': 'ⓐ',
            'b': 'ⓑ',
            'c': 'ⓒ',
            'd': 'ⓓ',
            'e': 'ⓔ',
            'f': 'ⓕ',
            'g': 'ⓖ',
            'h': 'ⓗ',
            'i': 'ⓘ',
            'j': 'ⓙ',
            'k': 'ⓚ',
            'l': 'ⓛ',
            'm': 'ⓜ',
            'n': 'ⓝ',
            'o': 'ⓞ',
            'p': 'ⓟ',
            'q': 'ⓠ',
            'r': 'ⓡ',
            's': 'ⓢ',
            't': 'ⓣ',
            'u': 'ⓤ',
            'v': 'ⓥ',
            'w': 'ⓦ',
            'x': 'ⓧ',
            'y': 'ⓨ',
            'z': 'ⓩ',
            'A': 'Ⓐ',
            'B': 'Ⓑ',
            'C': 'Ⓒ',
            'D': 'Ⓓ',
            'E': 'Ⓔ',
            'F': 'Ⓕ',
            'G': 'Ⓖ',
            'H': 'Ⓗ',
            'I': 'Ⓘ',
            'J': 'Ⓙ',
            'K': 'Ⓚ',
            'L': 'Ⓛ',
            'M': 'Ⓜ',
            'N': 'Ⓝ',
            'O': 'Ⓞ',
            'P': 'Ⓟ',
            'Q': 'Ⓠ',
            'R': 'Ⓡ',
            'S': 'Ⓢ',
            'T': 'Ⓣ',
            'U': 'Ⓤ',
            'V': 'Ⓥ',
            'W': 'Ⓦ',
            'X': 'Ⓧ',
            'Y': 'Ⓨ',
            'Z': 'Ⓩ',
        }
        let formatedText = "";
        for (const char of oldText) {
            formatedText += formattingObj[char] || char;
        }

        // console.log(formatedText);

        setreadOnlyText(formatedText);
        textRef.current.classList.add(styles.font);
        textRef.current.classList.remove(styles.smallText);


        setsmallText(false);
        setUpsideDown(false);
        setSmallCaps(false);
        setBold(false);
        setBubble(true);
        setBackwards(false);
    }
    const makeBackwards = (textareaVal) => {

        setsmallText(false);
        setUpsideDown(false);
        setSmallCaps(false);
        setBold(false);
        setBubble(false);
        setBackwards(true);

    }

    // download txt  file
    const DownloadtxtFile = (text, e) => {
        const BlobObj = new Blob([text], { type: "text/plain" });

        const downloadURL = window.URL.createObjectURL(BlobObj);

        e.currentTarget.download = "small-text-generator";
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

    const formatText = (text) => {
        readOnlyText = text;
        setreadOnlyText(readOnlyText);
    }

    return (
        <>
            <ToastContainer />
            <div className={`col-md-9 col-12 mt-2 m-2 ${styles.toolWrapper}`}>

                <div className={`col-12 p-2 ${styles.Heading} text-center`}>
                    <h4>
                        Small Text Generator
                    </h4>
                </div>

                <div className={`col-12 pb-1 p-3 text-center ${styles.ToolMain}`}>
                    <p>
                        A small text generator lets you make smaller font text by easily doing copy and paste or directly typing the letters in the tool box.
                    </p>

                    <div className='d-flex justify-content-md-center justify-content-center flex-wrap mt-4'>

                        <div className={`${styles.textareaBox}`}>
                            <form action="">

                                <div className={`form-outline ${styles.textarea}`}>
                                    <textarea className={`form-control ${styles.text}`} rows="10" cols="50" placeholder='Enter text here'
                                        value={textareaVal}
                                        onChange={(e) => {

                                            formatText(e.target.value);

                                            setTextareaVal(e.target.value)
                                            getWordCount(e.target.value);
                                        }}>
                                    </textarea>
                                </div>
                            </form>

                            <div className={`d-flex align-items-center justify-content-between p-1 ${styles.btnsWrapper}`}>

                                <div className={`${styles.fileBtns}`}>
                                    <label htmlFor="fileupload" className={`text-white ${styles.uploadBtn}`}>
                                        <img src="https://smallseotools.com/webimages/upload_file.svg" alt="paperClip" />
                                        <input type="file" accept='.txt, .doc,.docx,.odt,.tex,.pdf,.rtf' className='d-none' id='fileupload' />
                                        <span className='m-1'>Upload File</span>
                                    </label>
                                </div>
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
                                            setreadOnlyText("");
                                            setWordCount(0);
                                        }
                                    }}>
                                        <Tippy content={isClear ? "Cleared" : "Clear?"} hideOnClick={false}>
                                            <img src="https://smallseotools.com/webimages/clear_txt.svg" alt="clearAll" />
                                        </Tippy>
                                    </button>
                                </div>
                            </div>
                            <div className={`col-md-11 m-1 ${styles.WordInfoBox}`}>
                                <div>
                                    <span>Total Words: {WordCount}</span>
                                </div>
                            </div>
                        </div>

                        <div className={`${styles.textareaBox}`}>
                            <form action="">
                                {/* if smalltext then  rows 16*/}
                                {/* if other format then rows 12 */}
                                <div className={`form-outline ${styles.textarea}`}>
                                    <textarea className={`form-control ${styles.text} ${styles.smallText} `} rows={smallText ? 16 : 12} cols={50}
                                        ref={textRef}
                                        value={readOnlyText}
                                        readOnly
                                    >
                                    </textarea>
                                </div>
                            </form>
                            <div className={`d-flex align-items-center justify-content-end p-1 ${styles.btnsWrapper}`}>
                                <div>
                                    <button className='border-0' onClick={() => {
                                        if (textareaVal === "" && readOnlyText === "") {
                                            toast("No content found to copy", {
                                                style: { background: "#EA5050", color: "white", height: "40px" },
                                                hideProgressBar: true,
                                                closeOnClick: true,
                                                pauseOnHover: true,
                                                type: "warning",
                                            })
                                        } else {
                                            console.log(textRef.current.value);
                                            handleCopy(textRef.current.value);
                                        }
                                    }}>
                                        <Tippy content={isCopy ? "Copied" : "Copy to Clipboard"} hideOnClick={false}>
                                            <img src="https://smallseotools.com/webimages/stg-copy.svg" alt="copyAll" />
                                        </Tippy>
                                    </button>
                                </div>
                            </div>
                        </div>

                    </div>
                    <div className={`col-12 ${styles.formatBtns}`}>
                        <button className={smallText ? styles.blueColor : ""} onClick={() => {
                            makeSmallText(textareaVal);
                        }}>
                            Small text
                        </button>

                        <button className={UpsideDown ? styles.blueColor : ""} onClick={() => {
                            makeUpsideDown(textareaVal, "ud");
                        }}>
                            Upside Down</button>

                        <button className={SmallCaps ? styles.blueColor : ""} onClick={() => {
                            makeSmallCaps(readOnlyText, textareaVal);
                        }}>
                            Small Caps</button>

                        <button className={Bold ? styles.blueColor : ""} onClick={() => {
                            makeBold(readOnlyText, textareaVal);
                        }}>
                            Bold</button>

                        <button className={Bubble ? styles.blueColor : ""} onClick={() => {
                            makeBubble(textareaVal);
                        }}>
                            Bubble</button>

                        <button className={Backwards ? styles.blueColor : ""} onClick={() => {
                            makeUpsideDown(textareaVal, "mb");
                        }}>
                            Backwards</button>
                    </div>
                </div>

                <div className="row m-2 p-3">
                    <div className={`col-12 text-center ${styles.countBtns}`}>
                        <a onClick={(e) => {
                            if (textareaVal === "") {
                                toast("No content found to download", {
                                    style: { background: "#EA5050", color: "white", height: "40px" },
                                    hideProgressBar: true,
                                    closeOnClick: true,
                                    pauseOnHover: true,
                                    type: "warning"
                                })
                            } else {
                                DownloadtxtFile(readOnlyText, e);
                            }
                        }}>
                            <button> Donwload </button>
                        </a>
                        <button onClick={() => {
                            window.location.reload(false);
                        }}>Reset</button>
                    </div>
                </div>
            </div>

            <ToolDesc />
        </>
    )
}
