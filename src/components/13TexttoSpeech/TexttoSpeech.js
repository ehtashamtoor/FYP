import React, { useState, useEffect } from "react";
import styles from "./TexttoSpeech.module.css";
import { ToolDesc } from "./ToolDesc";

import Tippy from "@tippyjs/react";
import "tippy.js/dist/tippy.css";
import axios from "axios";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useSpeechSynthesis } from "react-speech-kit";

const speedArr = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

export const TexttoSpeech = () => {
  let { speak, voices, speaking, cancel, onEnd } = useSpeechSynthesis();
  let [textareaVal, setTextareaVal] = useState("");
  const [LangIndex, setLangIndex] = useState(0);
  const [rate, setRate] = useState("0");
  let [isSpeaking, setisSpeaking] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    console.log(speaking);
    !speaking && setisSpeaking(false);
  }, [speaking]);
  // console.log(voices);

  const submit = async (e) => {
    e.preventDefault();

    // validation checks for text, speed

    if (textareaVal?.length <= 4) {
      return toast("Please write some words", {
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
    }
    if (rate === "0") {
      return toast("Please select a speed", {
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
    }

    if (isSpeaking) {
      cancel();
      setisSpeaking(false);
    } else {
      speak({ text: textareaVal, rate, voice: voices[LangIndex], pitch: 50 });
      setisSpeaking(true);
    }
  };

  const handleReset = () => {
    setTextareaVal("");
    setRate("0");
    setLangIndex(0);
    setisSpeaking(false);
    cancel();
  };

  useEffect(() => {
    setisSpeaking(false);
  }, [onEnd]);

  return (
    <>
      <ToastContainer />
      <div className={`col-md-9 col-12 mt-2 m-2 ${styles.toolWrapper}`}>
        <div className={`col-12 p-2 ${styles.Heading} text-center`}>
          <h4>Text To Speech</h4>
        </div>

        <div className={`col-12 p-4 ${styles.ToolMain}`}>
          <p className="text-center">
            Text to speech is an online hassle-free utility that converts the
            text entered by the user to voice. Just type your text or upload a
            file, select a language, and click the ‘Play’ button.
          </p>

          <form className={`${styles.form}`} onSubmit={submit}>
            <div className={`form-outline m-auto ${styles.textarea}`}>
              <textarea
                className={`form-control ${styles.text}`}
                rows="12"
                cols="50"
                placeholder="Click Play button to listen to this text."
                value={textareaVal}
                onChange={(e) => {
                  setTextareaVal(e.target.value);
                }}
              ></textarea>
            </div>

            <div
              className={`d-flex align-items-center justify-content-end p-1 ${styles.btnsWrapper}`}
            >
              {/* <div className={`${styles.fileBtns}`}>
                                <label htmlFor="fileupload" className={`text-white ${styles.uploadBtn}`}>
                                    <img src="https://smallseotools.com/webimages/upload_file.svg" alt="paperClip" />
                                    <input type="file" accept='.txt, .doc,.docx,.odt,.tex,.pdf,.rtf' className='d-none' id='fileupload' />
                                    <span className='m-1'>Upload File</span>
                                </label>

                                <button className={`m-1 ${styles.uploadBtns}`}><img src="https://smallseotools.com/webimages/dropbox.svg" alt="dropBox" className='img-fluid' /></button>

                                <button className={`${styles.uploadBtns}`}><img src="https://smallseotools.com/webimages/google-drive.svg" alt="Googledrive" className='img-fluid' /></button>
                            </div> */}
              <div>
                <button
                  className="border-0"
                  type="button"
                  onClick={() => {
                    setTextareaVal("");
                    cancel();
                    setisSpeaking(false);
                  }}
                >
                  <Tippy content="Clear?">
                    <img
                      src="https://smallseotools.com/webimages/clear_txt.svg"
                      alt="clearAll"
                    />
                  </Tippy>
                </button>
              </div>
            </div>

            <div
              className={`border1 border-top-0 p-3 mx-0 d-flex align-items-between ${styles.formatSelects}`}
            >
              <div className="d-flex flex-column gap-2">
                <label className="fw-bold">Select Voices</label>
                <select
                  className={`m-1`}
                  value={LangIndex}
                  onChange={(e) => setLangIndex(e.target.value)}
                >
                  {voices.map((voice, index) => {
                    return (
                      <option key={voice.name} value={index}>
                        {voice.name.split("-")[0]}
                      </option>
                    );
                  })}
                  <option value="en-us">English (US)</option>
                  <option value="es-es">Español (Spain)</option>
                  <option value="ur-pk">Urdu</option>
                  <option value="hi-in">Hindi</option>
                </select>
              </div>

              <div className="d-flex flex-column  gap-2">
                <label className="fw-bold">Select Speed</label>
                <select
                  className="m-1"
                  value={rate}
                  onChange={(e) => setRate(e.target.value)}
                >
                  <option value={0}>Select Speed</option>
                  {speedArr.map((speed) => {
                    return <option value={speed}>{speed}</option>;
                  })}
                </select>
              </div>
            </div>
            <div className="row m-2">
              <div className={`col-12 text-center ${styles.countBtns}`}>
                <button style={{ width: "fit-content" }} type="submit">
                  {isSpeaking ? (
                    <img
                      src="https://smallseotools.com/webimages/tts-pause.svg"
                      alt="pauseBtn"
                    />
                  ) : (
                    <img
                      src="https://smallseotools.com/webimages/tts-play.svg"
                      alt="playBtn"
                    />
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    handleReset();
                  }}
                >
                  Reset
                </button>
              </div>
            </div>
          </form>
        </div>

        <div className={`col-11 pb-4 ${styles.othertoolBtnsBox}`}>
          <div className="col-8">
            <button>Try Other Relevant Tools</button>
          </div>

          <div className={`col-12 p-2 ${styles.otherbtns}`}>
            <button className={`${styles.othertoolBtns}`}>
              Plagiarism Checker
            </button>
            {/* <button className={`${styles.othertoolBtns}`}>Merge PDF</button> */}
          </div>
        </div>
      </div>

      <ToolDesc />
    </>
  );
};
