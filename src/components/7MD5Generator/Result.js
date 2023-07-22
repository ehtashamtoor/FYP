import React, { useState } from 'react'
import styles from './MD5Generator.module.css'

import Tippy from '@tippyjs/react';
import 'tippy.js/dist/tippy.css';

import { Link } from 'react-router-dom';


//libraries

export const Result = ({ FormattedResult, setshowResult, settextAreaVal, mainTool }) => {
    let [isCopy, setisCopy] = useState(false);

    const handleCopy = (text) => {
        console.log(text)
        copyTextToClipboard(text)
            .then(() => {
                setisCopy(true);
                setTimeout(() => {
                    setisCopy(false)
                }, 1000);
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

    // scroll to Main Tool
    const scrollToMain = (MainToolRef) => {

        setTimeout(() => {
            if (!MainToolRef.current) return

            MainToolRef.current.scrollIntoView({ behaviour: "smooth" });
            setshowResult(false);
            settextAreaVal("");
        }, 300);
    }
    return (
        <>
            <div className="col-md-9 col-12 m-2">
                <p className='col-12 text-center fw-bold fs-5 my-3'>Result</p>

                <div className={`col-12 ${styles.share_options} bg-white p-4`}>
                    <div className="row m-0">
                        <div className={`col-md-2 col-sm-3 col-4 ${styles.bod1} p-2 border-bottom-0 border-right-0 fw-bold`}>
                            OriginalText
                        </div>
                        <div className={`col-md-9 col-sm-7 col-8 ${styles.bod1} p-2 border-bottom-0 border-right-0 text-break`}>
                            <div className={`${styles.text_gray}`}>
                                {FormattedResult.originalText}
                            </div>

                            <div className={`d-none ${styles.copyBtnAppear} p-0`}>
                                <Tippy content={isCopy ? "Copied" : "Copy to Clipboard"} hideOnClick={false}>
                                    <button className={`${styles.copyAllBtn} border-0`} onClick={() => {
                                        handleCopy(FormattedResult.originalText);
                                    }}></button>
                                </Tippy>
                            </div>
                        </div>
                        <div className={`col-md-1 col-sm-2 ${styles.bod1} ${styles.copyBtnHide} p-0 border-bottom-0 d-flex align-items-center justify-content-center`}>
                            <Tippy content={isCopy ? "Copied" : "Copy to Clipboard"} hideOnClick={false}>
                                <button className={`${styles.copyAllBtn} border-0`} onClick={() => {
                                    handleCopy(FormattedResult.originalText);
                                }}></button>
                            </Tippy>
                        </div>
                    </div>

                    <div className="row m-0">
                        <div className={`col-md-2 col-sm-3 col-4 ${styles.bod1} ${styles.bg_gray} p-2 border-bottom-0 border-right-0 fw-bold`}>
                            MD5
                        </div>
                        <div className={`col-md-9 col-sm-7 col-8 ${styles.bod1} ${styles.bg_gray} p-2 border-bottom-0 border-right-0 text-break`}>
                            <div className={`${styles.text_gray}`}>
                                {FormattedResult.md5}
                            </div>
                            <div className={`d-none ${styles.copyBtnAppear}`}>

                                <Tippy content={isCopy ? "Copied" : "Copy to Clipboard"} hideOnClick={false}>
                                    <button className={`${styles.copyAllBtn} border-0`} onClick={() => {
                                        handleCopy(FormattedResult.md5);
                                    }}></button>
                                </Tippy>

                            </div>
                        </div>
                        <div className={`col-md-1 col-sm-2 ${styles.bod1} ${styles.bg_gray} ${styles.copyBtnHide} p-0 border-bottom-0 d-flex align-items-center md_none justify-content-center`}>
                            <Tippy content={isCopy ? "Copied" : "Copy to Clipboard"} hideOnClick={false}>
                                <button className={`${styles.copyAllBtn} border-0 bg-transparent`} onClick={() => {
                                    handleCopy(FormattedResult.md5);
                                }}></button>
                            </Tippy>
                        </div>
                    </div>

                    <div className="row m-0">
                        <div className={`col-md-2 col-sm-3 col-4 ${styles.bod1}  p-2 border-bottom-0 border-right-0 fw-bold`}>Base64</div>
                        <div className={`col-md-9 col-sm-7 col-8 ${styles.bod1} p-2 border-bottom-0 border-right-0 text-break`}>
                            <div className={`${styles.text_gray}`}>
                                {FormattedResult.base64}
                            </div>
                            <div className={`d-none ${styles.copyBtnAppear}`}>
                                <Tippy content={isCopy ? "Copied" : "Copy to Clipboard"} hideOnClick={false}>
                                    <button className={`${styles.copyAllBtn} border-0 bg-transparent`} onClick={() => {
                                        handleCopy(FormattedResult.base64);
                                    }}></button>
                                </Tippy>
                            </div>
                        </div>
                        <div className={`col-md-1 col-sm-2 ${styles.bod1} ${styles.copyBtnHide} p-0 border-bottom-0 d-flex align-items-center justify-content-center`}>
                            <Tippy content={isCopy ? "Copied" : "Copy to Clipboard"} hideOnClick={false}>
                                <button className={`${styles.copyAllBtn} border-0 bg-transparent`} onClick={() => {
                                    handleCopy(FormattedResult.base64);
                                }}></button>
                            </Tippy>
                        </div>
                    </div>

                    <div className="row m-0">
                        <div className={`col-md-2 col-sm-3 col-4 ${styles.bod1} ${styles.bg_gray} p-2 border-right-0 fw-bold`}>Sha1</div>
                        <div className={`col-md-9 col-sm-7 col-8 ${styles.bod1} ${styles.bg_gray} p-2 border-right-0 text-break`}>
                            <div className={`${styles.text_gray}`}>
                                {FormattedResult.sha1}
                            </div>
                            <div className={`d-none ${styles.copyBtnAppear}`}>
                                <Tippy content={isCopy ? "Copied" : "Copy to Clipboard"} hideOnClick={false}>
                                    <button className={`${styles.copyAllBtn} border-0 bg-transparent`} onClick={() => {
                                        handleCopy(FormattedResult.sha1);
                                    }}></button>
                                </Tippy>
                            </div>
                        </div>
                        <div className={`col-md-1 col-sm-2 ${styles.bod1} ${styles.bg_gray} ${styles.copyBtnHide} p-0 d-flex align-items-center md_none justify-content-center`}>
                            <Tippy content={isCopy ? "Copied" : "Copy to Clipboard"} hideOnClick={false}>
                                <button className={`${styles.copyAllBtn} border-0 bg-transparent`} onClick={() => {
                                    handleCopy(FormattedResult.sha1);
                                }}></button>
                            </Tippy>
                        </div>
                    </div>
                    <div className="text-center">
                        <Link to='/md5' className={`${styles.tool_btn} px-3 text-white border-0 mt-3 d-inline-flex align-items-center justify-content-center`} onClick={() => {
                            scrollToMain(mainTool);
                        }}>
                            Generate More
                        </Link>
                    </div>
                </div>

            </div>
        </>
    )
}
