import React, { useState, useRef } from 'react'
import styles from './Watermark.module.css'

import Tippy from '@tippyjs/react';
import 'tippy.js/dist/tippy.css';

export const Result = () => {
    const name = useRef()
    const [editName, setEditName] = useState(false);

    return (
        <div className={`col-12 m-auto p-2 text-center ${styles.resultWrapper}`} id="preview">
            <div className={`row m-0 p-4 bg-white ${styles.img_upload_area} ${styles.bod1} align-items-center justify-content-center`}>
                <div className={`${styles.resultBox} d-flex align-items-center justify-content-center`}>
                    <div className="row m-0">
                        <div className="col-12 d-flex justify-content-center flex-wrap">
                            <img
                                src="https://smallseotools.com/webimages/merge_pdf_new.svg"
                                alt="Merge FIles"
                                className="img-fluid"
                            />
                            <div className="mx-2">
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
                                <div>
                                    <img
                                        src="https://smallseotools.com/webimages/check_tick.svg"
                                        alt="success image"
                                        className="img-fluid"
                                    />{" "}
                                    <span className={styles.smallText}>
                                        Your Watermark on PDF Successfully added
                                    </span>
                                </div>
                            </div>
                            <input
                                type="button"
                                className={`${styles.tool_btn} px-3 text-white border-0 m-1`}
                                defaultValue="Download"
                                id="download_zip"
                            />
                        </div>
                        <div className="col-12 d-flex justify-content-center flex-wrap mt-3">
                            <Tippy content="Watermark More Files" className={styles.tippy}>
                                <a href="https://smallseotools.com/merge-pdf/" className={`${styles.uploadBtns} m-1 rounded ${styles.img_tryagain}`} />
                            </Tippy>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}