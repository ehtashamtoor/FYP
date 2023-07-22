import React, { useState, useEffect, useRef } from 'react'
import styles from './SpellChecker.module.css'
import { Link } from 'react-router-dom';

import Tippy from '@tippyjs/react';
import 'tippy.js/dist/tippy.css';

import { Tooltip } from 'react-tippy';
import 'react-tippy/dist/tippy.css'

import { useReactToPrint } from 'react-to-print';

export const Result = ({ FormattedText, setFormattedText, WordCount, setWordCount,  CharCount, setCharCount, ReadTime, setshowResult, MainTool, setTextareaVal }) => {

    // Humans and animels are the best creations of Almighty ALLAH but human at most are the best of best from all the creationns living on the planat Earth.

    // console.log(ReadTime);
    let [mistakes, setmistakes] = useState(0);
    let [customWord, setcustomWord] = useState("");
    let [isCopy, setisCopy] = useState(false);

    let PrintText = useRef();
    let handlePrint = useReactToPrint({
        content: () => PrintText.current,
    });

    useEffect(() => {
        let spellErrors = FormattedText.filter((statsObj, i) => {
            if (statsObj.misspelled === true) {
                statsObj.index = i;
                return statsObj;
            }
            return null
        })
        // console.log(spellErrors);
        setmistakes(spellErrors.length);
    }, [FormattedText])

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

    // download txt  file
    const DownloadtxtFile = (text, e) => {

        let txttoCopy = "";
        text.map((statsObj) => {
            txttoCopy += statsObj.word + " ";
        }).join("")

        console.log(txttoCopy);

        const BlobObj = new Blob([txttoCopy], { type: "text/plain" });

        const downloadURL = window.URL.createObjectURL(BlobObj);

        e.currentTarget.download = "Spell-checker";
        e.currentTarget.href = downloadURL;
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

                <div className={`p-0 mx-2 ${styles.text_stats} d-flex justify-content-md-start justify-content-center`}>
                    <div>
                        <div className={`bg-white d-inline-flex my-1 align-items-center px-1 ${styles.statsDiv}`}>
                            Spelling Mistake{" "}
                            <span className={`fw-bold ${styles.Smistakes}`}>
                                {
                                    mistakes
                                }
                            </span>
                        </div>
                        <div className={`bg-white d-inline-flex my-1 justify-content-around align-items-center px-1 ${styles.statsDiv}`}>
                            Reading Time{" "}
                            <span className={`px-1 fw-bold ${styles.read_speak}`} id="ReadingTime">
                                {ReadTime.minutes === 0 ? 1 : ReadTime.minutes} Min
                            </span>
                        </div>
                        <div className={`bg-white d-inline-flex my-1 justify-content-around align-items-center px-1 ${styles.statsDiv}`}>
                            Speak Time{" "}
                            <span className={`px-1 fw-bold ${styles.read_speak}`} id="SpeakTime">
                                1 Min
                            </span>
                        </div>
                    </div>

                </div>

                <div className={`col-12 mx-2 p-3 ${styles.resultsWrapper}`}>
                    <div className={`${styles.results} p-1`} ref={PrintText}>
                        {
                            FormattedText.map((statsObj, i) => {
                                return <div className='d-inline-block' key={i}>
                                    {statsObj.misspelled ?
                                        <Tooltip arrow arrowSize='big' className={`${styles.tip}`}
                                            interactive
                                            html={
                                                <div className={`${styles.TooltipBox}`} >
                                                    <div className={`${styles.origWordBox}`}>
                                                        <span className={`${styles.BtnShape}`}>Original Word</span>
                                                        <span>{statsObj.word}</span>
                                                    </div>
                                                    <div className={`${styles.origWordBox}`}>
                                                        <span className={`${styles.BtnShape}`}>Suggestions</span>
                                                        {
                                                            statsObj.suggestions.map((suggestion, index) => {
                                                                return <span key={index} className={`${styles.suggestion} ${styles.BtnShape}`} onClick={() => {
                                                                    statsObj.misspelled = false;
                                                                    if (statsObj.word.includes(".")) {
                                                                        statsObj.word = suggestion + ".";

                                                                    } else {
                                                                        statsObj.word = suggestion;
                                                                    }
                                                                    setFormattedText([...FormattedText]);
                                                                }}>{suggestion} </span>
                                                            })
                                                        }
                                                    </div>
                                                    <div className={`${styles.customWordBox}`}>
                                                        <p className='m-0'>Use custom word</p>
                                                        <input type="text" value={customWord} onChange={(e) => { setcustomWord(e.target.value) }} />
                                                        <button onClick={() => {
                                                            statsObj.misspelled = false;
                                                            statsObj.word = customWord;
                                                            setcustomWord("");
                                                            setFormattedText([...FormattedText])
                                                        }}>Use</button>
                                                    </div>
                                                </div>
                                            }> <span className={`${styles.red} ${styles.correctDiv}`} >{statsObj.word} &nbsp;</span></Tooltip>

                                        :

                                        <span>{statsObj.word}&nbsp;</span>}
                                </div>
                            })
                        }
                    </div>

                    <div className={`col-md-12 mx-2 p-2 bg-white d-flex justify-content-between ${styles.rewrite_count} border-top-0`}>
                        <div className={`${styles.speak_search} bg-white d-flex align-items-center`}>
                            <div className={`${styles.speak_search_icon}`} />
                            <Link to={'/TexttoSpeech'} className='text-dark'>
                                <span>Text To Speech</span>
                            </Link>
                        </div>
                        <div className="d-flex re_limit_count my-2 fw-bold fs-6">
                            <div className="mx-3">
                                Total Words: <span className={`${styles.red}`}>{WordCount}</span>
                            </div>
                            <div>
                                Total Characters: <span className={`${styles.red}`}>{CharCount}</span>
                            </div>
                        </div>
                    </div>
                </div>



                <div className={`col-md-12 mx-2 p-4 bg-white d-flex flex-wrap justify-content-md-between justify-content-center ${styles.share_options} border-top-0`}>
                    <div className={`${styles.share_options_btns} row mx-0 align-items-center`}>
                        <Tippy content="Try Again">
                            <a className={`d-inline-flex ${styles.pc_tryagain}`} onClick={(e) => {
                                scrollToMain(MainTool);
                            }}></a>
                        </Tippy>

                        <Tippy content="Print">
                            <a className={`d-inline-flex ${styles.pc_print}`} onClick={() => {
                                handlePrint();
                            }}></a>
                        </Tippy>

                        <Tippy content="Download">
                            <a className={`d-inline-flex ${styles.pc_download}`} onClick={(e) => { DownloadtxtFile(FormattedText, e) }}></a>
                        </Tippy>

                        <Tippy content={isCopy ? "Copied" : "Copy to Clipboard"} hideOnClick={false}>
                            <a className={`d-inline-flex ${styles.pc_copy}`} onClick={() => {
                                handleCopy(FormattedText);
                            }}></a>
                        </Tippy>

                    </div>
                    <div className={`d-inline-flex justify-content-center align-items-center flex-wrap ${styles.further_process}`}>
                        <Link to={'/PlagiarismChecker'}>
                            <button>
                                Check Plagiarism
                            </button>
                        </Link>
                        <Link to={'/ArticleRewritter'}>
                            <button>
                                Rephrase It
                            </button>
                        </Link>
                    </div>
                </div>
            </div>
        </>
    )
}
