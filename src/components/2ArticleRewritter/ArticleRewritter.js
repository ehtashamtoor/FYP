import React, { useState, useEffect } from 'react'
import styles from './ArticleRewritter.module.css'
import { Result } from './Result'
import { ToolDesc } from './ToolDesc'

export const ArticleRewritter = () => {

    const [Showresult, setShowResult] = useState(false);

    useEffect(() => {
        window.scrollTo(0, 0)
    }, []);

    return (
        <>
            <div className={`col-md-9 col-12 mt-2 m-2 ${styles.toolWrapper}`}>
                <div className={`col-12 p-2 ${styles.Heading} text-center`}>
                    <h4>
                        Article Rewriter Tool
                    </h4>
                </div>

                <div className={`col-12 p-4 ${styles.ToolMain}`}>
                    <p className='text-center'>
                        This is a free, automatic article rewriter that will rewrite any given text into readable text along. To use this Article Rewriter, please copy and paste your content into the text box below, and then click on the ‘Re-write Article’ button.
                    </p>

                    <a href="https://pro.smallseotools.com/paraphrasing-pricing"
                        className={`${styles.pc_pro_banner} border-bottom-0 d-lg-flex d-block text-center text-decoration-none text-body pb-2 mt-3`}>

                        <span className={`${styles.bannerFlag} d-inline-flex text-center text-white fw_700 align-items-center justify-content-center`}>
                            <img src="https://smallseotools.com/webimages/pc-crown1.png" alt="pro" className="mr-2" />

                            <div className='fw-bold m-1'>
                                Article <br />
                                Rewriter{" "}
                            </div>

                            <span className={`${styles.proStyle} rounded fw_700 d-inline-block mt-4 ml-1 text-body`}>
                                PRO
                            </span>

                        </span>
                        <div className="row justify-content-center">
                            <span className={`${styles.banner_button} bg-white fw_600 bg_202223 clr_fff`}>
                                <img
                                    src="https://smallseotools.com/webimages/ai_based.svg"
                                    alt="pro"
                                />
                                AI Technology{" "}
                            </span>
                            <span className={`${styles.banner_button} bg-white fw_600 bg_202223 clr_fff`}>
                                <img
                                    src="https://smallseotools.com/webimages/ar_creative.svg"
                                    alt="pro"
                                />
                                Creative{" "}
                            </span>
                            <span className={`${styles.banner_button} bg-white fw_600 bg_202223 clr_fff`}>
                                <img
                                    src="https://smallseotools.com/webimages/ar_multimode.svg"
                                    alt="pro"
                                />
                                Multi Mode{" "}
                            </span>
                            <span className={`${styles.banner_button} bg-white fw_600 bg_202223 clr_fff`}>
                                <img
                                    src="https://smallseotools.com/webimages/ar_multilang.svg"
                                    alt="pro"
                                />
                                Multi Language{" "}
                            </span>
                            <span className={`${styles.clickhereBtn} text-white`}>Click here</span>
                        </div>
                    </a>

                    <form action="" acceptCharset="UTF-8">
                        <div className={`${styles.toolInput} mt-3 p-4 mps`} >
                            <div className={`${styles.statusTabs} bg-white text-center d-flex align-items-center px-md-3 py-2 px-1 justify-content-between bg_2f3133 clr_fff`}>
                                <div className={`rounded-circle p-2 ${styles.imgStyle} ${styles.step_1}`} />
                                <div className={`${styles.textStyle}`}>Paste Article</div>
                                <div className={`rounded ${styles.progressbarStyle} mx-1 step_2`} />
                                <div className={`rounded-circle p-2 ${styles.imgStyle} ${styles.step_2}`} />
                                <div className={`${styles.textStyle}`}>
                                    Processing <br />
                                    <i />
                                </div>
                                <div className={`rounded ${styles.progressbarStyle} mx-1 step_3`} />
                                <div className={`rounded-circle p-2 ${styles.imgStyle} ${styles.step_3}`} />
                                <div className={`${styles.textStyle}`}>Done</div>
                            </div>
                            <div className={`${styles.inputSection} bg-white`}>
                                <textarea
                                    className={`d-flex ${styles.hiddenTextarea}`}
                                    cols={50}
                                    rows={10}
                                    defaultValue={""}
                                />
                                <div className={`${styles.uploadOption}`}>
                                    <p className="d1 fw_700">Paste content here to rewrite</p>
                                    <p className="d2 fw_700">OR</p>
                                    <p className="d1 fw_700">Drop file here</p>
                                    <p className="fw_700" style={{ color: "#ACACAC", fontSize: "13px" }}>(.tex, .txt, .doc, .docx, .odt, .pdf, .rtf)</p>

                                    <div className="d-inline-flex align-items-center">
                                        <label htmlFor="fileupload" className={`text-white ${styles.uploadBtn}`}>
                                            <img src="https://smallseotools.com/webimages/ar_upload_file.svg" alt="paperClip" />
                                            <input type="file" accept='.txt, .doc,.docx,.odt,.tex,.pdf,.rtf' className='d-none' id='fileupload' />
                                        </label>
                                        <button className={`m-1 ${styles.uploadBtns}`}><img src="https://smallseotools.com/webimages/dropbox.svg" alt="dropBox" className='img-fluid' /></button>

                                        <button className={`${styles.uploadBtns}`}><img src="https://smallseotools.com/webimages/google-drive.svg" alt="Googledrive" className='img-fluid' /></button>
                                    </div>
                                </div>
                                <div className={`d-flex justify-content-end m-1 ${styles.clearBtnBox}`}>
                                    <img
                                        src="https://smallseotools.com/webimages/clear_txt.svg"
                                        style={{ display: "none" }}
                                        className="img-fluid"
                                        alt=''
                                    />
                                </div>
                            </div>


                            <div className="d-flex justify-content-center mt-2">
                                <div className="m-2">
                                    <div className={`${styles.LangTitle}`}><b>Languages</b></div>
                                    <div
                                        className={`dropdown ${styles.PlagLang} bg-white d-inline-flex align-items-center border1 fw_600 cp justify-content-between px-2`}
                                        role="menu"
                                        data-toggle="dropdown"
                                    >
                                        <span className="mr-1 clr_fff" id="lang_text_change">
                                            English - EN
                                        </span>
                                        <img alt='' src="https://smallseotools.com/webimages/drop_chevron.svg" className="img-fluid" />

                                        <div
                                            className="dropdown-menu rounded-0 px-4 lang_drop"
                                            id="lang_drop_textarea"
                                        >
                                            <a
                                                className="d-flex align-items-center dropdown-item px-0"
                                                data-lang="en"
                                                href="https://smallseotools.com/article-rewriter/"
                                            >
                                                <img alt='' className="m-1" src='https://smallseotools.com/webimages/flags/en_icon.svg' />
                                                English - EN{" "}
                                            </a>
                                            <div className="dropdown-divider my-1" />
                                            <a
                                                className="d-flex align-items-center dropdown-item px-0"
                                                data-lang="pt"
                                                href="https://smallseotools.com/pt/article-rewriter/"
                                            >
                                                <img alt='' className="m-1" src='https://smallseotools.com/webimages/flags/pt_icon.svg' />
                                                Português - PT{" "}
                                            </a>
                                            <div className="dropdown-divider my-1" />
                                            <a
                                                className="d-flex align-items-center dropdown-item px-0"
                                                data-lang="ru"
                                                href="https://smallseotools.com/ru/article-rewriter/"
                                            >
                                                <img alt='' className="m-1" src='https://smallseotools.com/webimages/flags/ru_icon.svg' />
                                                русский - RU{" "}
                                            </a>
                                            <div className="dropdown-divider my-1" />
                                            <a
                                                className="d-flex align-items-center dropdown-item px-0"
                                                data-lang="ja"
                                                href="https://smallseotools.com/ja/article-rewriter/"
                                            >
                                                <img alt='' className="m-1" src='https://smallseotools.com/webimages/flags/ja_icon.svg' />
                                                日本語 - JA{" "}
                                            </a>
                                            <div className="dropdown-divider my-1" />
                                            <a
                                                className="d-flex align-items-center dropdown-item px-0"
                                                data-lang="it"
                                                href="https://smallseotools.com/it/article-rewriter/"
                                            >
                                                <img alt='' className="m-1" src='https://smallseotools.com/webimages/flags/it_icon.svg' />
                                                Italiano - IT{" "}
                                            </a>
                                            <div className="dropdown-divider my-1" />
                                            <a
                                                className="d-flex align-items-center dropdown-item px-0"
                                                data-lang="fr"
                                                href="https://smallseotools.com/fr/article-rewriter/"
                                            >
                                                <img alt='' className="m-1" src='https://smallseotools.com/webimages/flags/fr_icon.svg' />
                                                Français - FR{" "}
                                            </a>
                                            <div className="dropdown-divider my-1" />
                                            <a
                                                className="d-flex align-items-center dropdown-item px-0"
                                                data-lang="es"
                                                href="https://smallseotools.com/es/article-rewriter/"
                                            >
                                                <img alt='' className="m-1" src='https://smallseotools.com/webimages/flags/es_icon.svg' />
                                                Español - ES{" "}
                                            </a>
                                            <div className="dropdown-divider my-1" />
                                            <a
                                                className="d-flex align-items-center dropdown-item px-0"
                                                data-lang="de"
                                                href="https://smallseotools.com/de/article-rewriter/"
                                            >
                                                <img alt='' className="m-1" src='https://smallseotools.com/webimages/flags/de_icon.svg' />
                                                Deutsche - DE{" "}
                                            </a>
                                            <div className="dropdown-divider my-1" />
                                            <a
                                                className="d-flex align-items-center dropdown-item px-0"
                                                data-lang="zh"
                                                href="https://smallseotools.com/zh/article-rewriter/"
                                            >
                                                <img alt='' className="m-1" src='https://smallseotools.com/webimages/flags/zh_icon.svg' />
                                                中文 - ZH{" "}
                                            </a>
                                            <div className="dropdown-divider my-1" />
                                        </div>
                                    </div>
                                </div>
                                <div className="m-2">
                                    <div className={`${styles.LangTitle}`}><b>Modes</b></div>
                                    <div
                                        className={`dropdown ${styles.PlagLang} bg-white d-inline-flex align-items-center border1 fw_600 cp justify-content-between px-2`}
                                        role="menu"
                                        data-toggle="dropdown"
                                    >
                                        <span className="m-1 clr_fff">Smart Spin Recommended</span>
                                        <img
                                            alt=''
                                            src="https://smallseotools.com/webimages/drop_chevron.svg"
                                            className="img-fluid"
                                        />
                                        <div className="dropdown-menu rounded-0 lang_drop">
                                            <div className={`${styles.item_box} ${styles.free_mode}`}>
                                                <span id="smart_spin">Smart Spin Recommended</span>
                                            </div>
                                            <div className={`${styles.item_box}`}>
                                                <span id="ultra_spin">Ultra Spin</span>
                                            </div>
                                            <div className={`${styles.item_box}`}>
                                                <span id="spin_manual">Spin Manual</span>
                                            </div>
                                            <div className={`${styles.item_box}`}>
                                                <span id="AI_Writer">AI Writer</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className={`d-flex justify-content-md-between justify-content-center flex-wrap ${styles.limit_count} my-2`}>
                            <div className="d-flex align-items-center justify-content-center">
                                <div className="m-2">Limit: 2000 Words</div>
                                <span className={`${styles.pc_limit_text}`}>
                                    {" "}
                                    Break the word limit in{" "}
                                    <a
                                        href="https://pro.smallseotools.com/paraphrasing-pricing?weekly"
                                        className={`${styles.beepingBtnRed} p-1 text-white`}>
                                        $11
                                    </a>{" "}
                                    only{" "}
                                </span>
                            </div>
                            <div className='my-1'>
                                Words count: <span id="count_">0</span>
                            </div>
                        </div>

                        <div className="row m-2">
                            <div className={`col-12 text-center ${styles.countBtns}`}>
                                <button onClick={(e) => {
                                    e.preventDefault();
                                    setShowResult(true)
                                }}>Rewrite Article</button>
                                <button className={`${styles.AIrewriteBtn}`}>
                                    <img src="https://smallseotools.com/webimages/pc-crown1.png" alt="crownicon" className='img-fluid' />
                                    <span>AI Rewritter</span>
                                </button>
                                <button className={`${styles.beepingBtn}`}>Check Grammar</button>
                            </div>
                        </div>

                        <div className={`col-11 ${styles.othertoolBtnsBox} fs-6`}>
                            <div className="col-8">
                                <button>Try Other Relevant Tools</button>
                            </div>

                            <div className={`col-12 p-2 ${styles.otherBtnBox}`}>
                                <button className={`${styles.othertoolBtns}`}>Plagiarism Checker</button>
                                <button className={`${styles.othertoolBtns}`}>Grammar Checker</button>
                                <button className={`${styles.othertoolBtns}`}>Spell Checker</button>
                            </div>
                        </div>
                    </form>
                </div>
            </div >

            {
                Showresult ?
                    <Result /> : ""
            }
            <ToolDesc />
        </>
    )
}
