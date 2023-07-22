import React, { useState, useEffect } from 'react'
import styles from './TexttoSpeech.module.css'
import { ToolDesc } from './ToolDesc';

import Tippy from '@tippyjs/react';
import 'tippy.js/dist/tippy.css';

export const TexttoSpeech = () => {
    let [textareaVal, setTextareaVal] = useState("");

    useEffect(() => {
        window.scrollTo(0, 0)
    }, []);

    return (
        <>
            <div className={`col-md-9 col-12 mt-2 m-2 ${styles.toolWrapper}`}>
                <div className={`col-12 p-2 ${styles.Heading} text-center`}>
                    <h4>
                        Text To Speech
                    </h4>
                </div>

                <div className={`col-12 p-4 ${styles.ToolMain}`}>
                    <p className='text-center'>
                        Text to speech is an online hassle-free utility that converts the text entered by the user to voice. Just type your text or upload a file, select a language, and click the ‘Play’ button.
                    </p>

                    <form action="" className={`${styles.form}`}>

                        <div className={`form-outline m-auto ${styles.textarea}`}>
                            <textarea className={`form-control ${styles.text}`} rows="12" cols="50" placeholder='Click Play button to listen to this text. You may edit this text here, or upload a file such as text, pdf or e-book'
                                value={textareaVal}
                                onChange={(e) => { setTextareaVal(e.target.value) }}>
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
                                <button className='border-0' onClick={() => { setTextareaVal("") }}>
                                    <Tippy content="Clear?">

                                        <img src="https://smallseotools.com/webimages/clear_txt.svg" alt="clearAll" />
                                    </Tippy>
                                </button>
                            </div>
                        </div>

                        <div className={`border1 border-top-0 p-3 row mx-0 align-items-center ${styles.formatSelects}`}>
                            <select className={`m-1`}>
                                <option value="Microsoft David Desktop - English (United States)">
                                    English (United States) Male
                                </option>
                                <option value="Microsoft Zira Desktop - English (United States)">
                                    English (United States) Female
                                </option>
                                <option value="Google UK English Female">English, UK, Female</option>
                                <option value="Google UK English Male">English, UK, Male **</option>
                                <option value="Google Deutsch">Google Deutsch</option>
                                <option value="Google US English">English, US</option>
                                <option value="Google español">Google español</option>
                                <option value="Google español de Estados Unidos">
                                    Google español de Estados Unidos
                                </option>
                                <option value="Google français">Google français</option>
                                <option value="Google हिन्दी">Google हिन्दी</option>
                                <option value="Google Bahasa Indonesia">Google Bahasa Indonesia</option>
                                <option value="Google italiano">Google italiano</option>
                                <option value="Google 日本語">Google 日本語</option>
                                <option value="Google 한국의">Google 한국의</option>
                                <option value="Google Nederlands">Google Nederlands</option>
                                <option value="Google polski">Google polski</option>
                                <option value="Google português do Brasil">
                                    Google português do Brasil
                                </option>
                                <option value="Google русский">Google русский</option>
                            </select>
                            <select className="m-1" id="voice_speed">
                                <option value={1} selected="">
                                    Select Speed
                                </option>
                                <option value={1}>1</option>
                                <option value={2}>2</option>
                                <option value={3}>3</option>
                                <option value={4}>4</option>
                                <option value={5}>5</option>
                                <option value={6}>6</option>
                                <option value={7}>7</option>
                                <option value={8}>8</option>
                                <option value={9}>9</option>
                                <option value={10}>10</option>
                            </select>
                            <select className="m-1" id="voice_pitch">
                                <option value="0.5" selected="">
                                    Select Pitch
                                </option>
                                <option value="0.5">0.5</option>
                                <option value={1}>1</option>
                                <option value="1.5">1.5</option>
                                <option value={2}>2</option>
                                <option value="2.5">2.5</option>
                                <option value={3}>3</option>
                                <option value="3.5">3.5</option>
                                <option value={4}>4</option>
                                <option value="4.5">4.5</option>
                                <option value={5}>5</option>
                                <option value="5.5">5.5</option>
                                <option value={6}>6</option>
                                <option value="6.5">6.5</option>
                                <option value={7}>7</option>
                                <option value="7.5">7.5</option>
                                <option value={8}>8</option>
                                <option value="8.5">8.5</option>
                                <option value={9}>9</option>
                                <option value="9.5">9.5</option>
                                <option value={10}>10</option>
                                <option value="10.5">10.5</option>
                                <option value={11}>11</option>
                                <option value="11.5">11.5</option>
                                <option value={12}>12</option>
                                <option value="12.5">12.5</option>
                                <option value={13}>13</option>
                                <option value="13.5">13.5</option>
                                <option value={14}>14</option>
                                <option value="14.5">14.5</option>
                                <option value={15}>15</option>
                                <option value="15.5">15.5</option>
                                <option value={16}>16</option>
                                <option value="16.5">16.5</option>
                                <option value={17}>17</option>
                                <option value="17.5">17.5</option>
                                <option value={18}>18</option>
                                <option value="18.5">18.5</option>
                                <option value={19}>19</option>
                                <option value="19.5">19.5</option>
                                <option value={20}>20</option>
                            </select>
                        </div>
                    </form>

                </div>
                <div className="row m-2">
                    <div className={`col-12 text-center ${styles.countBtns}`}>
                        <button style={{ width: "fit-content" }}>
                            <img src="https://smallseotools.com/webimages/tts-play.svg" alt="playBtn" />
                        </button>
                        <button >Reset</button>
                    </div>
                </div>

                <div className={`col-11 pb-4 ${styles.othertoolBtnsBox}`}>
                    <div className="col-8">
                        <button>Try Other Relevant Tools</button>
                    </div>

                    <div className={`col-12 p-2 ${styles.otherbtns}`}>
                        <button className={`${styles.othertoolBtns}`}>Plagiarism Checker</button>
                        <button className={`${styles.othertoolBtns}`}>Merge PDF</button>
                    </div>
                </div>
            </div>

            <ToolDesc />
        </>
    )
}
