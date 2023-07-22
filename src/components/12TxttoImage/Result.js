import React from 'react'
import styles from './TxttoImage.module.css'

import Tippy from '@tippyjs/react';
import 'tippy.js/dist/tippy.css';
import { TooltipWrapper } from 'react-tooltip';

export const Result = () => {
    return (
        <>
            <div className={`col-md-9 m-2 ${styles.share_options} bg-white px-4 pt-4 aca_fabricCanvas`} style={{ display: 'block' }}>
                <div className={`row m-0 ${styles.comb_res} ${styles.cus_scrollbar}`}>
                    <div className="col-1244444">
                        <div className="canvas-container" style={{ width: '770px', height: '350px', position: 'relative', userSelect: 'none' }}>
                            <canvas id="canvas" width="1193.4999632835388" className="border1  lower-canvas" height="542.4999833106995" style={{ position: 'absolute', width: '770px', height: '350px', left: '0px', top: '0px', touchAction: 'none', userSelect: 'none' }} />
                            <canvas className="upper-canvas border1" width="1193.4999632835388" height="542.4999833106995" style={{ position: 'absolute', width: '770px', height: '350px', left: '0px', top: '0px', touchAction: 'none', userSelect: 'none', cursor: 'default' }} />
                        </div>
                    </div>
                </div>
                <div className={`col mt-2 pb-4 text-center ${styles.share_options_btns}`}>

                    <Tippy content="Try New">
                        <span className={`d-inline-flex m-1 ${styles.ar_tryagain}`} />
                    </Tippy>
                    <Tippy content="Download">
                        <span className={`d-inline-flex m-1 ${styles.ar_download}`} />
                    </Tippy>
                </div>
            </div>

        </>
    )
}
