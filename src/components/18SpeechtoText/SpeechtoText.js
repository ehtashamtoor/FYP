import React, { useState } from "react";
import { Result } from "./Result";
import styles from "./SpeechtoText.module.css";
import { ToolDesc } from "./ToolDesc";

export const SpeechtoText = () => {
  const [showResult, setShowResult] = useState(false);
  const [selectedLanguage, setSelectedLanguage] = useState("en-US");

  return (
    <>
      <div className={`col-md-9 col-12 mt-2 m-2 ${styles.toolWrapper}`}>
        <div className={`col-12 p-2 ${styles.Heading} text-center`}>
          <h4>Speech to Text</h4>
        </div>

        <div className={`col-12 pb-1 p-3 ${styles.ToolMain}`}>
          <p className="text-center">
            Our speech to text or voice recognition tool lets you convert your
            audio or speech to text in one click.
          </p>

          {showResult ? (
            <Result language={selectedLanguage} />
          ) : (
            <>
              <div className={`p-3 ${styles.mainArea}`}>
                <div className=" p-5">
                  <div className="col-12 p-5  d-flex flex-column justify-content-center align-items-center">
                    <div
                      className="text-center"
                      style={{ cursor: "pointer" }}
                      onClick={() => {
                        setShowResult(true);
                      }}
                    >
                      <img
                        className="mb-2"
                        src="https://smallseotools.com/webimages/spt-mic.svg"
                        alt="Speaking microtime"
                      />
                      <div className="f18 font-weight-bold mt-1 mb-2">
                        <b>Record Audio</b>
                      </div>
                    </div>
                    <div className="text-center mt-2 fs-6">
                      Click on the microphone icon and begin speaking for as
                      long as you like.
                    </div>
                    <select
                      className={`mt-4 ${styles.select}`}
                      id="speaking_lang"
                      name="speaking_lang"
                      value={selectedLanguage}
                      onChange={(e) => {
                        setSelectedLanguage(e.target.value);
                      }}
                    >
                      <option value="en-US" selected="selected">
                        English (US)
                      </option>
                      <option value="ur-PK" selected="selected">
                        Urdu
                      </option>
                      <option value="ar-SA" selected="selected">
                        Arabic
                      </option>
                    </select>
                  </div>
                </div>
              </div>
              {/* <div className="row m-2">
                <div className={`col-12 text-center ${styles.mainBtns}`}>
                  <button>Reset</button>
                </div>
              </div> */}
            </>
          )}
        </div>
      </div>
      <ToolDesc />
    </>
  );
};
