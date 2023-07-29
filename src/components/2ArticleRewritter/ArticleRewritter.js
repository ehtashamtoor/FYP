import React, { useState, useEffect, useRef } from "react";
import styles from "./ArticleRewritter.module.css";
import { Result } from "./Result";
import { ToolDesc } from "./ToolDesc";
import { Link } from "react-router-dom";
import { readingTime } from "reading-time-estimator";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import axios from "axios";
import Countable from "countable";
import { franc } from "franc";

const Languages = [
  { name: "Urdu", value: "ur" },
  { name: "French", value: "fr" },
];

export const ArticleRewritter = () => {
  const resultRef = useRef(null);
  const mainTool = useRef(null);
  let ReadTime = 0;
  let [showResult, setshowResult] = useState(false);
  let [Lang, setLang] = useState("en");
  let [result, setResult] = useState({});
  let [Counter, setCounter] = useState({});
  let [textareaVal, setTextareaVal] = useState();
  let [WordCount, setWordCount] = useState(0);
  let [CharCount, setCharCount] = useState(0);
  let [isWordsInRange, setisWordsInRange] = useState(true);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // get word count
  const getWordCount = (textareaVal) => {
    Countable.count(textareaVal, (result) => {
      applyCount(result);
    });
    // console.log("into ahcnage", Counter);
    setWordCount(Counter.words);
    if (textareaVal === "") {
      setWordCount(0);
    } else {
      if (WordCount?.length >= 980) {
        setisWordsInRange(false);
      } else {
        setCharCount(Counter.all);
        setisWordsInRange(true);
      }
    }
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    // console.log(textareaVal);
    if (textareaVal === undefined || textareaVal?.length <= 50) {
      toast("Please add minimum of 50 words", {
        style: { background: "#EA5050", color: "white", height: "20px" },
        hideProgressBar: true,
        closeOnClick: true,
        pauseOnHover: true,
        type: "warning",
      });
    } else {
      //   console.log(isWordsInRange);
      if (isWordsInRange) {
        const detectedLang = franc(textareaVal);
        // console.log(detectedLang);

        if (detectedLang.includes(Lang)) {
          //   console.log(Lang);
          ReadTime = readingTime(textareaVal, 190);

          try {
            let resp = await axios.post("/rewrite", {
              text: textareaVal,
              lang: Lang,
            });

            if (resp.data) {
              console.log(resp.data);
              setResult(resp.data.result);
              setshowResult(true);
              scrollToResult(resultRef);
            }
          } catch (error) {
            console.log(error);
          }
        } else {
          toast("Selected Language Mismatch", {
            style: { background: "#EA5050", color: "white", height: "40px" },
            hideProgressBar: true,
            closeOnClick: true,
            pauseOnHover: true,
            type: "warning",
          });
        }
      } else {
        toast("Maximum word limit reached", {
          style: { background: "#EA5050", color: "white", height: "40px" },
          hideProgressBar: true,
          closeOnClick: true,
          pauseOnHover: true,
          type: "warning",
        });
      }
    }
  };

  const scrollToResult = (resultRef) => {
    setTimeout(() => {
      if (!resultRef.current) return;

      resultRef.current.scrollIntoView({ behaviour: "smooth" });
    }, 500);
  };

  const applyCount = (result) => {
    Counter = { ...result, ReadTime: ReadTime };
    setCounter(Counter);
  };

  return (
    <>
      <ToastContainer />
      <div
        className={`col-md-9 col-12 mt-2 m-2 ${styles.toolWrapper}`}
        ref={mainTool}
      >
        <div className={`col-12 p-2 ${styles.Heading} text-center`}>
          <h4>Article Rewriter Tool</h4>
        </div>

        <div className={`col-12 p-4 ${styles.ToolMain}`}>
          <p className="text-center">
            This is a free, automatic article rewriter that will rewrite any
            given text into readable text along. To use this Article Rewriter,
            please copy and paste your content into the text box below, and then
            click on the ‘Re-write Article’ button.
          </p>

          {/* <a href="https://pro.smallseotools.com/paraphrasing-pricing"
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
                    </a> */}

          <form onSubmit={onSubmit} acceptCharset="UTF-8">
            <div className={`${styles.toolInput} mt-3 p-4 mps`}>
              {/* <div className={`${styles.statusTabs} bg-white text-center d-flex align-items-center px-md-3 py-2 px-1 justify-content-between bg_2f3133 clr_fff`}>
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
                            </div> */}
              <div className={`${styles.inputSection} bg-white`}>
                <textarea
                  className={`d-flex ${styles.hiddenTextarea}`}
                  cols={50}
                  rows={10}
                  value={textareaVal}
                  placeholder="Write some text to rewrite it"
                  onInput={(e) => {
                    setTextareaVal(e.target.value);
                    getWordCount(e.target.value);
                  }}
                  defaultValue={""}
                />
                {/* <div className={`${styles.uploadOption}`}>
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
                                </div> */}
                <div
                  className={`d-flex justify-content-end m-1 ${styles.clearBtnBox}`}
                >
                  <img
                    src="https://smallseotools.com/webimages/clear_txt.svg"
                    style={{ display: "none" }}
                    className="img-fluid"
                    alt=""
                  />
                </div>
              </div>

              <div className="d-flex justify-content-center mt-2">
                <div className="m-2">
                  <div className={`${styles.LangTitle}`}>
                    <b>Languages</b>
                  </div>
                  <select
                    className={` ${styles.PlagLang} bg-white d-inline-flex align-items-center border1  justify-content-between px-2 fs-6`}
                    onChange={(e) => {
                      setLang(e.target.value);
                      //   console.log(e.target.value);
                    }}
                    value={Lang}
                  >
                    <option value={"en"} className={`${styles.langOps}`}>
                      English
                    </option>
                    {Languages.map((lang) => {
                      return (
                        <option
                          key={lang.value}
                          value={lang.value}
                          className={`${styles.langOps}`}
                        >
                          {lang.name}
                        </option>
                      );
                    })}
                  </select>
                </div>
                {/* <div className="m-2">
                  <div className={`${styles.LangTitle}`}>
                    <b>Modes</b>
                  </div>
                  <div
                    className={`dropdown ${styles.PlagLang} bg-white d-inline-flex align-items-center border1 fw_600 cp justify-content-between px-2`}
                    role="menu"
                    data-toggle="dropdown"
                  >
                    <span className="m-1 clr_fff">Smart Spin Recommended</span>
                    <img
                      alt=""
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
                </div> */}
              </div>
            </div>
            <div
              className={`d-flex justify-content-md-between justify-content-center flex-wrap ${styles.limit_count} my-2`}
            >
              <div className="d-flex align-items-center justify-content-center">
                <div className="m-2">Limit: 980 Words</div>
              </div>
              <div className="my-1">
                Words count: <span id="count_">{WordCount}</span>
              </div>
            </div>

            <div className="row m-2">
              <div className={`col-12 text-center ${styles.countBtns}`}>
                <button type="submit">Rewrite Article</button>
                {/* <button className={`${styles.AIrewriteBtn}`}>
                                    <img src="https://smallseotools.com/webimages/pc-crown1.png" alt="crownicon" className='img-fluid' />
                                    <span>AI Rewritter</span>
                                </button> */}
                {/* <button className={`${styles.beepingBtn}`}>Check Grammar</button> */}
              </div>
            </div>

            <div className={`col-11 ${styles.othertoolBtnsBox} fs-6`}>
              <div className="col-8">
                <button>Try Other Relevant Tools</button>
              </div>

              <div className={`col-12 p-2 ${styles.otherBtnBox}`}>
                <Link to="/PlagiarismChecker">
                  <button className={`${styles.othertoolBtns}`}>
                    Plagiarism Checker
                  </button>
                </Link>
                <Link to="/GrammarCheck">
                  <button className={`${styles.othertoolBtns}`}>
                    Grammar Checker
                  </button>
                </Link>
                <Link to="/SpellChecker">
                  <button className={`${styles.othertoolBtns}`}>
                    Spell Checker
                  </button>
                </Link>
              </div>
            </div>
          </form>
        </div>
      </div>

      {showResult ? (
        <div ref={resultRef}>
          <Result
            Counter={Counter}
            Result={result}
            ReadTime={ReadTime}
            textareaVal={textareaVal}
            setTextareaVal={setTextareaVal}
            setshowResult={setshowResult}
            mainTool={mainTool}
            WordCount={WordCount}
            CharCount={CharCount}
          />
        </div>
      ) : (
        ""
      )}
      <ToolDesc />
    </>
  );
};
