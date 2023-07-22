
import React, { useRef } from 'react'
import styles from './WordCounter.module.css'
import { Link } from 'react-router-dom';

import { useState } from 'react'
import { ToolDesc } from './ToolDesc';

import Tippy from '@tippyjs/react';
import 'tippy.js/dist/tippy.css';

import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { Result } from './Result';

import { useForm } from "react-hook-form"
import axios from 'axios';
// result libraries
import Countable from 'countable';
import { syllable } from 'syllable';
import { readingTime } from 'reading-time-estimator';

export const WordCounter = () => {

    const resultRef = useRef(null);
    const mainTool = useRef(null);
    let syllables = 0;
    let ReadTime = 0;
    let WordCounter = {
        mainHeading: "WORD COUNTER",
        HeadingPara: "To use this Word Count Checker, please copy and paste your content into the box below, and then sit back and watch as Word Count Checker will run a real-time scan.",
    }

    let [showResult, setshowResult] = useState(false);
    let [Counter, setCounter] = useState({});
    let [textareaVal, setTextareaVal] = useState("");

    const { register, handleSubmit, resetField } = useForm();

    const onSubmit = async ({ textareaValue }) => {

        // to send it to result component
        setTextareaVal(textareaValue);

        syllables = syllable(textareaValue);
        ReadTime = readingTime(textareaValue, 190)
        Countable.count(textareaValue, (result) => { applyCount(result) })
        setshowResult(true)
        scrollToResult(resultRef)

        try {
            let resp = await axios.post('/wordcounter', textareaValue);
        } catch (e) {
            console.log(e.message)
        }
    }

    const scrollToResult = (resultRef) => {

        setTimeout(() => {
            if (!resultRef.current) return

            resultRef.current.scrollIntoView({ behaviour: "smooth" });
        }, 500);
    }

    const applyCount = (result) => {

        setCounter({ ...result, syllables: syllables, ReadTime: ReadTime })
    }

    return (
        <>
            <ToastContainer />
            <div className={`col-md-9 col-12 mt-2 m-2 ${styles.toolWrapper}`} ref={mainTool}>

                <div className={`col-12 p-2 ${styles.Heading} text-center`}>
                    <h4>
                        {WordCounter.mainHeading}
                    </h4>
                </div>

                <div className={`col-12 p-4 text-center ${styles.ToolMain}`}>
                    <p>
                        {WordCounter.HeadingPara}
                    </p>

                    <form action="" onSubmit={handleSubmit(onSubmit)}>

                        <div className={`form-outline m-auto ${styles.textarea}`}>
                            <textarea className={`form-control ${styles.text}`} rows="12" cols="50" placeholder='Enter text here for word count'
                                {...register('textareaValue', { required: true })}
                            >
                            </textarea>
                        </div>

                        <div className={`d-flex align-items-center justify-content-between p-1 ${styles.btnsWrapper}`}>

                            <div className={`${styles.fileBtns}`}>
                                <label htmlFor="fileupload" className={`text-white ${styles.uploadBtn}`}>
                                    <img src="https://smallseotools.com/webimages/upload_file.svg" alt="paperClip" />
                                    <input type="file" accept='.txt, .doc, .docx,.odt,.tex,.pdf,.rtf' className='d-none' id='fileupload' />
                                    <span className='m-1'>Upload File</span>
                                </label>

                                <button className={`m-1 ${styles.uploadBtns}`}><img src="https://smallseotools.com/webimages/dropbox.svg" alt="dropBox" className='img-fluid' /></button>

                                <button className={`${styles.uploadBtns}`}><img src="https://smallseotools.com/webimages/google-drive.svg" alt="Googledrive" className='img-fluid' /></button>
                            </div>
                            <div>
                                <button className='border-0' onClick={() => { resetField("textareaValue") }}>
                                    <Tippy content={"Clear?"}>
                                        <img src="https://smallseotools.com/webimages/clear_txt.svg" alt="clearAll" />
                                    </Tippy>
                                </button>
                            </div>
                        </div>

                        <div className="row m-2">
                            <div className={`col-12 text-center ${styles.countBtns}`}>

                                <button type='submit'>
                                    Count Words
                                </button>

                                <button type='button' className={`${styles.beepingBtn}`}>Check Grammar</button>
                            </div>
                        </div>
                    </form>
                </div>

                <div className={`col-11 ${styles.othertoolBtnsBox}`}>
                    <div className="col-8">
                        <button>Try Other Relevant Tools</button>
                    </div>

                    <div className={`col-12 p-2 ${styles.otherBtnBox}`}>
                        <Link to={'/SpellChecker'}>
                            <button className={`${styles.othertoolBtns}`}>Spell Checker</button>
                        </Link>
                        <Link to={'/UpperLower'}>
                            <button className={`${styles.othertoolBtns}`}>Upper to Lower Case</button>
                        </Link>
                        <Link to={'/WordCombiner'}>
                            <button className={`${styles.othertoolBtns}`}>Word Combiner</button>
                        </Link>
                    </div>
                </div>
            </div >

            {
                showResult ? <div ref={resultRef}>
                    <Result Counter={Counter} textareaVal={textareaVal} setshowResult={setshowResult} mainTool={mainTool} resetField={resetField} />
                </div> : ""
            }
            <ToolDesc />
        </>
    )
}
