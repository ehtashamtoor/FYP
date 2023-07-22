import React from 'react'
import styles from './PlagiarismChecker.module.css'

import Tippy from '@tippyjs/react';
import 'tippy.js/dist/tippy.css';

export const Result = () => {
    return (
        <>
            <div className="row m-2">
                <p className='col-12 text-center fw-bold fs-5 my-3'>Result</p>

                <div className={`col-md-4 col-12 ${styles.progress_area} bg-white p-4 row m-2 align-content-center`}>

                    <div className="col-12 p-0 mt-1">
                        <div className={`${styles.progress}`}>
                            <div
                                className={`${styles.progress_bar} rounded`}
                                id="progress_bar"
                                style={{ width: "100%" }}
                            >
                                <span className={`${styles.plag_tooltip} text-white rounded fw_700 text-center`}>
                                    100%
                                </span>
                            </div>
                        </div>
                    </div>

                    <div className="col-12 d-flex text-center mt-3 p-0 fw-bold" style={{ justifyContent: "space-evenly" }}>
                        <div className={`${styles.plag_unique}`}>
                            <div>
                                Plagiarism
                                <Tippy content="Cumulate plagiarism in the document">

                                    <div className={`${styles.pc_info} d-inline-flex`} />
                                </Tippy>
                            </div>
                            <span className={`${styles.plag}`} id="plagiarized_percentage">
                                100%
                            </span>
                        </div>
                        <div className={`${styles.plag_unique} ml-1`}>
                            <div>
                                Unique
                                <Tippy content="Cumulate Uniqueness in the document">

                                    <div className={`${styles.pc_info} ml-1 d-inline-flex`} />
                                </Tippy>
                            </div>
                            <span className={`${styles.unique}`} id="unique_percentage">
                                0%
                            </span>
                        </div>
                    </div>
                    <div className="col-12 text-center p-0">
                        <div
                            className={`${styles.check_on_article_rewritter} mt-3`}
                            data-toggle="tooltip"
                            title=""
                            data-original-title="Rephrase Content to Make it unique"
                        >
                            <img src="https://smallseotools.com/webimages/pc_link.svg" alt="imageOfInFo" className="img-fluid mx-1 text-decoration-underline" width={15} height={15} />
                            <i>
                                Rewrite Content to <span>Make it Unique</span>
                            </i>
                        </div>
                    </div>
                </div>

                <div className={`col-md-7 col-12 ${styles.ex_word_count} m-2 bg-white p-4`}>
                    <div className={`${styles.res_inn_heading} text-center`}>Extra Word Count Statistics</div>
                    <div className="row fw_700">
                        <div className="col-md-6">
                            <div className={`col p-0 d-flex justify-content-between ${styles.ewcs_info} align-items-center`}>
                                <div>Syllables</div>
                                <div className={`${styles.ewcs_stats} text-white`} id="num_syllable">
                                    51
                                </div>
                            </div>
                            <div className={`col p-0 d-flex justify-content-between ${styles.ewcs_info} align-items-center`}>
                                <div>Sentences</div>
                                <div className={`${styles.ewcs_stats} text-white`} id="num_sentence">
                                    1
                                </div>
                            </div>
                            <div className={`col p-0 d-flex justify-content-between ${styles.ewcs_info} align-items-center`}>
                                <div>Unique Word(s)</div>
                                <div className={`${styles.ewcs_stats} text-white`} id="num_unique_word">
                                    30 <span className="stat_percentage">(88%)</span>
                                </div>
                            </div>
                            <div className={`col p-0 d-flex justify-content-between ${styles.ewcs_info} align-items-center`}>
                                <div>Average Word Length (characters)</div>
                                <div className={`${styles.ewcs_stats} text-white`} id="avg_word_length">
                                    4.8
                                </div>
                            </div>
                            <div className={`col p-0 d-flex justify-content-between ${styles.ewcs_info} align-items-center`}>
                                <div>Reading Time</div>
                                <div
                                    className={`${styles.ewcs_stats} text-white`}
                                    id="estimate_reading_time"
                                    data-min="min"
                                    data-mins="mins"
                                >
                                    1 min
                                </div>
                            </div>
                        </div>
                        <div className="col-md-6">
                            <div className={`col p-0 d-flex justify-content-between ${styles.ewcs_info} align-items-center`}>
                                <div>Average Sentence Length (word)</div>
                                <div className={`${styles.ewcs_stats} text-white`} id="avg_sentence_length">
                                    34
                                </div>
                            </div>
                            <div className={`col p-0 d-flex justify-content-between ${styles.ewcs_info} align-items-center`}>
                                <div>Syllables Per Word(s)</div>
                                <div className={`${styles.ewcs_stats} text-white`} id="syllable_per_word">
                                    1.5
                                </div>
                            </div>
                            <div className={`col p-0 d-flex justify-content-between ${styles.ewcs_info} align-items-center`}>
                                <div>Paragraph(s)</div>
                                <div className={`${styles.ewcs_stats} text-white`} id="num_paragraph">
                                    1
                                </div>
                            </div>
                            <div className={`col p-0 d-flex justify-content-between ${styles.ewcs_info} align-items-center`}>
                                <div>Difficult Word(s)</div>
                                <div className={`${styles.ewcs_stats} text-white`} id="num_difficult_word">
                                    8 <span className="stat_percentage">(24%)</span>
                                </div>
                            </div>
                            <div className={`col p-0 d-flex justify-content-between ${styles.ewcs_info} align-items-center`}>
                                <div>Speak Time</div>
                                <div
                                    className={`${styles.ewcs_stats} text-white`}
                                    id="estimate_speaking_time"
                                    data-min="min"
                                    data-mins="mins"
                                >
                                    1 min
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="row mx-2">
                <div className="col-md-7 p-0">
                    <div className={`col-md-12 mx-2 ${styles.ResDocView}`}>
                        <a href="https://pro.smallseotools.com/paraphrasing-pricing" className={`${styles.pc_pro_banner} border-bottom-0 d-lg-flex d-block text-decoration-none justify-content-b text-body pb-2 border1 bg-white mt-3 position-relative`}>
                            <span className={`${styles.bannerFlag} d-inline-flex text-white fw_700 align-items-center justify-content-center p-1 m-0`}>
                                <img src="https://smallseotools.com/webimages/pc-crown1.png" alt="pro" />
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

                        <div className="border-bottom-0 bg-white text-left px-4 pt-4">
                            <div className={`${styles.docViewBox} fw_700 mb-4 p-1 fs-6`}>
                                Document Wise{" "}
                                <Tippy content="Detailed View of each plagiarized and unique sentence. Click to view details">

                                    <div className={`${styles.pc_info} ml-1 d-inline-flex`} />
                                </Tippy>
                            </div>
                            <div className={`${styles.rewrite_done} ${styles.match_result}`}>
                                <span className="plag_find active" data-countername="plag_match_counter1">
                                    To use this plagiarism checker, please copy and paste your text in the box
                                    below, then click on the “Check Plagiarism” button, sit back and watch as
                                    your article undergoes
                                </span>{" "}
                                a free plagiarism scan.
                            </div>
                        </div>

                    </div>


                    <div className={`col-md-12 mx-2 p-1 text-center ${styles.secureInfo}`}>
                        <img
                            src="https://smallseotools.com/webimages/pc_secure.svg"
                            alt="imageOfInfo"
                            className="img-fluid mx-1"
                            width={20}
                            height={20}
                        />
                        Your Personal Information is 100% secured with us. We do not save/share your
                        data with any third party.
                    </div>

                    <div className="col-md-12 mx-2 p-4 bg-white d-flex justify-content-between rewrite_count border-top-0">
                        <div className={`${styles.speak_search} bg-white d-flex align-items-center`}>
                            <div className={`${styles.speak_search_icon}`} />
                            <span>Text To Speech</span>
                        </div>
                        <div className="d-flex re_limit_count my-2 fw-bold fs-6">
                            <div className="mx-3">
                                Total Words: <span id="count_res">34</span>
                            </div>
                            <div>
                                Total Characters: <span id="num_character_wo_spaces_new">195</span>
                            </div>
                        </div>
                    </div>

                    <div className={`col-md-12 mx-2 p-4 bg-white d-flex flex-wrap justify-content-md-between justify-content-center ${styles.share_options} border-top-0`}>
                        <div className={`${styles.share_options_btns} row mx-0 align-items-center justify-content-center`}>

                            <Tippy content="Download">

                                <span
                                    className={`d-inline-flex ${styles.pc_download}`}
                                    id="download_report"
                                >
                                    <p className="mb-0">PDF Report</p>
                                </span>
                            </Tippy>

                            <Tippy content="Try Again">
                                <span className={`d-inline-flex ${styles.pc_tryagain}`}>
                                    <p className="d-none mb-0" >Try New</p>
                                </span>

                            </Tippy>

                            <Tippy content="Share">

                                <span
                                    className={`d-inline-flex ${styles.pc_share}`}
                                    id="share_report"
                                >
                                    <p className="d-none mb-0" >Share</p>
                                </span>
                            </Tippy>

                            <Tippy content="Print">
                                <span
                                    className={`d-inline-flex ${styles.pc_print}`}
                                    data-toggle="tooltip"
                                >
                                    <p className="d-none mb-0" >Print</p>
                                </span>
                            </Tippy>

                            <Tippy content="Copy to Clipboard">

                                <span
                                    className={`d-inline-flex ${styles.pc_copy}`}
                                    data-toggle="tooltip"
                                >
                                    <p className="d-none mb-0" >Copy to Clipboard</p>
                                </span>
                            </Tippy>
                        </div>
                        <div className={`d-flex justify-content-center align-items-center my-2 ${styles.further_process}`}>
                            <a className=" m-1 px-3">
                                Check Grammar
                            </a>
                        </div>
                    </div>
                </div>

                <div className={`col-md-4 col-12 mt-3 ${styles.plag_sidebar_res} mx-md-4 mx-2 bg-white p-3 text-break`}>

                    <div id="total_matches_and_sources_con">
                        <div className={`fw_700 pl-2 mb-4 pb-1 ${styles.docViewBox}`}>
                            Sentence Wise{" "}
                            <div className={`${styles.pc_info} ml-1 d-inline-flex`} data-original-title="Percentage of plagiarized sentences with their original source." />
                        </div>
                        <div
                            className={`${styles.match_src} px-2 d-flex align-items-center justify-content-between fw_600 mb-3`}
                            id="total_matches_and_sources"
                        >
                            <div id="total_matches_and_sources_append">
                                <div className="p-0">1 match from 1 source </div>
                            </div>
                            <div className="p-0 d-flex align-items-center justify-content-around">
                                <img
                                    src="https://smallseotools.com/webimages/plagl_chevron.svg"
                                    alt="imageofleftarrow"
                                    className="img-fluid matches_arrow cp"
                                    data-text="previous"
                                    data-countername={1}
                                    style={{ cursor: "pointer" }}
                                />
                                <span id="Number_of_matches">1</span>
                                <img
                                    src="https://smallseotools.com/webimages/plagr_chevron.svg"
                                    alt="imageofrightarrow"
                                    className="img-fluid matches_arrow cp"
                                    data-text="next"
                                    data-countername={2}
                                    style={{ cursor: "pointer" }}
                                />
                            </div>
                        </div>
                        <div id="match_link_area" className={`${styles.match_link_area}`}>
                            <div
                                className={`col p-0 my-3 p-2 ${styles.redBg} active`}
                                data-countername="plag_match_counter1"
                            >
                                <div className="col p-0 d-flex justify-content-between">
                                    <div className={`${styles.similar_words}`}>
                                        <span className="fw_600">30 Similar Words </span>
                                        <div className="fw_700 text-white d-inline-flex justify-content-center align-items-center rounded-lg">
                                            100%
                                        </div>
                                    </div>
                                    <a
                                        href="https://smallseotools.com/plagiarism-checker"
                                        target="_blank"
                                        rel="noreferrer"
                                        data-url="true"
                                    >
                                        <img src="https://smallseotools.com/webimages/backlink_check3.svg" alt='' />
                                    </a>
                                </div>
                                <div className="col p-0">
                                    <span className={`d-block mt-2 ${styles.blue_span} fw_700`}>
                                        Plagiarism Checker - 100% Free Plagiarism Detector Online
                                    </span>
                                    <span className={`d-block mt-1 ${styles.black_span}`}>
                                        To use this plagiarism checker, please copy and paste your text in
                                        the box below, then click on the “Check Plagiarism” button, sit back
                                        and watch as your article undergoes
                                    </span>
                                    <a
                                        href="https://smallseotools.com/plagiarism-checker"
                                        className={`d-block mt-1 ${styles.red_a}`}
                                        target="_blank"
                                        rel="noreferrer"
                                    >
                                        https://smallseotools.com/plagiarism-checker
                                    </a>
                                </div>
                            </div>
                        </div>

                        <div className="col text-center p-0 mt-3">
                            <button type="button" id="check_on_article_rewriter2" className={`${styles.tool_btn} px-3 text-white border-0`}>
                                Make it Unique
                                <img
                                    src="https://smallseotools.com/webimages/pc_info_white.svg"
                                    alt="imageofinfo"
                                    className="img-fluid mt-n4"
                                    width={18}
                                    height={18}
                                    data-original-title="Rephrase Content to Make it unique"
                                />
                            </button>
                        </div>
                    </div>
                    {/* <div id="unique_illustration_con" className="w-100 text-center clr_fff">
                        <img
                            src="https://smallseotools.com/webimages/unique-illustration.svg"
                            alt="unique-illustration"
                            id="unique_illustration"
                        />
                        <h3 className="fw_700">Congratulation!</h3>
                        <p className="fw_600">No Plagiarism Found</p>
                    </div> */}
                </div>
            </div>



        </>
    )
}
