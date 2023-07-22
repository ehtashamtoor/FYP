import React, { useRef, useState, useEffect } from 'react'
import styles from './SpellChecker.module.css'
import { Link } from 'react-router-dom';

import { ToolDesc } from './ToolDesc';
import { Result } from './Result';

import Tippy from '@tippyjs/react';
import 'tippy.js/dist/tippy.css';

import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import axios from 'axios';

//libraries
import { readingTime } from 'reading-time-estimator';

export const SpellChecker = () => {

    let [textareaVal, setTextareaVal] = useState("");
    let [showResult, setshowResult] = useState(false);

    let [CharCount, setCharCount] = useState(0);
    let [WordCount, setWordCount] = useState(0);
    let [isClear, setisClear] = useState(false);
    let MainTool = useRef();
    let resultRef = useRef();

    let [FormattedText, setFormattedText] = useState([]);

    let [ReadTime, setReadTime] = useState(0);

    // get word count
    const getWordCount = (textareaVal) => {
        let words = textareaVal.match(/\w+(?:'\w+)*/g);
        // console.log(words);
        if (textareaVal === "") {
            setWordCount(0)
        } else {
            setWordCount(words.length);
        }
    }


    const handleSubmit = async (text) => {
        ReadTime = readingTime(text, 190);
        setReadTime(ReadTime)

        text = { text: text }

        if (WordCount >= 15) {
            try {
                let resp = await axios.post('/spellChecker', text);
                // console.log(resp.data);

                setFormattedText(resp.data);
            } catch (error) {
                console.log(error.message);
            }

            setshowResult(true);
            scrollToResult(resultRef);
        } else {
            toast("Please add 15 words to proceed", {
                style: { background: "#EA5050", color: "white", height: "40px" },
                hideProgressBar: true,
                closeOnClick: true,
                pauseOnHover: true,
                type: "warning"
            })
        }
    }

    const scrollToResult = (resultRef) => {

        setTimeout(() => {
            if (!resultRef.current) return

            resultRef.current.scrollIntoView({ behaviour: "smooth" });
        }, 500);
    }

    useEffect(() => {
        window.scrollTo(0, 0)
    }, []);

    return (
        <>
            <ToastContainer />
            <div className={`col-md-9 col-12 mt-2 m-2 ${styles.toolWrapper}`} ref={MainTool}>

                <div className={`col-12 p-2 ${styles.Heading} text-center`}>
                    <h4>
                        Spell Check Online
                    </h4>
                </div>

                <div className={`col-12 pb-1 text-center ${styles.ToolMain}`}>
                    <p>
                        Use spell checker to Identify and correct spelling errors with all possible suggestions. This spell check tool also makes your content error-free in multiple languages.
                    </p>

                    <form>

                        <div className={`form-outline m-auto ${styles.textarea}`}>
                            <textarea className={`form-control ${styles.text}`} rows="12" cols="50" placeholder='Enter text here for spell checker'
                                value={textareaVal}
                                onChange={(e) => {
                                    setTextareaVal(e.target.value);
                                    getWordCount(e.target.value);
                                    setCharCount(e.target.value.length);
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
                                <button type='button' className='border-0' onClick={() => {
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
                                        setWordCount(0);
                                        setCharCount(0);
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
                                <span>Total Character: {CharCount}</span>
                            </div>
                        </div>

                        <div className="row m-2">
                            <div className={`col-12 text-center ${styles.countBtns}`}>
                                <button type='submit' onClick={(e) => {
                                    e.preventDefault();
                                    handleSubmit(textareaVal);
                                }}>Check Spelling</button>

                                <button className={`${styles.beepingBtn}`}>Check Grammar</button>
                            </div>
                        </div>

                    </form>


                </div>


                <div className={`col-11 ${styles.othertoolBtnsBox}`}>
                    <div className="col-8">
                        <button>Try Other Relevant Tools</button>
                    </div>

                    <div className={`col-12 p-2 ${styles.othertoolBtnBox}`}>
                        <Link to={'/PlagiarismChecker'}>
                            <button className={`${styles.othertoolBtns}`}>Plagiarism Checker</button>
                        </Link>
                        <Link to={'/GrammarCheck'}>
                            <button className={`${styles.othertoolBtns}`}>Grammar Check</button>
                        </Link>
                        <Link to={'/ImgtoText'}>
                            <button className={`${styles.othertoolBtns}`}>Image to Text Converter</button>
                        </Link>
                    </div>
                </div>
            </div>


            {
                showResult ? <div ref={resultRef}>
                    <Result FormattedText={FormattedText || ""} setFormattedText={setFormattedText} WordCount={WordCount} setWordCount={setWordCount} CharCount={CharCount} setCharCount={setCharCount} ReadTime={ReadTime} setshowResult={setshowResult} MainTool={MainTool} setTextareaVal={setTextareaVal} />
                </div>
                    :
                    ""
            }
            <ToolDesc />
        </>
    )
}
