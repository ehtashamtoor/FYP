import React, { useRef, useState } from 'react'
import styles from './Watermark.module.css'

import { ToolDesc } from './ToolDesc'
import { Result } from './Result'

import Tippy from '@tippyjs/react';
import 'tippy.js/dist/tippy.css';

export const Watermark = () => {
    const [files, setFiles] = useState([]);
    const [isFileSelected, setisFileSelected] = useState(false);
    const [txtTab, settxtTab] = useState(true);
    const [imgTab, setimgTab] = useState(false);
    const [SelRadiotxt, setSelRadiotxt] = useState("center");
    const [SelRadioimg, setSelRadioimg] = useState("center");


    const [showResult, setShowResult] = useState(false);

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

    const changeHandlerRadiotxt = (e) => {
        setSelRadiotxt(e.target.value)
    }
    const changeHandlerRadioimg = (e) => {
        setSelRadioimg(e.target.value)
    }

    return (
        <>
            <div className={`col-md-8 col-12 mt-2 m-2 pb-1 ${styles.toolWrapper}`}>

                <div className={`col-12 p-2 ${styles.Heading} text-center`}>
                    <h4>
                        ADD WATERMARK TO PDF
                    </h4>
                </div>

                <div className={`col-12 p-4 text-center ${styles.ParaMain}`}>

                    <p>Add watermark to PDF by Inserting an image or text online for free. A user can customize a watermark for PDF as per his needs.</p>

                </div>

                <form action="">
                    <div className={`col-11 m-auto p-md-4 p-2 ${styles.ToolMain}`}>

                        {
                            isFileSelected ? <div className={`col-12 m-auto p-2 text-center ${styles.resultWrapper}`}>
                                <div className={`bg-white pr_row ${styles.bod1} row m-0 w-100`}>
                                    <div className={`col-md-6 ${styles.img_upload_area} p-3 d-flex align-items-center justify-content-center`}>
                                        <div className={`${styles.img_box} position-relative`}>
                                            <div className={`${styles.img_box1} ${styles.bod1} p-2`}>
                                                <canvas
                                                    id="pdf-box1"
                                                    className={`img-fluid w-100 ${styles.img_box2}`}
                                                    height={160}
                                                    width={84}
                                                    data-value="1672653327!!roshu!!Ehtasham Toor CV-1.pdf"
                                                />
                                                <span className="">file size</span>
                                            </div>
                                            <span className={`${styles.text_truncate} w-100 d-inline-block`}>
                                                file name
                                            </span>
                                            <img src="https://smallseotools.com/webimages/range_cross.svg" className={`${styles.remove_img}`} />
                                        </div>
                                    </div>
                                    <div className={`col-md-6 p-3 ${styles.watermark_pdf}`}>
                                        <div className={`${styles.watermark_head} mb-2`}>Watermark Type</div>
                                        <ul className={`${styles.nav} ${styles.nav_tabs}`} role="tablist">
                                            <li className="m-0 w-50">
                                                <a
                                                    className={`${styles.nav_link} p-1 rounded-0 bg-white d-flex align-items-center justify-content-center ${txtTab ? styles.active : ""}`}
                                                    data-toggle="tab"
                                                    href="#wm_text"
                                                    onClick={() => {
                                                        settxtTab(true)
                                                        setimgTab(false)
                                                    }}
                                                >
                                                    Text
                                                </a>
                                            </li>
                                            <li className="m-0 w-50">
                                                <a
                                                    className={`${styles.nav_link} wpdf_input p-1 rounded-0 bg-white d-flex align-items-center justify-content-center ${imgTab ? styles.active : ""}`}
                                                    data-toggle="tab"
                                                    href="#wm_image"
                                                    onClick={() => {
                                                        settxtTab(false)
                                                        setimgTab(true)
                                                    }}
                                                >
                                                    Image
                                                </a>
                                            </li>
                                        </ul>

                                        <div className={`${styles.tab_content} ${styles.textLeft}`}>
                                            <div className={`${styles.tab_pane} ${txtTab ? styles.active : ""}`}>
                                                <div className={`${styles.watermark_head1} my-2 `}>Write Text</div>
                                                <div className="position-relative">
                                                    <textarea
                                                        name="watermarktext"
                                                        id="watermarktext"
                                                        className={`${styles.wpdf_input} rounded-0 bg-white border-0 ${styles.water_txt}`}
                                                        defaultValue={""}
                                                    />
                                                    <div className={`${styles.water_limit}`}>
                                                        Characters Limit: <span id="maxWords">40</span>
                                                    </div>
                                                </div>
                                                <div className={`${styles.watermark_head1} my-2`}>Typography</div>
                                                <div className="row flex-wrap m-0">
                                                    <div className="col-6 pl-0">
                                                        <select
                                                            name="Ffamily"
                                                            className={`form-select ${styles.wpdf_input} rounded-0 border-0 ${styles.water_h}`}
                                                        >
                                                            <option value="Helvetica">Helvetica</option>
                                                            <option value="Helvetica Bold">Helvetica Bold</option>
                                                            <option value="Courier">Courier</option>
                                                            <option value="Courier Bold">Courier Bold</option>
                                                            <option value="Times New Roman">Times New Roman</option>
                                                            <option value="Times New Roman Bold">Times New Roman Bold</option>
                                                        </select>
                                                    </div>
                                                    <div className="col-3 p-0">
                                                        <input
                                                            className={`form-control ${styles.wpdf_input} rounded-0 border-0 ${styles.water_h}`}
                                                            name="Fsize"
                                                            id="Fsize"
                                                            type="number"
                                                            defaultValue={18}
                                                            min={1}
                                                            max={24}
                                                        />
                                                    </div>
                                                    <div className="col-3 pr-0">
                                                        <label className={`bg-white ${styles.water_clr} ${styles.wpdf_input} m-0 w-100 ${styles.water_h} p-1 d-flex align-items-center justify-content-between`}>
                                                            <input
                                                                type="color"
                                                                name="Fcolor"
                                                                className={`p-0 border-0 ${styles.wpdf_input}`}
                                                                defaultValue="#efefef"
                                                            />
                                                            <img
                                                                src="https://smallseotools.com/webimages/water_arrow.svg"
                                                                alt="arrowimage"
                                                                className="img-fluid"
                                                            />
                                                        </label>
                                                    </div>
                                                </div>
                                                <div className={`${styles.watermark_head1} mt-2 mb-1`}>
                                                    Watermark Position
                                                </div>
                                                <div className={`${styles.dot_circle}`}>
                                                    <label htmlFor="radio1" className={`${styles.check_area} mx-1 px-4 mb-0`}>
                                                        Middle{" "}
                                                        <input
                                                            type="radio"
                                                            defaultValue="center"
                                                            checked={SelRadiotxt === "center"}
                                                            onChange={changeHandlerRadiotxt}
                                                            id="radio1"
                                                            name="position"
                                                        />
                                                        <span className={`${styles.checkmark} ${styles.wpdf_input} rounded-circle bg-white`} />
                                                    </label>
                                                    <label htmlFor="radio2" className={`${styles.check_area} mx-1 px-4 mb-0`}>
                                                        Bottom{" "}
                                                        <input
                                                            type="radio"
                                                            defaultValue="bottom"
                                                            value="bottom"
                                                            checked={SelRadiotxt === "bottom"}
                                                            onChange={changeHandlerRadiotxt}
                                                            id="radio2"
                                                            name="position"
                                                        />
                                                        <span className={`${styles.checkmark} ${styles.wpdf_input} rounded-circle bg-white`} />
                                                    </label>
                                                    <label htmlFor="radio3" className={`${styles.check_area} mx-1 px-4 mb-0`}>
                                                        Top{" "}
                                                        <input
                                                            type="radio"
                                                            defaultValue="top"
                                                            value="top"
                                                            checked={SelRadiotxt === "top"}
                                                            onChange={changeHandlerRadiotxt}
                                                            id="radio3"
                                                            name="position"
                                                        />
                                                        <span className={`${styles.checkmark} ${styles.wpdf_input} rounded-circle bg-white`} />
                                                    </label>
                                                </div>
                                                <div className="row m-0">
                                                    <div className="col-6 pr-2 pl-0">
                                                        <div className="watermark_head1 mt-2 mb-1">Watermark Side</div>
                                                        <select
                                                            id="Tside"
                                                            name="Fside"
                                                            className={`form-select ${styles.wpdf_input} rounded-0 border-0 ${styles.water_h}`}
                                                        >
                                                            <option value="center">Center</option>
                                                            <option value="left">Left</option>
                                                            <option value="right">Right</option>
                                                        </select>
                                                    </div>
                                                    <div className="col-6 pr-0">
                                                        <div className="watermark_head1 mt-2 mb-1">Rotation</div>
                                                        <select
                                                            id="Trotation"
                                                            name="Frotation"
                                                            className={`form-select ${styles.wpdf_input} rounded-0 border-0 ${styles.water_h}`}
                                                        >
                                                            <option value={0}>Do not rotate</option>
                                                            <option value={45}>45 degrees</option>
                                                            <option value={90}>90 degrees</option>
                                                            <option value={180}>180 degrees</option>
                                                            <option value={270}>270 degrees</option>
                                                        </select>
                                                    </div>
                                                </div>
                                            </div>

                                            <div className={`${styles.tab_pane} ${imgTab ? styles.active : ""}`}>
                                                <div className={`${styles.watermark_head1} mt-2 mb-1`}>
                                                    Image JPG or PNG: <span>(5 MB max)</span>
                                                </div>
                                                <div className={`${styles.upload_option}`}>
                                                    <label
                                                        className={`${styles.label_upload} m-1 d-flex ${styles.wpdf_input} align-items-center justify-content-center text-white`}
                                                        htmlFor="fileUpload2"
                                                    >
                                                        <input
                                                            className="d-none"
                                                            id="fileUpload2"
                                                            accept=".png,.jpg,.jpeg"
                                                            data-value=""
                                                            name="fileUpload2"
                                                            type="file"
                                                        />
                                                        <span className="d-block">Upload Your Image</span>
                                                    </label>
                                                </div>
                                                <div className={`${styles.watermark_head1} mt-2 mb-1`}>
                                                    Watermark Position
                                                </div>

                                                <div className={`${styles.dot_circle}`}>
                                                    <label htmlFor="radio1" className={`${styles.check_area} mx-1 px-4 mb-0`}>
                                                        Middle{" "}
                                                        <input
                                                            type="radio"
                                                            defaultValue="center"
                                                            checked={SelRadioimg === "center"}
                                                            onChange={changeHandlerRadioimg}
                                                            id="radio1"
                                                            name="positionimg"
                                                        />
                                                        <span className={`${styles.checkmark} ${styles.wpdf_input} rounded-circle bg-white`} />
                                                    </label>
                                                    <label htmlFor="radio2" className={`${styles.check_area} mx-1 px-4 mb-0`}>
                                                        Bottom{" "}
                                                        <input
                                                            type="radio"
                                                            defaultValue="bottom"
                                                            value="bottom"
                                                            checked={SelRadioimg === "bottom"}
                                                            onChange={changeHandlerRadioimg}
                                                            id="radio2"
                                                            name="positionimg"
                                                        />
                                                        <span className={`${styles.checkmark} ${styles.wpdf_input} rounded-circle bg-white`} />
                                                    </label>
                                                    <label htmlFor="radio3" className={`${styles.check_area} mx-1 px-4 mb-0`}>
                                                        Top{" "}
                                                        <input
                                                            type="radio"
                                                            defaultValue="top"
                                                            value="top"
                                                            checked={SelRadioimg === "top"}
                                                            onChange={changeHandlerRadioimg}
                                                            id="radio3"
                                                            name="positionimg"
                                                        />
                                                        <span className={`${styles.checkmark} ${styles.wpdf_input} rounded-circle bg-white`} />
                                                    </label>
                                                </div>
                                                <div className="row m-0">
                                                    <div className="col-md-6 col-sm-12 col-12 p-0">
                                                        <div className={`${styles.watermark_head1} mt-2 mb-1`}>Watermark Side</div>
                                                        <select
                                                            id="Tside"
                                                            name="image_side"
                                                            className={`form-select ${styles.wpdf_input} rounded-0 border-0 ${styles.water_h}`}
                                                        >
                                                            <option value="center">Center</option>
                                                            <option value="left">Left</option>
                                                            <option value="right">Right</option>
                                                        </select>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                                :

                                showResult ? <Result /> :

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
                                            Add Watermark to your PDFs the way you need them.
                                        </p>
                                    </div>
                        }

                    </div>

                    {
                        showResult ? ""
                            : <>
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
                                        }}>Add Watermark</button>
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