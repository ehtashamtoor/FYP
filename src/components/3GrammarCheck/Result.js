import React, { useState, useRef } from 'react'
import styles from './GrammarCheck.module.css'
import { Link, useNavigate } from 'react-router-dom';

import Tippy from '@tippyjs/react';
import 'tippy.js/dist/tippy.css';

import { useReactToPrint } from 'react-to-print';

export const Result = ({ WordCount, setWordCount, CharCount, setCharCount, setshowResult, setTextareaVal, MainTool, ReadTime }) => {

    let navigate = useNavigate();
    let PrintText = useRef();

    const [isCopy, setisCopy] = useState(false);
    const [isDownload, setisDownload] = useState(false);

    const scrollToMain = (MainToolRef) => {

        setTimeout(() => {
            if (!MainToolRef.current) return

            MainToolRef.current.scrollIntoView({ behaviour: "smooth" });

            setshowResult(false);
            setTextareaVal("");
            setWordCount(0);
            setCharCount(0);
        }, 300);
    }

    // handling print
    let handlePrint = useReactToPrint({
        content: () => PrintText.current,
    });
    // Download txt  file
    const DownloadtxtFile = (text, e) => {
        const BlobObj = new Blob([text], { type: "text/plain" });

        const downloadURL = window.URL.createObjectURL(BlobObj);

        e.currentTarget.download = "Grammar-Checker";
        e.currentTarget.href = downloadURL;
        setisDownload(true);
        setTimeout(() => {
            setisDownload(false)
        }, 1500);
    }

    // handles copy to clipboard
    const handleCopy = (text) => {
        let txttoCopy = "";
        text.map((statsObj) => {
            txttoCopy += statsObj.word + " ";
        })

        // console.log(txttoCopy);
        copyTextToClipboard(txttoCopy)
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
            <div className="col-md-9 col-12 m-2">
                <p className='col-12 text-center fw-bold fs-5 my-3'>Result</p>

                <div className={`p-0 mx-2 ${styles.text_stats} d-flex justify-content-start`}>
                    <div>

                        <div className={`bg-white d-inline-flex my-1 align-items-center px-1 ${styles.statsDiv}`}>
                            Grammar Mistake{" "}
                            <span className={`px-1 fw-bold ${styles.Gmistakes}`}>
                                1
                            </span>
                        </div>
                        <div className={`bg-white d-inline-flex my-1 align-items-center px-1 ${styles.statsDiv}`}>
                            Spelling Mistake{" "}
                            <span className={`px-1 fw-bold ${styles.Smistakes}`}>
                                4
                            </span>
                        </div>
                        <div className={`bg-white d-inline-flex my-1 align-items-center px-1 ${styles.statsDiv}`}>
                            Reading Time{" "}
                            <span className={`px-1 fw-bold ${styles.read_speak}`} id="ReadingTime">
                                {ReadTime.minutes === 0 ? 1 : ReadTime.minutes} Min
                            </span>
                        </div>
                        <div className={`bg-white d-inline-flex my-1 align-items-center px-1 ${styles.statsDiv}`}>
                            Speak Time{" "}
                            <span className={`px-1 fw-bold ${styles.read_speak}`} id="SpeakTime">
                                1 Min
                            </span>
                        </div>
                    </div>

                </div>

                <div className={`col-12 mx-2 p-3 ${styles.resultsWrapper}`}>
                    <div className={`${styles.results} p-1`} ref={PrintText}>
                        <span>
                            Paste your own text here and click the 'Check Grammar' button. Click the colored phrases for details on potential errors. Or use this text too see an few of of the problems that Smallseotools can detecd. What do you think of grammar checkers? Please not that they are not perfect.
                        </span>
                    </div>

                    <div className={`col-md-12 mx-2 p-2 bg-white d-flex justify-content-between ${styles.rewrite_count} border-top-0`}>
                        <div className={`${styles.speak_search} bg-white d-flex align-items-center`}>
                            <div className={`${styles.speak_search_icon}`} />
                            <Link to={'/TexttoSpeech'} className="text-black">
                                <span>Text To Speech</span>
                            </Link>
                        </div>
                        <div className="d-flex re_limit_count my-2 fw-bold fs-6">
                            <div className="mx-3">
                                Total Words: <span className={`${styles.red}`}>
                                    {WordCount}
                                </span>
                            </div>
                            <div>
                                Total Characters: <span className={`${styles.red}`}>
                                    {CharCount}
                                </span>
                            </div>
                        </div>
                    </div>
                </div>



                <div className={`col-md-12 mx-2 p-4 bg-white d-flex justify-content-between ${styles.share_options} border-top-0`}>
                    <div className={`${styles.share_options_btns} row mx-0 align-items-center`}>

                        <Tippy content="Try Again">
                            <a className={`d-inline-flex ${styles.pc_tryagain}`} onClick={(e) => {
                                scrollToMain(MainTool);
                            }}></a>
                        </Tippy>

                        <Tippy content="Share">
                            <a className={`d-inline-flex ${styles.pc_share}`}></a>

                        </Tippy>

                        <Tippy content="Print">
                            <a className={`d-inline-flex ${styles.pc_print}`} onClick={() => {
                                handlePrint();
                            }}></a>
                        </Tippy>

                        <Tippy content="Download">
                            <a className={`d-inline-flex ${styles.pc_download}`}></a>
                        </Tippy>

                        <Tippy content={isCopy ? "Copied" : "Copy to Clipboard"} hideOnClick={false}>
                            <a className={`d-inline-flex ${styles.pc_copy}`} onClick={() => {

                            }}></a>

                        </Tippy>

                    </div>
                    <div className={`d-inline-flex justify-content-center align-items-center ${styles.further_process}`}>
                        <button className="" onClick={() => {
                            navigate('/PlagiarismChecker')
                        }}>
                            Check Plagiarism
                        </button>
                        <button className="" onClick={() => {
                            navigate('/ArticleRewritter')
                        }}>
                            Rewrite Content
                        </button>
                    </div>
                </div>

            </div>
        </>
    )
}
