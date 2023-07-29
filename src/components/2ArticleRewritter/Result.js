import React, { useRef, useState } from "react";
import styles from "./ArticleRewritter.module.css";

import Tippy from "@tippyjs/react";
import "tippy.js/dist/tippy.css";

import { Tooltip } from "react-tippy";
import { useReactToPrint } from "react-to-print";

export const Result = ({
  setshowResult,
  Result,
  setTextareaVal,
  mainTool,
  WordCount,
  CharCount,
  Counter,
}) => {
  let PrintText = useRef();
  let [isCopy, setisCopy] = useState(false);
  // console.log(Counter);

  // scroll to Main Tool
  const scrollToMain = (MainToolRef) => {
    setTimeout(() => {
      if (!MainToolRef.current) return;

      MainToolRef.current.scrollIntoView({ behaviour: "smooth" });
    }, 300);
  };

  // download txt file
  const DownloadtxtFile = (text, e) => {
    console.log(text);

    const BlobObj = new Blob([text], { type: "text/plain" });

    const downloadURL = window.URL.createObjectURL(BlobObj);

    e.currentTarget.download = "Article-Rewritter";
    e.currentTarget.href = downloadURL;
  };

  let handlePrint = useReactToPrint({
    content: () => PrintText.current,
  });

  // handles copy to clipboard
  const handleCopy = (text) => {
    // console.log(txttoCopy);
    copyTextToClipboard(text)
      .then(() => {
        setisCopy(true);
        setTimeout(() => {
          setisCopy(false);
        }, 1500);
      })
      .catch((err) => {
        console.log(err);
      });
  };
  async function copyTextToClipboard(text) {
    if ("clipboard" in navigator) {
      return await navigator.clipboard.writeText(text);
    } else {
      return document.execCommand("copy", true, text);
    }
  }
  return (
    <>
      <div className="col-md-9 col-12 m-2">
        <p className="col-12 text-center fw-bold fs-5 my-3">Result</p>

        <div className={`p-0 ${styles.text_stats} d-flex justify-content-end`}>
          {/* <div>
            <div
              className={`bg-white d-inline-flex my-1 align-items-center px-1 ${styles.statsDiv}`}
            >
              Reading Time{" "}
              <span className={`px-1 ${styles.read_speak}`} id="ReadingTime">
                1 Min
              </span>
            </div>
            <div
              className={`bg-white d-inline-flex my-1 align-items-center px-1 ${styles.statsDiv}`}
            >
              Speak Time{" "}
              <span className={`px-1 ${styles.read_speak}`} id="SpeakTime">
                1 Min
              </span>
            </div>
          </div> */}
          <button
            className={`${styles.toolBtn} my-1`}
            onClick={() => {
              scrollToMain(mainTool);
            }}
          >
            View Original
          </button>
        </div>

        {/* <a
          href="https://pro.smallseotools.com/paraphrasing-pricing"
          className={`col-12 mx-2 ${styles.pc_pro_banner} border-bottom-0 d-lg-flex d-block text-center text-decoration-none text-body pb-2 mt-3`}
        >
          <span
            className={`${styles.bannerFlag} d-inline-flex text-center text-white fw_700 align-items-center justify-content-center`}
          >
            <img
              src="https://smallseotools.com/webimages/pc-crown1.png"
              alt="pro"
              className="mr-2"
            />

            <div className="fw-bold m-1">
              Article <br />
              Rewriter{" "}
            </div>

            <span
              className={`${styles.proStyle} rounded fw_700 d-inline-block mt-4 ml-1 text-body`}
            >
              PRO
            </span>
          </span>
          <div className="row justify-content-center">
            <span
              className={`${styles.banner_button} bg-white fw_600 bg_202223 clr_fff`}
            >
              <img
                src="https://smallseotools.com/webimages/ai_based.svg"
                alt="pro"
              />
              AI Technology{" "}
            </span>
            <span
              className={`${styles.banner_button} bg-white fw_600 bg_202223 clr_fff`}
            >
              <img
                src="https://smallseotools.com/webimages/ar_creative.svg"
                alt="pro"
              />
              Creative{" "}
            </span>
            <span
              className={`${styles.banner_button} bg-white fw_600 bg_202223 clr_fff`}
            >
              <img
                src="https://smallseotools.com/webimages/ar_multimode.svg"
                alt="pro"
              />
              Multi Mode{" "}
            </span>
            <span
              className={`${styles.banner_button} bg-white fw_600 bg_202223 clr_fff`}
            >
              <img
                src="https://smallseotools.com/webimages/ar_multilang.svg"
                alt="pro"
              />
              Multi Language{" "}
            </span>
            <span className={`${styles.clickhereBtn} text-white`}>
              Click here
            </span>
          </div>
        </a> */}

        <div
          className={`col-12 mx-2 p-3 ${styles.resultsWrapper}`}
        >
          <div className={`${styles.results} p-4`}  ref={PrintText}>
            <span className="fw-bold">{Result}</span>
          </div>

          <div
            className={`col-md-12 mx-2 p-2 bg-white d-flex justify-content-between ${styles.rewrite_count} border-top-0`}
          >
            <div
              className={`${styles.speak_search} bg-white d-flex align-items-center`}
            >
              <div className={`${styles.speak_search_icon}`} />
              <span>Text To Speech</span>
            </div>
            <div className="d-flex re_limit_count my-2 fw-bold fs-6">
              <div className="mx-3">
                Total Words: <span id="count_res">{WordCount}</span>
              </div>
              <div>
                Total Characters:{" "}
                <span id="num_character_wo_spaces_new">{CharCount}</span>
              </div>
            </div>
          </div>
        </div>

        <div
          className={`col-md-12 mx-2 p-4 bg-white d-flex flex-wrap justify-content-md-between justify-content-center ${styles.share_options} border-top-0`}
        >
          <div
            className={`${styles.share_options_btns} row mx-0 align-items-center`}
          >
            <Tippy content="Try Again">
              <a
                className={`d-inline-flex ${styles.pc_tryagain}`}
                onClick={(e) => {
                  scrollToMain(mainTool);
                  setshowResult(false);
                  setTextareaVal("");
                }}
              ></a>
            </Tippy>
            <Tippy
              content={isCopy ? "Copied" : "Copy to Clipboard"}
              hideOnClick={false}
            >
              <a
                className={`d-inline-flex ${styles.pc_copy}`}
                onClick={() => {
                  handleCopy(Result);
                }}
              ></a>
            </Tippy>
            {/* <span className={`d-inline-flex ${styles.pc_share}`}></span> */}
            <Tippy content="Print">
              <a
                className={`d-inline-flex ${styles.pc_print}`}
                onClick={() => {
                  handlePrint();
                }}
              ></a>
            </Tippy>
            <Tippy content="Download">
              <a
                className={`d-inline-flex ${styles.pc_download}`}
                onClick={(e) => {
                  DownloadtxtFile(Result, e);
                }}
              ></a>
            </Tippy>
            <span className={`d-inline-flex ${styles.pc_copy}`}></span>
          </div>
          <div
            className={`d-inline-flex justify-content-center align-items-center flex-wrap ${styles.further_process}`}
          >
            <button className="">Check Plagiarism</button>
            <button className="">Check Grammar</button>
          </div>
        </div>
      </div>
    </>
  );
};
