import React, { useState } from 'react'
import styles from './WordCombiner.module.css'

import Tippy from '@tippyjs/react';
import 'tippy.js/dist/tippy.css';

export const Result = ({ combinations }) => {

    const [isCopy, setisCopy] = useState(false);
    const [isDownload, setisDownload] = useState(false);

    // download txt  file
    const DownloadtxtFile = (text, e) => {
        const BlobObj = new Blob([text.join('\n')], { type: "text/plain" });

        const downloadURL = window.URL.createObjectURL(BlobObj);

        e.currentTarget.download = "Word-Combiner";
        e.currentTarget.href = downloadURL;
        setisDownload(true);
        setTimeout(() => {
            setisDownload(false)
        }, 1500);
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
            <div className="col-md-9 col-12 m-2">
                <p className='col-12 text-center fw-bold fs-5 my-3'>Result</p>

                <div className={`col-12 ${styles.share_options} bg-white px-4 pt-4`}>
                    <div className="row m-0">
                        <div className={`${styles.or_combi}`}>
                            <span>
                                {combinations.length}
                            </span>
                            {"    "}
                            Combination Merged
                        </div>
                        <div className={`col-12 ${styles.comb_res} my-4 text-left`}>
                            {
                                combinations.map((word, index) => {
                                    return <div key={index}>
                                        {
                                            word
                                        }
                                    </div>
                                })
                            }
                        </div>
                    </div>
                    <div className={`col pb-4 text-center ${styles.share_options_btns}`}>

                        <Tippy content={isCopy ? "Copied" : "Copy to Clipboard"} hideOnClick={false}>
                            <a className={`d-inline-flex m-1 ${styles.ar_copy}`} onClick={(e) => {
                                handleCopy(combinations.join(""));
                            }}></a>
                        </Tippy>

                        <Tippy content={isDownload ? "Downloaded" : "Download"} hideOnClick={false}>
                            <a className={`d-inline-flex m-1 ${styles.ar_download}`} onClick={(e) => {
                                DownloadtxtFile(combinations, e);
                            }} ></a>
                        </Tippy>
                    </div>
                </div>
            </div>
        </>
    )
}
