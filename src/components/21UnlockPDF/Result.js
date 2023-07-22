import React, { useState, useRef } from 'react'
import styles from './UnlockPDF.module.css'

import Tippy from '@tippyjs/react';
import 'tippy.js/dist/tippy.css';

export const Result = () => {
    const name = useRef()
    const [editName, setEditName] = useState(false);

    return (
        <div className={`col-12 m-auto p-2 text-center ${styles.resultWrapper}`} id="preview">
            <div className={`row m-0 p-2 bg-white ${styles.img_upload_area} align-items-center justify-content-center`}>
                <div className={`${styles.img_box}`} id="res_parent0">
                    <div className={`${styles.img_box1} ${styles.bod1} p-2`}>
                        <canvas className={`img-fluid w-100 ${styles.img_box2}`} />
                    </div>
                    <div className="PDFprogress_wrapper" style={{ cursor: "pointer" }}>
                        <div className={`${styles.progress_bar_pdf}`}>
                            <span className="icon_progress d-none">
                                <div
                                    className="spinner-border text-secondary pdf_progress_loader"
                                    role="status"
                                />
                            </span>
                            <span
                                className="icon"
                                data-v="https://v2.pdfapis.com/UploadedFiles/IECAHVFUXM/RotatedFiles/1672644000!!roshu!!Ehtasham Toor CV-1.pdf"
                            >
                                <img
                                    src="https://smallseotools.com/webimages/ar_download.svg" />
                            </span>
                            <span className={styles.name}>Ehtasham Toor CV-1.pdf</span>
                            <span className={styles.bottom_bar} style={{ width: "100%" }} />
                        </div>
                    </div>
                </div>
            </div>

            <div className={`row m-0 p-2 bg-white ${styles.img_upload_area} align-items-center justify-content-center`}>
                <div className="col-12 p-0 d-flex justify-content-center flex-wrap">
                    <div className="mb-4">
                        <div className="d-flex align-items-center justify-content-center">
                            <span id="zip_name" contentEditable={editName ? true : false} ref={name}>PDF Merge</span> -{" "}
                            <span id="file_size">107.53 KB</span>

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
                            className={`${styles.tool_btn} px-3 text-white border-0 m-1`}
                            defaultValue="Download Zip File"
                            id="download_zip"
                            data-url="https://smallseotools.com/sync/zip-directory/rotate-pdf-2043.zip"
                        />
                        <input
                            type="button"
                            className={`${styles.tool_btn} px-3 text-white border-0 m-1`}
                            defaultValue="Rotate More Files"
                            onclick="window.open('https://smallseotools.com/rotate-pdf/','_self');"
                        />
                    </div>
                </div>
            </div>
        </div>
    )
}