import React, { useState } from 'react'
import styles from './SplitPdf.module.css'

import { ToolDesc } from './ToolDesc'
import { Result } from './Result'

import Tippy from '@tippyjs/react';
import 'tippy.js/dist/tippy.css';

export const SplitPdf = () => {
    const [files, setFiles] = useState([]);
    const [isFileSelected, setisFileSelected] = useState(false);
    const [CustomRange, setCustomRange] = useState(true);
    const [FixedRange, setFixedRange] = useState(false);
    let [Ranges, setRanges] = useState(0);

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
                        Split PDF
                    </h4>
                </div>

                <div className={`col-12 p-4 text-center ${styles.ParaMain}`}>

                    <p>This magical tool is equipped to Split PDF into individual pages, extract the pages you want, or cut out the pages you don't need. This can be done by following these steps.</p>

                </div>

                <form action="">
                    <div className={`col-11 m-auto p-md-4 p-2 ${styles.ToolMain}`}>

                        {
                            isFileSelected ? <div className={`col-12 m-auto p-0 text-center ${styles.resultWrapper}`}>
                                <div className={`bg-white ${styles.bod1} ${styles.img_upload_area} row m-0 p-4 w-100`}>
                                    <div className="col-md-7 col-12 pl-0 pdf_pn" id="range_preview">
                                        <div className={`${styles.main_range_area}`}>
                                            <div className={`${styles.rang_heading} d-flex align-items-center justify-content-center`}>
                                                Range 1
                                            </div>
                                            <div className={`${styles.bod1} w-100 d-flex justify-content-around p-3 ${styles.splitPDF_inputs}`}>
                                                <div className={`${styles.dpdf_img}`}>
                                                    <canvas
                                                        id="range_preview_from1"
                                                        className={`img-fluid ${styles.splitPDF_inputs}`}
                                                        height={160}
                                                        width={122}
                                                    />
                                                </div>
                                                <img
                                                    src="https://smallseotools.com/webimages/split_img1.svg"
                                                    alt=""
                                                    className="img-fluid"
                                                />
                                                <div className={`${styles.dpdf_img}`}>
                                                    <canvas
                                                        id="range_preview_to1"
                                                        className={`img-fluid ${styles.splitPDF_inputs}`}
                                                        height={160}
                                                        width={122}
                                                    />
                                                </div>
                                            </div>
                                        </div>

                                        {
                                            [...Array(Ranges)].map((num, i) => {
                                                return <div className={`${styles.main_range_area}`} key={i}>
                                                    <div className={`${styles.rang_heading} d-flex align-items-center justify-content-center`}>
                                                        Range {i+2}
                                                    </div>
                                                    <div className={`${styles.bod1} w-100 d-flex justify-content-around p-3 ${styles.splitPDF_inputs}`}>
                                                        <div className={`${styles.dpdf_img}`}>
                                                            <canvas
                                                                id="range_preview_from1"
                                                                className={`img-fluid ${styles.splitPDF_inputs}`}
                                                                height={160}
                                                                width={122}
                                                            />
                                                        </div>
                                                        <img
                                                            src="https://smallseotools.com/webimages/split_img1.svg"
                                                            alt=""
                                                            className="img-fluid"
                                                        />
                                                        <div className={`${styles.dpdf_img}`}>
                                                            <canvas
                                                                id="range_preview_to1"
                                                                className={`img-fluid ${styles.splitPDF_inputs}`}
                                                                height={160}
                                                                width={122}
                                                            />
                                                        </div>
                                                    </div>
                                                </div>
                                            })
                                        }
                                    </div>


                                    <div className={`col-md-5 col-12 p-0 mt-2 mt-md-0 ${styles.bod1} ${styles.options_col}`}>
                                        <ul className={`${styles.nav} ${styles.nav_tabs} ${styles.pdf_tabs} range_type`} role="tablist">
                                            <li className="nav-item m-0 w-50">
                                                <a
                                                    className={`${styles.nav_link} ${CustomRange ? styles.active : ""} p-1 rounded-0 bg-white d-flex align-items-center justify-content-center`}
                                                    data-toggle="tab"
                                                    href="#fixed_range"
                                                    onClick={() => {
                                                        setCustomRange(true)
                                                        setFixedRange(false)
                                                    }}
                                                >
                                                    Custom Ranges
                                                </a>
                                            </li>
                                            <li className="nav-item m-0 w-50">
                                                <a
                                                    className={`${styles.nav_link} ${FixedRange ? styles.active : ""} p-1 rounded-0 bg-white d-flex align-items-center justify-content-center`}
                                                    data-toggle="tab"
                                                    href="#custom_range"
                                                    onClick={() => {
                                                        setFixedRange(true)
                                                        setCustomRange(false)
                                                    }}

                                                >
                                                    Fixed Ranges
                                                </a>
                                            </li>
                                        </ul>
                                        <div className={`${styles.tab_content}`}>
                                            <div id="custom_range" className={`${styles.tab_pane} ${CustomRange ? styles.active : ""}`}>
                                                <div className="d-flex align-items-center justify-content-center p-2 border-top-0">
                                                    <div className={`${styles.bod1} border-top-0 p-3 ${styles.splitPDF_inputs}`} id="range_html1">
                                                        <div className="d-flex align-items-center justify-content-between">
                                                            <div className={`${styles.rang_heading1}`}>Range 1</div>
                                                        </div>
                                                        <div className={`row m-0 ${styles.textLeft}`}>
                                                            <div className="col-6 px-2">
                                                                <div className={`${styles.pdf_inph}`}>From</div>
                                                                <input
                                                                    type="number"
                                                                    name="from_range[]"
                                                                    min={1}
                                                                    defaultValue={1}
                                                                    className="form-control split_ranges"
                                                                    data-max={2}
                                                                    max={2}
                                                                    onKeypress="return (event.charCode == 8 || event.charCode == 0 || event.charCode == 13) ? null : event.charCode >= 48 && event.charCode <= 57"
                                                                />
                                                            </div>
                                                            <div className="col-6 px-2">
                                                                <div className={`${styles.pdf_inph}`}>To</div>
                                                                <input
                                                                    type="number"
                                                                    defaultValue={2}
                                                                    min={1}
                                                                    max={2}
                                                                    data-max={2}
                                                                    name="to_range[]"
                                                                    className="split_ranges form-control"
                                                                    onKeypress="return (event.charCode == 8 || event.charCode == 0 || event.charCode == 13) ? null : event.charCode >= 48 && event.charCode <= 57"
                                                                />
                                                            </div>
                                                        </div>
                                                    </div>

                                                </div>
                                                {
                                                    [...Array(Ranges)].map((num, i) => {
                                                        return <div className="d-flex align-items-center justify-content-center p-2 border-top-0" key={i}>
                                                            <div className={`${styles.bod1} border-top-0 p-3 ${styles.splitPDF_inputs}`} id="range_html1">
                                                                <div className="d-flex align-items-center justify-content-between">
                                                                    <div className={`${styles.rang_heading1}`}>Range {i + 2}</div>
                                                                </div>
                                                                <div className={`row m-0 ${styles.textLeft}`}>
                                                                    <div className="col-6 px-2">
                                                                        <div className={`${styles.pdf_inph}`}>From</div>
                                                                        <input
                                                                            type="number"
                                                                            name="from_range[]"
                                                                            min={1}
                                                                            defaultValue={1}
                                                                            className="form-control split_ranges"
                                                                            data-max={2}
                                                                            max={2}
                                                                            onKeypress="return (event.charCode == 8 || event.charCode == 0 || event.charCode == 13) ? null : event.charCode >= 48 && event.charCode <= 57"
                                                                        />
                                                                    </div>
                                                                    <div className="col-6 px-2">
                                                                        <div className={`${styles.pdf_inph}`}>To</div>
                                                                        <input
                                                                            type="number"
                                                                            defaultValue={2}
                                                                            min={1}
                                                                            max={2}
                                                                            data-max={2}
                                                                            name="to_range[]"
                                                                            className="split_ranges form-control"
                                                                            onKeypress="return (event.charCode == 8 || event.charCode == 0 || event.charCode == 13) ? null : event.charCode >= 48 && event.charCode <= 57"
                                                                        />
                                                                    </div>
                                                                </div>
                                                            </div>

                                                        </div>
                                                    })
                                                }
                                                <button type="button" id="add_rangeBtn" className={`${styles.tool_btn} px-3 text-white border-0 m-1`}
                                                    onClick={() => {
                                                        if (Ranges === 0) {
                                                            setRanges(1)
                                                        } else {
                                                            setRanges(Ranges + 1)
                                                        }
                                                    }} >
                                                    Add Range
                                                </button>
                                            </div>

                                            <div id="fixed_range" className={`${styles.tab_pane} ${FixedRange ? styles.active : ""}`}>
                                                <div className={`d-flex align-items-center justify-content-center p-2 ${styles.bod1} border-top-0`}>
                                                    <div className={`${styles.rang_heading1}`}>Split in page ranges of:</div>
                                                    <input
                                                        type="number"
                                                        defaultValue={1}
                                                        max={2}
                                                        min=""
                                                        data-max={2}
                                                        name="fixed_range"
                                                        className="form-control w-50 split_ranges"
                                                        onKeypress="return (event.charCode == 8 || event.charCode == 0 || event.charCode == 13) ? null : event.charCode >= 48 && event.charCode <= 57"
                                                    />
                                                </div>

                                                <div className={`${styles.rang_heading1} fw-normal p-2 border-top-0 ${styles.bod1}`}>
                                                    This PDF will be split in files of{" "}
                                                    <b>
                                                        <u className={`${styles.splitPages}`}>
                                                            <span id="f_range_page">2</span> Page. <span id="f_range_pdf">1</span> PDF{" "}
                                                        </u>
                                                    </b>{" "}
                                                    will be created.{" "}
                                                </div>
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
                                            Split PDF by using easiest PDF split Tool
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

                                        }}>Split PDF</button>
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
