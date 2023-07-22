import React, { useState } from 'react'
import styles from './DelPagesFromPdf.module.css'

import { ToolDesc } from './ToolDesc'
import { Result } from './Result'

import Tippy from '@tippyjs/react';
import 'tippy.js/dist/tippy.css';

export const DelPagesFromPdf = () => {
    const [files, setFiles] = useState([]);
    const [isFileSelected, setisFileSelected] = useState(false);
    const [RangeActive, setRangeActive] = useState(true);
    const [PageActive, setPageActive] = useState(false);
    const [AddPage, setAddPage] = useState(false);

    const [showResult, setShowResult] = useState(false);
    // const [PassCompo, setPassCompo] = useState();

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
                        Delete Pages from PDF
                    </h4>
                </div>

                <div className={`col-12 p-4 text-center ${styles.ParaMain}`}>

                    <p>Use online PDF page remover to get rid of unnecessary pages from your PDF files. Just upload the file, select the page range, and click the given button to delete pages from PDF instantaneously!</p>

                </div>

                <form action="">
                    <div className={`col-11 m-auto p-md-4 p-2 ${styles.ToolMain}`}>

                        {
                            isFileSelected ? <div className={`col-12 m-auto p-0 text-center ${styles.resultWrapper}`}>
                                <div className={`bg-white ${styles.bod1} pr_row  ${styles.img_upload_area} row m-0 p-4 w-100`}>
                                    <div className="col-md-7 col-12 pl-0 pdf_pn d-flex justify-content-center align-it append_image_box clr_fff" id="range_preview" >
                                        <div className={`${styles.img_box}`} data-filename="myfile-1.pdf" title="myfile-1.pdf" data-toggle="tooltip">
                                            <div className={`${styles.img_box1} ${styles.bod1} p-2 bg_383b3d`}>
                                                <canvas
                                                    id="pdf-box1"
                                                    className={`img-fluid w-100 ${styles.img_box2}`}
                                                    height={160}
                                                    width={122}
                                                    data-value="myfile-1.pdf"
                                                />
                                                <span>filesize KB</span>
                                            </div>
                                            <span className={`${styles.text_truncate} w-100 d-inline-block`}>filename.pdf</span>
                                            <img src="https://smallseotools.com/webimages/range_cross.svg" className={`${styles.remove_img}`} />
                                        </div>
                                    </div>

                                    <div className={`col-md-5 col-12 p-0 mt-2 mt-md-0 ${styles.bod1} ${styles.options_col}`}>
                                        <ul className={`${styles.nav} ${styles.nav_tabs} ${styles.pdf_tabs} range_type`} role="tablist">
                                            <li className="nav-item m-0 w-50">
                                                <a
                                                    className={`${styles.nav_link} ${RangeActive ? styles.active : ""} p-1 rounded-0 bg-white d-flex align-items-center justify-content-center`}
                                                    data-toggle="tab"
                                                    href="#fixed_range"
                                                    onClick={() => {
                                                        setRangeActive(true)
                                                        setPageActive(false)
                                                    }}
                                                >
                                                    Page Range
                                                </a>
                                            </li>
                                            <li className="nav-item m-0 w-50">
                                                <a
                                                    className={`${styles.nav_link} ${PageActive ? styles.active : ""} p-1 rounded-0 bg-white d-flex align-items-center justify-content-center`}
                                                    data-toggle="tab"
                                                    href="#custom_range"
                                                    onClick={() => {
                                                        setPageActive(true)
                                                        setRangeActive(false)
                                                    }}

                                                >
                                                    Page By Page
                                                </a>
                                            </li>
                                        </ul>
                                        <div className={`${styles.tab_content}`}>
                                            <div id="fixed_range" className={`${styles.tab_pane} ${RangeActive ? styles.active : ""}`}>
                                                <div className="d-flex align-items-center justify-content-center p-2 border-top-0">
                                                    <input
                                                        type="text"
                                                        placeholder="e.g 1-6"
                                                        data-max={1}
                                                        id="fixed_page_range"
                                                        name="fixed_range"
                                                        className="form-control split_ranges"
                                                    />
                                                </div>
                                                <div
                                                    className="clr_fff text-left text-danger px-2 pb-2 d-none"
                                                    style={{ fontSize: 11 }}
                                                >
                                                    * <span id="fixed_range_error" />
                                                </div>
                                                <div className={`${styles.text_muted}`}>
                                                    Total Pages <span id="pdf_total_pages">2</span>
                                                </div>
                                            </div>
                                            <div id="custom_range" className={`${styles.tab_pane} ${PageActive ? styles.active : ""}`}>
                                                <div id="custom_range_preview" className="p-2">
                                                    <div className="_c_range position-relative">
                                                        <input type="number" defaultValue={1} max="" min={1} data-max="" name="page_numbers[]" className="form-control  split_ranges pNumber" />
                                                    </div>
                                                    {
                                                        AddPage ? <div className="_c_range position-relative mt-1">
                                                            <input type="number" defaultValue={1} max="" min={1} data-max="" name="page_numbers[]" className="form-control  split_ranges pNumber" />
                                                            <img class={`${styles.delete_range}`} src="https://smallseotools.com/webimages/delete-range.svg" alt="delete icon"
                                                                onClick={() => { setAddPage(false) }}
                                                            ></img>
                                                        </div>

                                                            :
                                                            ""
                                                    }
                                                </div>

                                                {
                                                    AddPage ? ""
                                                        :
                                                        <button type="button" id="add_rangeBtn" className={`${styles.tool_btn} px-3 text-white border-0 m-2`} onClick={() => {
                                                            setAddPage(true)
                                                        }} >
                                                            Add Page
                                                        </button>
                                                }

                                            </div>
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
                                                <input type="file" accept='.pdf' className='d-none' id='fileupload' onChange={changeHandler} />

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
                                            Delete PDF pages by using easiest PDF Delete Page Tool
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
                                            setisFileSelected(false);
                                            setShowResult(true);

                                        }}>Delete Pages</button>
                                    </div>
                                </div>
                            </>
                    }
                </form>
            </div>

            <ToolDesc />

        </>

    )
}
