import React, { useState, useEffect } from 'react'
import styles from './ImgtoText.module.css'
import { Result } from './Result'

import { ToolDesc } from './ToolDesc'

export const ImgtoText = () => {
    const [showResult, setShowResult] = useState(false);
    useEffect(() => {
        window.scrollTo(0, 0)
    }, []);


    return (
        <>
            <div className={`col-md-9 col-12 mt-2 m-2 ${styles.toolWrapper}`}>

                <div className={`col-12 p-2 ${styles.Heading} text-center`}>
                    <h4>
                        Image to Text Converter
                    </h4>
                </div>

                <div className={`col-12 pb-1 text-center ${styles.ToolMain}`}>
                    <p className='m-4'>
                        To extract text from image, we introduce a free online OCR (Optical Character Recognition) service. Upload a photo to the image to text converter online, click on convert and get your text file instantly.
                    </p>

                    <div className={`col-12 m-auto p-3 text-center ${styles.Box}`}>
                        <div className={`p-2 bg-white`}>
                            <div className={`pt-5 ${styles.BoxContent}`}>
                                <img src="https://smallseotools.com/webimages/drag_upload.svg" alt="uploadicon" />
                                <p style={{ color: "#6178A5" }} className={`fw-bold fs-5`}>
                                    <i>Drop your files here!</i>
                                </p>
                                <p className='m-auto' style={{ backgroundColor: "#F6F8FA", width: "130px", fontSize: "12px", padding: "6px 0" }}>
                                    <span>JPG, JPEG, or PNG</span>
                                </p>

                                <div className={`${styles.fileBtns} pt-2`}>
                                    <label htmlFor="fileupload" className={`text-white ${styles.uploadBtn}`}>
                                        <img src="https://smallseotools.com/webimages/upload_file.svg" alt="paperClip" />
                                        <input type="file" accept='.txt, .doc,.docx,.odt,.tex,.pdf,.rtf' className='d-none' id='fileupload' />
                                        <span className='m-1 fs-10'>Upload File</span>
                                    </label>

                                    <button className={`m-1 ${styles.uploadBtns}`}><img src="https://smallseotools.com/webimages/dropbox.svg" alt="dropBox" className='img-fluid' /></button>

                                    <button className={`${styles.uploadBtns}`}><img src="https://smallseotools.com/webimages/google-drive.svg" alt="Googledrive" className='img-fluid' /></button>
                                </div>

                                <p className='fs-7 text-black'>(Max Size 1MB)</p>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="row m-2">
                    <div className={`col-12 text-center ${styles.convertBtn}`}>
                        <button onClick={(e) => {
                            e.preventDefault()
                            setShowResult(true)
                        }}>Convert to Text</button>
                    </div>
                </div>
            </div>

            {
                showResult ? <Result /> : ""
            }
            <ToolDesc />
        </>
    )
}
