import React, { useState } from 'react'
import styles from './LockPDF.module.css'

import { ToolDesc } from './ToolDesc'
import { Result } from './Result'

import Tippy from '@tippyjs/react';
import 'tippy.js/dist/tippy.css';

export const LockPDF = () => {
    const [files, setFiles] = useState([]);
    const [isFileSelected, setisFileSelected] = useState(false);

    const [showResult, setShowResult] = useState(false);
    const [PassCompo, setPassCompo] = useState();

    const changeHandler = (e) => {
        const choosenFiles = Array.prototype.slice.call(e.target.files);
        if (files.length === 0) {
            setFiles(choosenFiles)
            console.log("File uploaded")
        } else {
            setFiles([...files, ...choosenFiles])
            console.log("phela di files")
        }
        setisFileSelected(true);

    }

    // -----------------------------------Function for readable file size-----------------------------
    const formatFileSize = function (bytes) {
        const sufixes = ['B', 'KB', 'MB', 'GB', 'TB'];
        const i = Math.floor(Math.log(bytes) / Math.log(1024));
        return `${(bytes / Math.pow(1024, i)).toFixed(2)} ${sufixes[i]}`;
    };

    return (
        <>
            <div className={`col-md-9 col-12 mt-2 m-2 pb-3 ${styles.toolWrapper}`}>

                <div className={`col-12 p-2 ${styles.Heading} text-center`}>
                    <h4>
                        Password Protect PDF
                    </h4>
                </div>

                <div className={`col-12 p-4 text-center ${styles.ParaMain}`}>

                    <p>Password protect PDF tool is the best option that a user can find over the web to lock PDF without any hassle..</p>

                </div>

                <form action="">
                    <div className={`col-11 m-auto p-md-4 p-2 ${styles.ToolMain}`}>

                        {
                            isFileSelected ? <div className={`col-12 m-auto p-0 text-center ${styles.resultWrapper}`} id="preview">
                                <div className={`d-flex align-items-center justify-content-md-end justify-content-center px-2 ${styles.top_uploading} ${styles.bod1}`}>
                                    <div id="add_multiple_files">
                                        <Tippy content="Add More Files" className={styles.tippy}>
                                            <label
                                                className={`m-1 ${styles.more_btn} text-white rounded-circle ${styles.aca_add_btn}`}
                                                htmlFor="fileUpload2">
                                                <input className="d-none" id="fileUpload2" accept=".pdf" multiple name="fileUpload[]" type="file" onChange={changeHandler} />
                                                +
                                                <div className={`${styles.badge} ${styles.aca_files_count}`}>
                                                    {files.length}
                                                </div>
                                            </label>
                                        </Tippy>
                                    </div>
                                    <button className={`m-1 d-flex align-items-center justify-content-center ${styles.uploadBtns}`}>
                                        <Tippy content="Upload from DropBox" className={styles.tippy}>
                                            <img src="https://smallseotools.com/webimages/dropbox.svg" alt="dropBox" />
                                        </Tippy>

                                    </button>
                                    <button className={`d-flex align-items-center justify-content-center ${styles.uploadBtns}`}>
                                        <Tippy content="Upload from Google Drive" className={styles.tippy}>
                                            <img src="https://smallseotools.com/webimages/google-drive.svg" alt="Googledrive" />
                                        </Tippy>
                                    </button>
                                </div>

                                <div className={`row m-0 bg-white ${styles.img_upload_area} align-items-center justify-content-center ${styles.append_image_box}`}>

                                    {
                                        files.map((file, fileIndex) => {
                                            return <div className={`${styles.img_box}`} key={fileIndex}>
                                                <Tippy content={file.name} className={styles.tippy}>

                                                    <div className={`${styles.bod1} ${styles.img_box1}`}>
                                                        <canvas
                                                            id="pdf-box1"
                                                            className={`img-fluid w-100 ${styles.img_box2}`}
                                                            height={160}
                                                            width={84}
                                                            data-value="1672548080!!roshu!!Ehtasham Toor CV-1.pdf"
                                                        />
                                                        <span className="">{formatFileSize(file.size)}</span>
                                                    </div>
                                                </Tippy>
                                                <span className={`${styles.text_truncate} w-100 d-inline-block`}>
                                                    {file.name}
                                                </span>
                                                <img
                                                    src="https://smallseotools.com/webimages/range_cross.svg"
                                                    className={`${styles.remove_img}`}
                                                    alt=''
                                                />
                                            </div>
                                        })
                                    }
                                </div>
                            </div>

                                :

                                PassCompo ? <div className={`col-12 m-auto p-0 text-center ${styles.resultWrapper}`}>

                                    <div className={`row m-0 bg-white ${styles.img_upload_area} align-items-center justify-content-center ${styles.append_image_box}`}>
                                        <div className="col-md-6 p-2">
                                            <div className={`${styles.tool_heading} mb-2 text-left`}>File name</div>
                                            <div className="input-group">
                                                <input
                                                    className={`form-control ${styles.tool_inp_style} rounded-0`}
                                                    id="password_inppdf-box2"
                                                    name="password"
                                                    type="password"
                                                    placeholder="Enter Password"
                                                />
                                                <button
                                                    type="button"
                                                    className={`form-control ${styles.tool_inp_style} rounded-0 border-left-0 ${styles.toggle_password}`}
                                                />
                                                <button
                                                    type="button"
                                                    className={`form-control ${styles.tool_inp_style} rounded-0 border-left-0 ${styles.pass_check_btn}`}
                                                    onClick={(e) => {
                                                        setPassCompo(false);
                                                        setisFileSelected(true);
                                                    }}
                                                >
                                                    Enter
                                                </button>
                                            </div>
                                            <div className={`${styles.tool_heading} ${styles.textRight} mb-2`}>
                                                OR{" "}
                                                <span className="text-danger">
                                                    Remove This
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                    :

                                    showResult ? <Result />

                                        :

                                        <div className={`col-md-8 col-12 m-auto p-md-3 p-0 text-center ${styles.Box}`}>
                                            <img src="https://smallseotools.com/webimages/jpg_png_drag.svg" alt="fileimg" className='img-fluid' />
                                            <h4>Drag & Drop file here</h4>
                                            <p className='position-relative'>
                                                <span className={`${styles.OrLines} position-relative`}>OR</span>
                                            </p>

                                            <div className={`${styles.fileBtns} pt-2`}>
                                                <label htmlFor="fileupload" className={`text-white ${styles.uploadBtn}`}>
                                                    <input type="file" accept='.pdf' className='d-none' id='fileupload' onChange={changeHandler} multiple />

                                                    <span className='m-1 fs-10'>Upload File</span>
                                                </label>
                                            </div>

                                            <div>
                                                <button className={`m-2 ${styles.uploadBtns}`}>
                                                    <Tippy content="Upload from DropBox" className={styles.tippy}>
                                                        <img src="https://smallseotools.com/webimages/dropbox.svg" alt="dropBox" />
                                                    </Tippy>

                                                </button>
                                                <button className={styles.uploadBtns}>
                                                    <Tippy content="Upload from Google Drive" className={styles.tippy}>
                                                        <img src="https://smallseotools.com/webimages/google-drive.svg" alt="Googledrive" />
                                                    </Tippy>
                                                </button>
                                            </div>

                                            <p>
                                                Remove PDF password security, giving you the freedom to use your PDFs as you want.
                                            </p>
                                        </div>
                        }

                    </div>

                    {
                        showResult ? ""

                            :
                            <>
                                <div className="g-recaptcha d-flex justify-content-center mt-2" data-sitekey="6LfGQ-EZAAAAAN7nhtxwfS6NkPPFwxGdiBfmwzLf">
                                    <div style={{ width: 304, height: 78 }}>
                                        <div>
                                            <iframe
                                                title="reCAPTCHA"
                                                src="https://www.google.com/recaptcha/api2/anchor?ar=1&k=6LfGQ-EZAAAAAN7nhtxwfS6NkPPFwxGdiBfmwzLf&co=aHR0cHM6Ly9zbWFsbHNlb3Rvb2xzLmNvbTo0NDM.&hl=en&v=5qcenVbrhOy8zihcc2aHOWD4&size=normal&cb=n6cb7x8e0075"
                                                width={304}
                                                height={78}
                                                role="presentation"
                                                name="a-5avo6juv7mac"
                                                frameBorder={0}
                                                scrolling="no"
                                                sandbox="allow-forms allow-popups allow-same-origin allow-scripts allow-top-navigation allow-modals allow-popups-to-escape-sandbox"
                                            />
                                        </div>
                                        <textarea
                                            id="g-recaptcha-response"
                                            name="g-recaptcha-response"
                                            className="g-recaptcha-response"
                                            style={{
                                                width: 250,
                                                height: 40,
                                                border: "1px solid rgb(193, 193, 193)",
                                                margin: "10px 25px",
                                                padding: 0,
                                                resize: "none",
                                                display: "none"
                                            }}
                                            defaultValue={""}
                                        />
                                    </div>
                                </div>

                                <div className="row m-2">
                                    <div className={`col-12 text-center ${styles.countBtns} `}>
                                        <button onClick={(e) => {
                                            e.preventDefault();

                                            if (isFileSelected === true && PassCompo === false) {
                                                setisFileSelected(false);
                                                setShowResult(true);
                                            } else {
                                                setPassCompo(true);
                                                setisFileSelected(false);
                                            }

                                        }}>Lock PDF</button>
                                    </div>
                                </div>
                            </>
                    }
                </form>


                <div className={`col-11 ${styles.othertoolBtnsBox}`}>
                    <div className="col-8">
                        <button>Try Other Relevant Tools</button>
                    </div>

                    <div className={`col-12 p-2 ${styles.otherBtnBox}`}>
                        <button className={`${styles.othertoolBtns}`}>JPG To PDF</button>
                        <button className={`${styles.othertoolBtns}`}>Merge PDF</button>
                        <button className={`${styles.othertoolBtns}`}>Rotate PDF</button>
                    </div>
                </div>
            </div>

            <ToolDesc />

        </>

    )
}
