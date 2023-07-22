import React, { useState } from 'react'
import styles from './jpg-word.module.css'

import fileImg from './files.svg'
import { ToolDesc } from './ToolDesc'
import { Result } from './Result'

import Tippy from '@tippyjs/react';
import 'tippy.js/dist/tippy.css';

export const JpgToWord = () => {
    const [showResult, setShowResult] = useState(false);

    return (
        <>
            <div className={`col-md-9 col-12 mt-2 m-2 pb-3 ${styles.toolWrapper}`}>

                <div className={`col-12 p-2 ${styles.Heading} text-center`}>
                    <h4>
                        JPG to Word
                    </h4>
                </div>

                <div className={`col-12 p-4 text-center ${styles.ParaMain}`}>

                    <p>Online JPG to Word converter allows you to turn single or multiple images into word documents in a few seconds.</p>

                </div>

                <form action="">
                    <div className={`col-11 m-auto p-md-5 p-2 ${styles.ToolMain}`}>

                        {
                            showResult ? <Result />
                                :
                                <div className={`col-md-8 col-12 m-auto p-md-3 p-0 text-center ${styles.Box}`}>
                                    <img src={fileImg} alt="fileimg" className='img-fluid' />
                                    <h4>Drag & Drop file here</h4>
                                    <p className='position-relative'>
                                        <span className={`${styles.OrLines} position-relative`}>OR</span>
                                    </p>

                                    <div className={`${styles.fileBtns} pt-2`}>
                                        <label htmlFor="fileupload" className={`text-white ${styles.uploadBtn}`}>
                                            <input type="file" accept='.txt, .doc,.docx,.odt,.tex,.pdf,.rtf' className='d-none' id='fileupload' />
                                            <span className='m-1 fs-10'>Upload File</span>
                                        </label>
                                    </div>

                                    <div>
                                        <button className={`m-2 ${styles.uploadBtns}`}>
                                            <Tippy content="Upload from DropBox">
                                                <img src="https://smallseotools.com/webimages/dropbox.svg" alt="dropBox" />
                                            </Tippy>

                                        </button>
                                        <button className={styles.uploadBtns}>
                                            <Tippy content="Upload from Google Drive">
                                                <img src="https://smallseotools.com/webimages/google-drive.svg" alt="Googledrive" />
                                            </Tippy>

                                        </button>
                                    </div>

                                    <p>Make Jpg files easy to read by converting them to DOCX.</p>
                                </div>
                        }

                    </div>

                    {
                        showResult ? ""
                            :
                            <div className="row m-2">
                                <div className={`col-12 text-center ${styles.countBtns}`}>
                                    <button onClick={(e) => {
                                        e.preventDefault();
                                        setShowResult(true);
                                    }}>Convert Now</button>
                                </div>
                            </div>
                    }
                </form>


                <div className={`col-11 ${styles.othertoolBtnsBox}`}>
                    <div className="col-8">
                        <button>Try Other Relevant Tools</button>
                    </div>

                    <div className={`col-12 p-2 ${styles.otherBtnBox}`}>
                        <button className={`${styles.othertoolBtns}`}>PDF To JPG</button>
                        <button className={`${styles.othertoolBtns}`}>Unlock PDF</button>
                        <button className={`${styles.othertoolBtns}`}>Word to PDF</button>
                    </div>
                </div>
            </div>

            <ToolDesc />

        </>

    )
}
