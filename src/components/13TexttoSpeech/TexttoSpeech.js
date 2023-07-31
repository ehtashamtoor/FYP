import React, { useState, useEffect } from "react";
import styles from "./TexttoSpeech.module.css";
import { ToolDesc } from "./ToolDesc";

import Tippy from "@tippyjs/react";
import "tippy.js/dist/tippy.css";

const speedArr = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
const pitchArr = [
  0.5, 1, 1.5, 2, 2.5, 3, 3.5, 4, 4.5, 5, 5.5, 6, 6.5, 7, 7.5, 8, 8.5, 9, 9.5,
  10,
];

export const TexttoSpeech = () => {
  let [textareaVal, setTextareaVal] = useState("");
  const [selectedLanguage, setSelectedLanguage] = useState("en-US");
  const [pitch, setPitch] = useState(0);
  const [rate, setRate] = useState(0);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const submit = (e) => {
    e.preventDefault();

    const utterance = new SpeechSynthesisUtterance(textareaVal);
    utterance.lang = selectedLanguage;
    utterance.pitch = pitch;
    utterance.rate = rate;
    utterance.volume = 20;
    console.log(utterance);
    window.speechSynthesis.speak(utterance);
  };

  const isLanguageSupported = (lang) => {
    return window.speechSynthesis
      .getVoices()
      .some((voice) => voice.lang === lang);
  };

  // Usage
  // console.log(isLanguageSupported("en-US"));

  return (
    <>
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
              className={`border1 border-top-0 p-3 row mx-0 align-items-center ${styles.formatSelects}`}
            >
              <select
                className={`m-1`}
                value={selectedLanguage}
                onChange={(e) => setSelectedLanguage(e.target.value)}
              >
                <option value="en-US">English (US)</option>
                <option value="es-ES">Español (Spain)</option>
                <option value="ur-PK">Urdu</option>
              </select>

              <select
                className="m-1"
                id="voice_speed"
                value={rate}
                onChange={(e) => setRate(e.target.value)}
              >
                <option value={""}>Select Speed</option>
                {speedArr.map((speed) => {
                  return <option value={speed}>{speed}</option>;
                })}
              </select>
              <select
                className="m-1"
                id="voice_pitch"
                value={pitch}
                onChange={(e) => {
                  setPitch(e.target.value);
                }}
              >
                <option value="0" selected="">
                  Select Pitch
                </option>
                {pitchArr.map((ptch) => {
                  return <option value={ptch}>{ptch}</option>;
                })}
              </select>
            </div>
            <div className="row m-2">
              <div className={`col-12 text-center ${styles.countBtns}`}>
                <button style={{ width: "fit-content" }} type="submit">
                  <img
                    src="https://smallseotools.com/webimages/tts-play.svg"
                    alt="playBtn"
                  />
                </button>
                <button type="button">Reset</button>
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
