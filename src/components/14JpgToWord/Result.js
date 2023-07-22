import React from 'react'
import styles from './jpg-word.module.css'

import Tippy from '@tippyjs/react';
import 'tippy.js/dist/tippy.css';


export const Result = () => {
    return (
        <>
            <div className={`col-md-12 p-4 m-auto ${styles.resultWrapper}`}>
                <div className={`${styles.bod1} d-flex flex-md-row flex-column align-items-center justify-content-between p-2 my-1`}>

                    <label htmlFor="check1" className="check_area mr-2 mb-0 d-flex align-items-center text-break"><img src="https://smallseotools.com/webimages/jtw_img.svg" alt="icon image" className="mr-2" />
                        <span className="text-truncate" style={{ width: '200px', display: 'inline-block', marginLeft: "2rem" }}>
                            4_1672317348.doc
                        </span>
                    </label>

                    <div className="mx-1 mt-3">14 B</div>

                    <a id="download_file" className={`${styles.bod1} ${styles.toolBtn} text-body text-decoration-none`}>
                        <img src="https://smallseotools.com/webimages/jtw_img1.svg" alt="" className='img-fluid mx-1' />
                        Download
                    </a>
                </div>
            </div>
            <div className={`col-12 p-0 d-flex justify-content-center flex-wrap mt-3 ${styles.btns}`}>
                <Tippy content="Convert More Files">
                    <button>
                        <img src="https://smallseotools.com/webimages/img_tryagain.svg" alt="" className='img-fluid' />
                    </button>
                </Tippy>
            </div>
        </>
    )
}
