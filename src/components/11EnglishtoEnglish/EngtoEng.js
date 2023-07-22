import React, { useState } from 'react'
import styles from './EngtoEng.module.css'

import { ToolDesc } from './ToolDesc';

import Tippy from '@tippyjs/react';
import 'tippy.js/dist/tippy.css';

import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

//libraries
import axios from 'axios';

import { Result } from './Result';


export const EngtoEng = () => {
    let [textareaVal, setTextareaVal] = useState("");
    let [showResult, setshowResult] = useState(false);

    let [CharCount, setCharCount] = useState(0)
    let [WordCount, setWordCount] = useState(0)

    let [isClear, setisClear] = useState(false);

    // get words count
    const getWordCount = (textareaVal) => {
        let word = textareaVal.split(" ");
        if (textareaVal === "") {
            setWordCount(0)
        } else {
            setWordCount(word.length);
        }
    }

    const converttoUK = async (text) => {
        text = { text: text }
        try {
            let resp = await axios.post('/engtoeng', text);
            console.log(resp.data)

            setshowResult(true);
        } catch (error) {
            console.log(error.message)
        }
    }
    const converttoUS = async (text) => {
        text = { text: text }
        try {
            let resp = await axios.post('/engtoeng', text);
            console.log(resp.data)

            setshowResult(true);
        } catch (error) {
            console.log(error.message)
        }
    }

    return (
        <>
            <ToastContainer />
            <div className={`col-md-9 col-12 mt-2 m-2 ${styles.toolWrapper}`}>

                <div className={`col-12 p-2 ${styles.Heading} text-center`}>
                    <h4>
                        TRANSLATE ENGLISH TO ENGLISH
                    </h4>
                </div>

                <div className={`col-12 pb-1 p-3 text-center ${styles.ToolMain}`}>
                    <p>
                        Our free, automatic Translate English to English Tool will help you in the translation of English to English. Just copy and paste the text into the text box below, click the big blue button, and let our tool do the job!
                    </p>

                    <form action="">

                        <div className={`form-outline m-auto ${styles.textarea}`}>
                            <textarea className={`form-control ${styles.text}`} rows="10" cols="50" placeholder='Enter text:'
                                value={textareaVal}
                                onChange={(e) => {
                                    setTextareaVal(e.target.value);
                                    setCharCount(e.target.value.length);
                                    getWordCount(e.target.value);
                                }}
                            >
                            </textarea>
                        </div>

                        <div className={`d-flex align-items-center justify-content-between p-1 ${styles.btnsWrapper}`}>

                            <div className={`${styles.fileBtns}`}>
                                <label htmlFor="fileupload" className={`text-white ${styles.uploadBtn}`}>
                                    <img src="https://smallseotools.com/webimages/upload_file.svg" alt="paperClip" />
                                    <input type="file" accept='.txt, .doc,.docx,.odt,.tex,.pdf,.rtf' className='d-none' id='fileupload' />
                                    <span className='m-1'>Upload File</span>
                                </label>

                                <button className={`m-1 ${styles.uploadBtns}`}><img src="https://smallseotools.com/webimages/dropbox.svg" alt="dropBox" className='img-fluid' /></button>

                                <button className={`${styles.uploadBtns}`}><img src="https://smallseotools.com/webimages/google-drive.svg" alt="Googledrive" className='img-fluid' /></button>
                            </div>
                            <div>
                                <button className='border-0' onClick={() => {
                                    if (textareaVal === "") {
                                        toast("No content found to copy", {
                                            style: { background: "#EA5050", color: "white", height: "40px" },
                                            hideProgressBar: true,
                                            closeOnClick: true,
                                            pauseOnHover: true,
                                            type: "warning"
                                        })
                                    } else {
                                        setisClear(true);
                                        setTimeout(() => {
                                            setisClear(false);
                                        }, 1500);
                                        setTextareaVal("")
                                        setCharCount(0);
                                        setWordCount(0)
                                    }
                                }}>
                                    <Tippy content={isClear ? "Cleared" : "Clear?"} hideOnClick={false}>
                                        <img src="https://smallseotools.com/webimages/clear_txt.svg" alt="clearAll" />
                                    </Tippy>
                                </button>
                            </div>
                        </div>

                        <div className={`row ${styles.WordInfoBox}`}>
                            <div>
                                <span>Total Words: {WordCount}</span>
                            </div>
                            <div>
                                <span>Total Characters: {CharCount}</span>
                            </div>
                        </div>

                        <div className="row m-2 p-4">
                            <div className={`col-12 text-center ${styles.countBtns}`}>
                                <button type='submit' onClick={(e) => {
                                    if (textareaVal === "") {
                                        e.preventDefault();
                                        toast("No content found", {
                                            style: { background: "#EA5050", color: "white", height: "40px" },
                                            hideProgressBar: true,
                                            closeOnClick: true,
                                            pauseOnHover: true,
                                            type: "warning"
                                        })

                                    } else {
                                        e.preventDefault();
                                        converttoUK(textareaVal);
                                    }

                                }}>
                                    Convert to UK
                                </button>
                                <button type='submit' onClick={(e) => {
                                    e.preventDefault();
                                    converttoUS(textareaVal);
                                    setshowResult(true);
                                }}>
                                    Convert to US
                                </button>
                            </div>
                        </div>

                    </form>

                </div>
            </div>

            {
                showResult ? <Result /> : ""
            }
            <ToolDesc />
        </>
    )
}
