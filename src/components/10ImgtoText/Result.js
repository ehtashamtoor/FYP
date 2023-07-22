import React from 'react'
import styles from './ImgtoText.module.css'

import Tippy from '@tippyjs/react';
import 'tippy.js/dist/tippy.css';

export const Result = () => {
    return (
        <>
            <div className="col-md-9 col-12 m-2">
                <p className='col-12 text-center fw-bold fs-5 my-3'>Result</p>

                <div className={`col-12 ${styles.share_options} bg-white px-4 pt-4`}>
                    <div className="row m-0">
                        <div className={`${styles.or_combi}`}>
                            Text Found on Your Image is
                        </div>
                        <div className={`col-12 ${styles.comb_res} my-4 text-left`}>
                            EHTASHAM TOOR <br />
                            Footballer <br />
                            +92301-8648980 <br />
                            ehtashamtoor50@gmai1.com <br />
                            Fatehpur Karor lal Esan Layyah <br />
                            PSL <br />
                            PaHstan Super League <br />
                        </div>
                    </div>
                    <div className={`col pb-4 text-center ${styles.share_options_btns}`}>
                        <Tippy content="Try Again">
                            <span className={`d-inline-flex m-1 ${styles.ar_tryagain}`} />
                        </Tippy>

                        <Tippy content="Copy to Clipboard">
                            <span className={`d-inline-flex m-1 ${styles.ar_copy}`} />
                        </Tippy>

                        <Tippy content="Donwload">
                            <span className={`d-inline-flex m-1 ${styles.ar_download}`} />

                        </Tippy>
                    </div>
                </div>

            </div>

        </>
    )
}
