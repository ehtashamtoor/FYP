import React, { useState, useEffect } from 'react'
import styles from './PlagiarismChecker.module.css'
import { ToolDesc } from './ToolDesc'
import { Result } from './Result'

import Tippy from '@tippyjs/react';
import 'tippy.js/dist/tippy.css';

export const PlagiarismChecker = () => {
    const [showResult, setShowResult] = useState(false);

    useEffect(() => {
        window.scrollTo(0, 0)
    }, []);

    return (
        <>
            <div className={`col-md-9 col-12 mt-2 m-2 ${styles.toolWrapper}`}>
                <div className={`col-12 p-2 ${styles.Heading} text-center`}>
                    <h4>
                        PLAGIARISM CHECKER
                    </h4>
                </div>

                <div className={`col-12 p-4 ${styles.ToolMain}`}>
                    <p className='text-center'>
                        To use this plagiarism checker, please copy and paste your text in the box below, then click on the “Check Plagiarism” button, sit back and watch as your article undergoes a free plagiarism scan.
                    </p>

                    <a
                        href="https://pro.smallseotools.com/paraphrasing-pricing"
                        className={`${styles.pc_pro_banner} border-bottom-0 d-lg-flex d-block text-decoration-none justify-content-between text-body pb-2 border1 bg_383b3d mt-3 position-relative`}
                    >
                        <span className={`${styles.bannerFlag} d-inline-flex text-white fw_700 align-items-center justify-content-center p-1 m-0`}>
                            <img
                                src="https://smallseotools.com/webimages/pc-crown1.png"
                                alt="pro" />
                            <div className='fw-bold m-2'>
                                Go Pro
                            </div>
                        </span>

                        <div className={`${styles.bannerBtnBox} d-flex justify-content-center flex-wrap`}>
                            <span className={`${styles.banner_button} bg-white fw_600 bg_202223 clr_fff`}>
                                <img
                                    src="https://smallseotools.com/webimages/pc-search1.png"
                                    alt="pro"
                                />
                                Deep Search{" "}
                            </span>
                            <span className={`${styles.banner_button} bg-white fw_600 bg_202223 clr_fff`}>
                                <img
                                    src="https://smallseotools.com/webimages/pc-noads1.png"
                                    alt="pro"
                                />
                                No Ads{" "}
                            </span>
                            <span className={`${styles.banner_button} bg-white fw_600 bg_202223 clr_fff`}>
                                <img
                                    src="https://smallseotools.com/webimages/pc-noads1.png"
                                    alt="pro"
                                />
                                Reports{" "}
                            </span>
                            <span className={`${styles.banner_button} bg-white fw_600 bg_202223 clr_fff`}>
                                <img
                                    src="https://smallseotools.com/webimages/pc-multi-user.svg"
                                    alt="pro"
                                />
                                User Seats{" "}
                            </span>
                            <span className={`${styles.clickhereBtn} text-white`}>Click here</span>
                        </div>

                        <img src="https://smallseotools.com/webimages/pc_off_img.png" alt="pro" className={`${styles.percentOff}`} />
                    </a>

                    <form method="" action="" acceptCharset="UTF-8">
                        <div className={`${styles.input_section}`}>
                            <textarea
                                id="textbox"
                                className="tool_input p-2 cus_scrollbar"
                                placeholder="Copy and paste your text here to detect plagiarized content ..."
                                onpaste="count()"
                                onkeyup="count()"
                                name="pc_text"
                                cols={50}
                                rows={12}
                                defaultValue={""}
                            />
                            <div className={`${styles.upload_option} d-flex justify-content-between`}>
                                <div className="d-flex align-items-center">
                                    <label
                                        className={`${styles.label_upload} m-1 d-flex align-items-center text-white cp`}
                                        htmlFor="fileUpload"
                                    >
                                        <img src="https://smallseotools.com/webimages/upload_file.svg" alt="" className='m-2' />
                                        <input
                                            className="d-none" id="fileUpload" accept=".txt,.doc,.docx,.odt,.pdf,.rtf,.tex" name="fileUpload" type="file" />
                                        <span>Upload File</span>
                                    </label>

                                    <button className={`m-1 ${styles.uploadBtns}`}><img src="https://smallseotools.com/webimages/dropbox.svg" alt="dropBox" className='img-fluid' /></button>

                                    <button className={`${styles.uploadBtns}`}><img src="https://smallseotools.com/webimages/google-drive.svg" alt="Googledrive" className='img-fluid' /></button>
                                </div>
                                <div className="m-1 d-flex">
                                    <div
                                        className={`dropdown ${styles.plag_lang} bg-white mr-1 d-inline-flex align-items-center`}
                                        role="menu"
                                        data-toggle="dropdown"
                                    >
                                        <img
                                            src="https://smallseotools.com/webimages/plag_lang.svg"
                                            alt=""
                                            className="img-fluid pd_none"
                                            width={18}
                                            height={18}
                                        />
                                        <span className="change_lang clr_fff">English </span>
                                        <img
                                            src="https://smallseotools.com/webimages/drop_chevron.svg"
                                            alt=""
                                            className="img-fluid"
                                            width={14}
                                            height={8}
                                        />
                                        <div
                                            className={`dropdown-menu rounded-0 px-4 lang_drop ${styles.lang_drop_textarea}`}>
                                            <div className="row">
                                                <div className="col-6">
                                                    <a
                                                        className="d-flex align-items-center dropdown-item px-0"
                                                        data-name="en"
                                                        data-value="English - EN"
                                                        href="https://smallseotools.com/plagiarism-checker/"
                                                        rel="noreferrer"
                                                    >
                                                        <img src='https://smallseotools.com/webimages/flags/en_icon.svg' alt='' className='m-1' />
                                                        English - EN{" "}
                                                    </a>
                                                    <div className="dropdown-divider my-1" />
                                                </div>
                                                <div className="col-6">
                                                    <a
                                                        className="d-flex align-items-center dropdown-item px-0"
                                                        data-name="ru"
                                                        data-value="русский - RU"
                                                        href="https://smallseotools.com/ru/plagiarism-checker/"
                                                        rel="noreferrer"
                                                    >
                                                        <img src='https://smallseotools.com/webimages/flags/ru_icon.svg' alt='' className='m-1' />
                                                        русский - RU{" "}
                                                    </a>
                                                    <div className="dropdown-divider my-1" />
                                                </div>
                                                <div className="col-6">
                                                    <a
                                                        className="d-flex align-items-center dropdown-item px-0"
                                                        data-name="ja"
                                                        data-value="日本語 - JA"
                                                        href="https://smallseotools.com/ja/plagiarism-checker/"
                                                        rel="noreferrer"
                                                    >
                                                        <img src='https://smallseotools.com/webimages/flags/ja_icon.svg' alt='' className='m-1' />
                                                        日本語 - JA{" "}
                                                    </a>
                                                    <div className="dropdown-divider my-1" />
                                                </div>
                                                <div className="col-6">
                                                    <a
                                                        className="d-flex align-items-center dropdown-item px-0"
                                                        data-name="it"
                                                        data-value="Italiano - IT"
                                                        href="https://smallseotools.com/it/plagiarism-checker/"
                                                        rel="noreferrer"
                                                    >
                                                        <img src='https://smallseotools.com/webimages/flags/it_icon.svg' alt='' className='m-1' />
                                                        Italiano - IT{" "}
                                                    </a>
                                                    <div className="dropdown-divider my-1" />
                                                </div>
                                                <div className="col-6">
                                                    <a
                                                        className="d-flex align-items-center dropdown-item px-0"
                                                        data-name="fr"
                                                        data-value="Français - FR"
                                                        href="https://smallseotools.com/fr/plagiarism-checker/"
                                                        rel="noreferrer"
                                                    >
                                                        <img src='https://smallseotools.com/webimages/flags/fr_icon.svg' alt='' className='m-1' />
                                                        Français - FR{" "}
                                                    </a>
                                                    <div className="dropdown-divider my-1" />
                                                </div>
                                                <div className="col-6">
                                                    <a
                                                        className="d-flex align-items-center dropdown-item px-0"
                                                        data-name="pt"
                                                        data-value="Português - PT"
                                                        href="https://smallseotools.com/pt/plagiarism-checker/"
                                                        rel="noreferrer"
                                                    >
                                                        <img src='https://smallseotools.com/webimages/flags/pt_icon.svg' alt='' className='m-1' />
                                                        Português - PT{" "}
                                                    </a>
                                                    <div className="dropdown-divider my-1" />
                                                </div>
                                                <div className="col-6">
                                                    <a
                                                        className="d-flex align-items-center dropdown-item px-0"
                                                        data-name="es"
                                                        data-value="Español - ES"
                                                        href="https://smallseotools.com/es/plagiarism-checker/"
                                                        rel="noreferrer"
                                                    >
                                                        <img src='https://smallseotools.com/webimages/flags/es_icon.svg' alt='' className='m-1' />
                                                        Español - ES{" "}
                                                    </a>
                                                    <div className="dropdown-divider my-1" />
                                                </div>
                                                <div className="col-6">
                                                    <a
                                                        className="d-flex align-items-center dropdown-item px-0"
                                                        data-name="de"
                                                        data-value="Deutsche - DE"
                                                        href="https://smallseotools.com/de/plagiarism-checker/"
                                                        rel="noreferrer"
                                                    >
                                                        <img src='https://smallseotools.com/webimages/flags/de_icon.svg' alt='' className='m-1' />
                                                        Deutsche - DE{" "}
                                                    </a>
                                                    <div className="dropdown-divider my-1" />
                                                </div>
                                                <div className="col-6">
                                                    <a
                                                        className="d-flex align-items-center dropdown-item px-0"
                                                        data-name="zh"
                                                        data-value="中文 - ZH"
                                                        href="https://smallseotools.com/zh/plagiarism-checker/"
                                                        rel="noreferrer"
                                                    >
                                                        <img src='https://smallseotools.com/webimages/flags/zh_icon.svg' alt='' className='m-1' />
                                                        中文 - ZH{" "}
                                                    </a>
                                                    <div className="dropdown-divider my-1" />
                                                </div>
                                                <div className="col-6">
                                                    <a
                                                        className="d-flex align-items-center dropdown-item px-0"
                                                        data-name="ar"
                                                        data-value="عربى - AR"
                                                        href="https://smallseotools.com/ar/plagiarism-checker/"
                                                        rel="noreferrer"
                                                    >
                                                        <img src='https://smallseotools.com/webimages/flags/ar_icon.svg' alt='' className='m-1' />
                                                        عربى - AR{" "}
                                                    </a>
                                                    <div className="dropdown-divider my-1" />
                                                </div>
                                                <div className="col-6">
                                                    <a
                                                        className="d-flex align-items-center dropdown-item px-0"
                                                        data-name="id"
                                                        data-value="Indonesian - ID"
                                                        href="https://smallseotools.com/id/plagiarism-checker/"
                                                        rel="noreferrer"
                                                    >
                                                        <img src='https://smallseotools.com/webimages/flags/id_icon.svg' alt='' className='m-1' />
                                                        Indonesian - ID{" "}
                                                    </a>
                                                    <div className="dropdown-divider my-1" />
                                                </div>
                                                <div className="col-6">
                                                    <a
                                                        className="d-flex align-items-center dropdown-item px-0"
                                                        data-name="tr"
                                                        data-value="Türk - TR"
                                                        href="https://smallseotools.com/tr/plagiarism-checker/"
                                                        rel="noreferrer"
                                                    >
                                                        <img src='https://smallseotools.com/webimages/flags/tr_icon.svg' alt='' className='m-1' />
                                                        Türk - TR{" "}
                                                    </a>
                                                    <div className="dropdown-divider my-1" />
                                                </div>
                                                <div className="col-6">
                                                    <a
                                                        className="d-flex align-items-center dropdown-item px-0"
                                                        data-name="ko"
                                                        data-value="Korean - KO"
                                                        href="https://smallseotools.com/ko/plagiarism-checker/"
                                                        rel="noreferrer"
                                                    >
                                                        <img src='https://smallseotools.com/webimages/flags/ko_icon.svg' alt='' className='m-1' />
                                                        Korean - KO{" "}
                                                    </a>
                                                    <div className="dropdown-divider my-1" />
                                                </div>
                                                <div className="col-6">
                                                    <a
                                                        className="d-flex align-items-center dropdown-item px-0"
                                                        data-name="vi"
                                                        data-value="Vietnamese - VI"
                                                        href="https://smallseotools.com/vi/plagiarism-checker/"
                                                        rel="noreferrer"
                                                    >
                                                        <img src='https://smallseotools.com/webimages/flags/vi_icon.svg' alt='' className='m-1' />
                                                        Vietnamese - VI{" "}
                                                    </a>
                                                    <div className="dropdown-divider my-1" />
                                                </div>
                                                <div className="col-6">
                                                    <a
                                                        className="d-flex align-items-center dropdown-item px-0"
                                                        data-name="nl"
                                                        data-value="Dutch - NL"
                                                        href="https://smallseotools.com/nl/plagiarism-checker/"
                                                        rel="noreferrer"
                                                    >
                                                        <img src='https://smallseotools.com/webimages/flags/nl_icon.svg' alt='' className='m-1' />
                                                        Dutch - NL{" "}
                                                    </a>
                                                    <div className="dropdown-divider my-1" />
                                                </div>
                                                <div className="col-6">
                                                    <a
                                                        className="d-flex align-items-center dropdown-item px-0"
                                                        data-name="pl"
                                                        data-value="Polish - PL"
                                                        href="https://smallseotools.com/pl/plagiarism-checker/"
                                                        rel="noreferrer"
                                                    >
                                                        <img src='https://smallseotools.com/webimages/flags/pl_icon.svg' alt='' className='m-1' />
                                                        Polish - PL{" "}
                                                    </a>
                                                    <div className="dropdown-divider my-1" />
                                                </div>
                                                <div className="col-6">
                                                    <a
                                                        className="d-flex align-items-center dropdown-item px-0"
                                                        data-name="no"
                                                        data-value="Norwegian - NO"
                                                        href="https://smallseotools.com/no/plagiarism-checker/"
                                                        rel="noreferrer"
                                                    >
                                                        <img src='https://smallseotools.com/webimages/flags/no_icon.svg' alt='' className='m-1' />
                                                        Norwegian - NO{" "}
                                                    </a>
                                                    <div className="dropdown-divider my-1" />
                                                </div>
                                                <div className="col-6">
                                                    <a
                                                        className="d-flex align-items-center dropdown-item px-0"
                                                        data-name="cs"
                                                        data-value="Czech - CS"
                                                        href="https://smallseotools.com/cs/plagiarism-checker/"
                                                        rel="noreferrer"
                                                    >
                                                        <img src='https://smallseotools.com/webimages/flags/cs_icon.svg' alt='' className='m-1' />
                                                        Czech - CS{" "}
                                                    </a>
                                                    <div className="dropdown-divider my-1" />
                                                </div>
                                                <div className="col-6">
                                                    <a
                                                        className="d-flex align-items-center dropdown-item px-0"
                                                        data-name="sv"
                                                        data-value="Swedish - SV"
                                                        href="https://smallseotools.com/sv/plagiarism-checker/"
                                                        rel="noreferrer"
                                                    >
                                                        <img src='https://smallseotools.com/webimages/flags/sv_icon.svg' alt='' className='m-1' />
                                                        Swedish - SV{" "}
                                                    </a>
                                                    <div className="dropdown-divider my-1" />
                                                </div>
                                                <div className="col-6">
                                                    <a
                                                        className="d-flex align-items-center dropdown-item px-0"
                                                        data-name="ro"
                                                        data-value="Romania - RO"
                                                        href="https://smallseotools.com/ro/plagiarism-checker/"
                                                        rel="noreferrer"
                                                    >
                                                        <img src='https://smallseotools.com/webimages/flags/ro_icon.svg' alt='' className='m-1' />
                                                        Romania - RO{" "}
                                                    </a>
                                                    <div className="dropdown-divider my-1" />
                                                </div>
                                                <div className="col-6">
                                                    <a
                                                        className="d-flex align-items-center dropdown-item px-0"
                                                        data-name="da"
                                                        data-value="Danish - DA"
                                                        href="https://smallseotools.com/da/plagiarism-checker/"
                                                        rel="noreferrer"
                                                    >
                                                        <img src='https://smallseotools.com/webimages/flags/da_icon.svg' alt='' className='m-1' />
                                                        Danish - DA{" "}
                                                    </a>
                                                    <div className="dropdown-divider my-1" />
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <input
                                        id="plag_lang_val"
                                        name="plag_lang"
                                        type="hidden"
                                        defaultValue=""
                                    />
                                    <div className="d-inline-flex">
                                        <button style={{ border: "none" }}>

                                            <Tippy content="Clear?">
                                                <img
                                                    src="https://smallseotools.com/webimages/clear_txt.svg"
                                                    onclick="clear_elements({'v':{'textbox':'','fileUpload':'','by_url':'','exclude_url':''},'t':{'count_':'0','file_upload_status':'Upload File'}},this,'Cleared!')"
                                                    alt=""
                                                    className="img-fluid"
                                                    width={30}
                                                    height={30}
                                                />
                                            </Tippy>
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className={`d-flex justify-content-md-between justify-content-sm-center flex-wrap ${styles.limit_count} my-2`}>
                            <div className='d-flex align-items-center flex-wrap justify-content-sm-center'>
                                {" "}
                                Words Limit/Search: <span id="count_">0</span>/1000.{" "}
                                <span className={`${styles.pc_limit_text}`}>
                                    {" "}
                                    Break the word limit in{" "}
                                    <a
                                        href="https://pro.smallseotools.com/pricing"
                                        className={`${styles.beepingBtnRed}`}
                                    >
                                        $4.99
                                    </a>{" "}
                                    only{" "}
                                </span>
                            </div>

                            {/* <div id="tool_review_loader" style={{ display: "none" }}>
                                <div className="spinner-grow spinner-grow-xl text-primary" />
                            </div> */}

                            <div id="show_tool_rating" style={{}}>
                                <div className="d-flex align-items-center justify-content-center justify-content-xsm-center">
                                    <div className={`${styles.rating_no} rounded-circle d-flex align-items-center justify-content-center fw_700 text-white mr-1 avg_rating_score`}>
                                        4.7
                                    </div>
                                    <div id="rating_stars_widget">
                                        <div className="rating-group d-inline-flex">
                                            <img className="rating_icon hover_on m-1" src='https://smallseotools.com/webimages/yellow-star.svg' alt='' />
                                            <img className="rating_icon hover_on m-1" src='https://smallseotools.com/webimages/yellow-star.svg' alt='' />
                                            <img className="rating_icon hover_on m-1" src='https://smallseotools.com/webimages/yellow-star.svg' alt='' />
                                            <img className="rating_icon hover_on m-1" src='https://smallseotools.com/webimages/yellow-star.svg' alt='' />
                                            <img className="rating_icon hover_on m-1" src='https://smallseotools.com/webimages/yellow-star.svg' alt='' />
                                        </div>
                                        <div>
                                            <span className="tool_total_reviews m-1">5M+</span> reviews
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="row my-3 text-left">
                            <div className="col-sm plag_url">
                                <div className={`${styles.plag_url_head} mb-2`}>
                                    Check Plagiarism via Webpage URL
                                </div>
                                <div className={`input-group mb-3 ${styles.saleNow}`} style={{ position: "relative" }}>
                                    <div className="input-group-prepend d-flex">
                                        <span className="input-group-text rounded-0 bg-white bg_2f3133">
                                            <img
                                                src="https://smallseotools.com/webimages/url_link.svg"
                                                alt=""
                                                className="img-fluid"
                                                width={16}
                                                height={16}
                                            />
                                        </span>
                                    </div>
                                    <input
                                        className="form-control rounded-0"
                                        placeholder="Insert URL Here"
                                        id="by_url"
                                        name="by_url"
                                        type="url"
                                        defaultValue=""
                                    />
                                </div>
                            </div>
                            <div className="col-sm plag_url">
                                <div className={`${styles.plag_url_head} mb-2`}>
                                    Exclude a specific URL
                                </div>
                                <div className={`input-group mb-3 ${styles.saleNow}`} style={{ position: "relative" }}>
                                    <div className="input-group-prepend d-flex">
                                        <span className="input-group-text rounded-0 bg-white bg_2f3133">
                                            <img
                                                src="https://smallseotools.com/webimages/url_link.svg"
                                                alt=""
                                                className="img-fluid"
                                                width={16}
                                                height={16}
                                            />
                                        </span>
                                    </div>
                                    <input
                                        className="form-control rounded-0"
                                        placeholder="Insert URL Here"
                                        id="by_url"
                                        name="by_url"
                                        type="url"
                                        defaultValue=""
                                    />
                                </div>
                            </div>
                        </div>


                        <div
                            className="g-recaptcha d-flex justify-content-center"
                            data-sitekey="6LfGQ-EZAAAAAN7nhtxwfS6NkPPFwxGdiBfmwzLf"
                        >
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
                            <div className={`col-12 text-center ${styles.countBtns}`}>
                                <button className={`${styles.PlagiaBtn}`} onClick={(e) => {
                                    e.preventDefault();
                                    setShowResult(true)
                                }}>Check Plagiarism</button>

                                <button style={{ height: "3rem" }} className={`${styles.PlagiaBtn}`}>
                                    <img src="https://smallseotools.com/webimages/pricing_icon.svg" alt="" className='img-fluid' />
                                    &nbsp;&nbsp;
                                    <span>
                                        Deep Plagiarism Checker
                                    </span>
                                </button>
                                <button className={`${styles.beepingBtn} ${styles.PlagiaBtn}`} >Check Grammar</button>
                            </div>
                        </div>
                    </form>

                    <div className={`d-flex justify-content-center fpop_tools my-3 ${styles.plugin_links}`}>
                        <a
                            href="https://smallseotools.com/plagiarism-checker-api/"
                            className="d-inline-flex align-items-center justify-content-center rounded-circle mx-1"
                        >
                            <img src="https://smallseotools.com/webimages/f_api.svg" alt="" />
                        </a>
                        <a
                            href="https://smallseotools.com/wordpress-plagiarism-checker/"
                            className="d-inline-flex align-items-center justify-content-center rounded-circle mx-1"
                        >
                            <img src="https://smallseotools.com/webimages/f_wordpress.svg" alt="" />
                        </a>
                    </div>

                    <div className={`col-11 ${styles.othertoolBtnsBox}`}>
                        <div className="col-8">
                            <button>Try Other Relevant Tools</button>
                        </div>

                        <div className={`col-12 p-2 ${styles.otherBtn}`}>
                            <button className={`${styles.othertoolBtns}`}>Article Rewriter</button>
                            <button className={`${styles.othertoolBtns}`}>Grammar Checker</button>
                            <button className={`${styles.othertoolBtns}`}>Word Combiner</button>
                        </div>
                    </div>
                </div>
            </div >

            {/* ----------------------FOR RESULT-------------------- */}

            {
                showResult ? <Result /> : ""
            }

            <ToolDesc />
        </>
    )
}
