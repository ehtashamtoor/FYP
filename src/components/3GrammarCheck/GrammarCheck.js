import React, { useState, useEffect, useRef } from 'react'
import styles from './GrammarCheck.module.css'
import { Link } from 'react-router-dom';

import { ToolDesc } from './ToolDesc';
import { Result } from './Result'

import Tippy from '@tippyjs/react';
import 'tippy.js/dist/tippy.css';

import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

//libraries
import { readingTime } from 'reading-time-estimator';

export const GrammarCheck = () => {
    let MainTool = useRef();
    let resultRef = useRef();
    let [ReadTime, setReadTime] = useState(0);

    let [TextareaVal, setTextareaVal] = useState("Paste your own text here and click the 'Check Grammar' button. Click the colored phrases for details on potential errors. Or use this text too see an few of of the problems that Smallseotools can detecd. What do you think of grammar checkers? Please not that they are not perfect.");

    let [lang, setLang] = useState("English");
    let [showResult, setshowResult] = useState(false);
    let [isClear, setisClear] = useState(false);

    let [CharCount, setCharCount] = useState(0);
    let [WordCount, setWordCount] = useState(0);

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

    const handleSubmit = (textareaVal) => {

        if (textareaVal !== "" && WordCount <= 5000) {
            // getting Read Time
            ReadTime = readingTime(textareaVal, 190);
            setReadTime(ReadTime)

            setshowResult(true)
            scrollToResult(resultRef)

        } else if (WordCount >= 5000) {
            toast("Word Limit exceeded!", {
                style: { background: "#EA5050", color: "white", height: "40px" },
            })
        } else {
            toast("No content Found", {
                style: { background: "#EA5050", color: "white", height: "40px" },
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
            <ToastContainer hideProgressBar={true} closeOnClick={true} pauseOnHover={true} type="warning" />

            <div className={`col-md-9 col-12 mt-2 mx-3 pb-4 ${styles.toolWrapper}`} ref={MainTool}>

                <div className={`col-12 p-2 ${styles.Heading} text-center`}>
                    <h4>
                        Free Grammar Checker
                    </h4>
                </div>

                <div className={`col-12 p-4 pb-1 text-center ${styles.ToolMain}`}>
                    <p>
                        Grammar checker is here to improve content quality by rectifying grammatical mistakes. Eradicate punctuation, spelling, syntax, and other English errors from your text with this online grammar check tool!
                    </p>

                    <form action="">
                        <div className={`form-outline m-auto ${styles.textarea}`}>
                            <textarea className={`form-control ${styles.text}`} rows="10" cols="50" placeholder='Paste your text here'
                                value={TextareaVal}
                                onChange={(e) => {
                                    setTextareaVal(e.target.value);
                                    getWordCount(e.target.value);
                                    setCharCount(e.target.value.length);
                                }}
                            >
                            </textarea>
                        </div>

                        <div className={`    d-flex align-items-center justify-content-between p-1 ${styles.btnsWrapper}`}>

                            <div className={`${styles.fileBtns}`}>
                                {/* <label htmlFor="fileupload" className={`text-white ${styles.uploadBtn}`}>
                                    <img src="https://smallseotools.com/webimages/ar_upload_file.svg" alt="paperClip" />
                                    <input type="file" accept='.txt, .doc,.docx,.odt,.tex,.pdf,.rtf' className='d-none' id='fileupload' />
                                </label> */}

                                {/* <button className={`m-1 ${styles.uploadBtns}`}><img src="https://smallseotools.com/webimages/dropbox.svg" alt="dropBox" className='img-fluid' /></button>

                                <button className={`${styles.uploadBtns}`}><img src="https://smallseotools.com/webimages/google-drive.svg" alt="Googledrive" className='img-fluid' /></button> */}
                            </div>

                            <div className='d-flex align-items-center'>
                                <div className={styles.selectLangBox}>
                                    <button type="button" id="dropdownMenuButton" data-toggle="dropdown" aria-expanded="false">
                                        <img src="https://smallseotools.com/webimages/plag_lang.svg" alt="worldicon" />
                                        <span>{lang}</span>
                                        <img src="https://smallseotools.com/webimages/drop_chevron.svg" alt="downarrow" />
                                    </button>
                                    <div className="dropdown-menu">
                                        <a className="dropdown-item" href="#" onClick={(e) => { setLang(e.target.innerText) }}>English - EN</a>
                                        <a className="dropdown-item" href="#" onClick={(e) => { setLang(e.target.innerText) }}>Austrian</a>
                                        <a className="dropdown-item" href="#" onClick={(e) => { setLang(e.target.innerText) }}>Belarusian</a>
                                        <a className="dropdown-item" href="#" onClick={(e) => { setLang(e.target.innerText) }}>Breton</a>
                                        <a className="dropdown-item" href="#" onClick={(e) => { setLang(e.target.innerText) }}>Chinese</a>
                                    </div>
                                </div>
                                <div>
                                    <button className='border-0' onClick={(e) => {
                                        e.preventDefault();
                                        if (TextareaVal === "") {
                                            toast("No content found to clear", {
                                                style: { background: "#EA5050", color: "white", height: "40px" },
                                            })
                                        } else {
                                            setisClear(true);
                                            setTimeout(() => {
                                                setisClear(false);
                                            }, 1500);
                                            setTextareaVal("")
                                            setWordCount(0)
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

                        <div className={`col-12 col-sm-12 m-0 ${styles.WordInfoBox}`}>
                            <div>
                                <span><strong>Limit: 5000 Words</strong></span>
                            </div>
                            <div>
                                <span className='m-2'><strong>Total Words:
                                    <span className={`${styles.red}`}> {WordCount}</span>
                                </strong></span>
                                <span><strong>Total Characters:
                                    <span className={`${styles.red}`}> {CharCount}</span>
                                </strong></span>
                            </div>
                        </div>

                        <div className="row m-2">
                            <div className={`col-12 text-center ${styles.countBtns}`}>
                                <button onClick={(e) => {
                                    e.preventDefault();
                                    setCharCount(TextareaVal.length)
                                    getWordCount(TextareaVal)
                                    handleSubmit(TextareaVal)

                                }}>Grammar Check</button>

                                {/* <button className={`${styles.beepingBtn}`}>Deep Grammar Check</button> */}
                            </div>
                        </div>

                    </form>
                </div>

                <div className={`col-11 ${styles.othertoolBtnsBox}`}>
                    <div className="col-8">
                        <button>Try Other Relevant Tools</button>
                    </div>

                    <div className={`col-12 p-2 ${styles.otherBtn}`}>
                        <Link to={'/ArticleRewritter'}>
                            <button className={`${styles.othertoolBtns}`}>Article Rewritter</button>
                        </Link>
                        <Link to={'/SpellChecker'}>
                            <button className={`${styles.othertoolBtns}`}>Spell Checker</button>
                        </Link>
                        <Link to={'/WordCombiner'}>
                            <button className={`${styles.othertoolBtns}`}>Word Combiner</button>
                        </Link>
                    </div>
                </div>
            </div>

            {
                showResult ? <div ref={resultRef}>
                    <Result WordCount={WordCount} setWordCount={setWordCount} CharCount={CharCount} setCharCount={setCharCount} setshowResult={setshowResult} setTextareaVal={setTextareaVal} MainTool={MainTool} ReadTime={ReadTime} />
                </div> : ""
            }
            <ToolDesc />
        </>
    )
}