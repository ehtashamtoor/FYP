import React, { useEffect, useRef, useState } from "react";
import styles from "./MD5Generator.module.css";
import { ToolDesc } from "./ToolDesc";

import Tippy from "@tippyjs/react";
import "tippy.js/dist/tippy.css";
import { Result } from "./Result";

import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

// import { useForm } from "react-hook-form"

// libraries
import axios from "axios";

export const MD5Generator = () => {
  const resultRef = useRef(null);
  const mainTool = useRef(null);

  let [textAreaVal, settextAreaVal] = useState("");
  let [showResult, setshowResult] = useState(false);
  let [FormattedResult, setFormattedResult] = useState({});

  let [isClear, setisClear] = useState(false);

  const convertData = async (textareaVal) => {
    textareaVal = { text: textareaVal };
    // console.log(textareaVal);

    try {
      let resp = await axios.post("/md5", textareaVal);

      // console.log(resp.data);
      FormattedResult = resp.data;
      setFormattedResult(FormattedResult);
      setshowResult(true);
    } catch (e) {
      console.log(e.message);
    }
  };

  const scrollToResult = () => {
    setTimeout(() => {
      if (!resultRef.current) return;

      resultRef.current.scrollIntoView({ behaviour: "smooth" });
    }, 500);
  };
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <ToastContainer />
      <div
        className={`col-md-9 col-12 m-2 pb-3 ${styles.toolWrapper}`}
        ref={mainTool}
      >
        <div className={`col-12 p-2 ${styles.Heading} text-center`}>
          <h4>ONLINE MD5 GENERATOR</h4>
        </div>

        <div className={`col-12 p-4 pb-1 text-center ${styles.ToolMain}`}>
          <p>
            This is an easy to use tool that enables you to generate the MD5
            hash of a string. In order to use the tool, enter the text you want
            to convert to MD5 below and click on ‘Generate’ button.
          </p>

          <form action="">
            <div className={`form-outline m-auto ${styles.textarea}`}>
              <textarea
                className={`form-control ${styles.text}`}
                name="txt"
                rows="10"
                cols="50"
                placeholder="Paste Your Text Here"
                value={textAreaVal}
                onChange={(e) => {
                  settextAreaVal(e.target.value);
                }}
              ></textarea>
            </div>

            <div className={`p-1 ${styles.btnsWrapper}`}>
              <div>
                <button
                  type="button"
                  className="border-0"
                  onClick={() => {
                    if (textAreaVal === "") {
                      toast("No content found", {
                        style: {
                          background: "#EA5050",
                          color: "white",
                          height: "40px",
                        },
                        hideProgressBar: true,
                        closeOnClick: true,
                        pauseOnHover: true,
                        type: "warning",
                      });
                    } else {
                      setisClear(true);
                      setTimeout(() => {
                        setisClear(false);
                      }, 1500);
                      settextAreaVal("");
                    }
                  }}
                >
                  <Tippy
                    content={isClear ? "Cleared" : "Clear?"}
                    hideOnClick={false}
                  >
                    <img
                      src="https://smallseotools.com/webimages/clear_txt.svg"
                      alt="clearAll"
                    />
                  </Tippy>
                </button>
              </div>
            </div>

            <div className="row m-2">
              <div className={`col-12 text-center ${styles.MD5Btn}`}>
                <button
                  type="submit"
                  onClick={(e) => {
                    if (textAreaVal === "") {
                      e.preventDefault();
                      toast("No content found", {
                        style: {
                          background: "#EA5050",
                          color: "white",
                          height: "40px",
                        },
                        hideProgressBar: true,
                        closeOnClick: true,
                        pauseOnHover: true,
                        type: "warning",
                      });
                    } else {
                      e.preventDefault();

                      convertData(textAreaVal);
                      scrollToResult();
                    }
                  }}
                >
                  Generate MD5
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>

      {showResult ? (
        <div ref={resultRef}>
          <Result
            FormattedResult={FormattedResult}
            setshowResult={setshowResult}
            settextAreaVal={settextAreaVal}
            mainTool={mainTool}
          />
        </div>
      ) : (
        ""
      )}
      <ToolDesc />
    </>
  );
};
