import React, { useState, useRef } from 'react'
import styles from './PdfToTiffPdfToBmp.module.css'

import Tippy from '@tippyjs/react';
import 'tippy.js/dist/tippy.css';

export const Result = () => {
    const name = useRef()
    const [editName, setEditName] = useState(false);

    return (
        <div className={`col-12 m-auto p-2 text-center ${styles.resultWrapper}`} id="preview">
            <div className={`row m-0 p-3 bg-white ${styles.img_upload_area} ${styles.bod1} align-items-center justify-content-center`}>
                <div className={`accordion ${styles.file_accordion}`} id="file_accordion">
                    <div className={`${styles.card} my-2 ${styles.bod1} ${styles.acrd_card}`}>
                        <div className={`${styles.card_header} py-2`} id="acrd-heading0" data-accord="12-1.pdf" >
                            <div className={`${styles.btn_action} ${styles.btn_block} ${styles.textLeft} ${styles.ca}`}>
                                <div className="d-flex align-items-center justify-content-between px-3">
                                    <span className={`${styles.file_title} ${styles.text_truncate} fw-bold`}>
                                        12-1.pdf
                                    </span>
                                    <div className="d-flex align-items-center justify-content-start">
                                        <div
                                            className={`down_single_zip btn btn-primary mx-3 ${styles.down_btn} downAll0 d-none d-md-block`}
                                            data-sinlgezip="12-1.pdf"
                                            data-sinlgezipurl="https://v2.pdfapis.com/UploadedFiles/TNPOMQFJYR/12-1.zip"
                                        >
                                            Download All
                                        </div>
                                        <div
                                            className={`${styles.btn_action} cp collapsed`}
                                            data-toggle="collapse"
                                            data-target="#collapse0"
                                            aria-expanded="false"
                                            aria-controls="collapse0"
                                        >
                                            <img
                                                className={`${styles.acord_action_btn}`}
                                                src="https://smallseotools.com/webimages/acord-open.svg"
                                                alt="expanded btn"
                                            />
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="m-dbtn d-flex justify-content-center align-items-center">
                                <div
                                    className={`mdown_single_zip btn btn-primary mt-3 ${styles.down_btn} downAll0 d-md-none`}
                                    data-sinlgezip="12-1.pdf"
                                    data-sinlgezipurl="https://v2.pdfapis.com/UploadedFiles/TNPOMQFJYR/12-1.zip"
                                >
                                    Download All
                                </div>
                            </div>
                        </div>
                        <div id="collapse0" className="collapse" aria-labelledby="acrd-heading0" data-parent="#file_accordion">
                            <div
                                id="accord-body0"
                                className={`${styles.card_body} row align-items-center justify-content-center`}
                            >
                                <div className={`${styles.img_box}`}>
                                    <div
                                        className={`${styles.img_box1} ${styles.bod1} p-2`}
                                        title="12-1_0.bmp"
                                        data-toggle="tooltip"
                                    >
                                        <img
                                            src="https://v2.pdfapis.com/UploadedFiles/TNPOMQFJYR/12-1_Images/12-1_0.bmp"
                                            onerror="this.onerror=null;this.src='https://smallseotools.com/webimages/img-place.png'"
                                            className={`img-fluid w-100 ${styles.img_box2}`}
                                            data-durl="https://v2.pdfapis.com/UploadedFiles/TNPOMQFJYR/12-1_Images/12-1_0.bmp"
                                        />
                                    </div>
                                    <div className="PDFprogress_wrapper" title="Download">
                                        <div className={`${styles.progress_bar_pdf} cp bg_383b3d save_single_file`}>
                                            <span className={`${styles.icon}`}>
                                                <img
                                                    src="https://smallseotools.com/webimages/ar_download.svg"
                                                    title="Download"
                                                    data-toggle="tooltip"
                                                    data-placement="bottom"
                                                />
                                            </span>
                                            <span className={`${styles.name} file_title`}>filename.extension</span>
                                            <span className={`${styles.bottom_bar}`} />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

            </div>

            <div className={`row m-0 p-2 bg-white ${styles.img_upload_area} align-items-center justify-content-center`}>
                <div className="col-12 p-0 d-flex justify-content-center flex-wrap">
                    <div className="mb-4">
                        <div className="d-flex align-items-center justify-content-center">
                            <span id="zip_name" contentEditable={editName ? true : false} ref={name}>PDF To TIFF</span> -{" "}
                            <span id="file_size">File size KB</span>

                            <Tippy content="Edit File Name" className={styles.tippy}>
                                <img
                                    src="https://smallseotools.com/webimages/edit_jpg.svg"
                                    alt="edit name"
                                    className="img-fluid mx-2 d-none d-md-inline "
                                    style={{ cursor: "pointer" }}
                                    onClick={() => {
                                        setEditName(true);
                                        name.current.focus();
                                    }}
                                />
                            </Tippy>
                        </div>
                        <input
                            type="button"
                            className={`${styles.tool_btn} px-3 text-white border-0 m-1 col-md-4 col-10`}
                            defaultValue="Download Zip File"
                        />
                        <input
                            type="button"
                            className={`${styles.tool_btn} px-3 text-white border-0 m-1 col-md-4 col-10`}
                            defaultValue="Convert More Files"
                        />
                    </div>
                </div>
            </div>
        </div>
    )
}