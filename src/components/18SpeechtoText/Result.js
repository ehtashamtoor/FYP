import React, { useEffect, useState } from "react";
import styles from "./SpeechtoText.module.css";
import SpeechRecognition, {
  useSpeechRecognition,
} from "react-speech-recognition";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Tippy from "@tippyjs/react";
import "tippy.js/dist/tippy.css";

export const Result = ({ language }) => {
  const [isListening, setIsListening] = useState(false);
  const [selectedLanguage, setSelectedLanguage] = useState(language);
  let [isClear, setisClear] = useState(false);
  const [timer, setTimer] = useState(0);
  const [isBold, setisBold] = useState(false);
  const [isItalic, setisItalic] = useState(false);
  const [isUnderline, setisUnderline] = useState(false);
  let [isCopy, setisCopy] = useState(false);
  const {
    transcript,
    isListening: listening,
    resetTranscript,
    browserSupportsSpeechRecognition,
  } = useSpeechRecognition();

  const [FullTranscript, setFullTranscript] = useState("");

  useEffect(() => {
    let interval;
    if (isListening) {
      interval = setInterval(() => {
        setTimer((prevTimer) => prevTimer + 1);
      }, 1000);
    } else {
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [isListening]);

  const formatTime = (time) => {
    const minutes = Math.floor(time / 60);
    const seconds = time % 60;
    return `${minutes.toString().padStart(2, "0")}:${seconds
      .toString()
      .padStart(2, "0")}`;
  };

  useEffect(() => {
    // Start listening when the component mounts
    setIsListening(true);
    SpeechRecognition.startListening({
      continuous: true,
      language: selectedLanguage,
    });
  }, [SpeechRecognition.startListening, selectedLanguage]);

  const handleListening = () => {
    // alert(isListening);
    if (isListening) {
      setIsListening(false);
      SpeechRecognition.stopListening();
    } else {
      setIsListening(true);
      SpeechRecognition.startListening({ continuous: true });
    }
  };

  const clearTranscript = () => {
    resetTranscript();
  };

  // download txt  file
  const DownloadtxtFile = (text, e) => {
    if (transcript === "") {
      return toast.error("Nothing to download", {
        style: { background: "#EA5050", color: "white", height: "40px" },
        hideProgressBar: true,
        closeOnClick: true,
        pauseOnHover: true,
        type: "warning",
      });
    }
    const BlobObj = new Blob([text], { type: "text/plain" });

    const downloadURL = window.URL.createObjectURL(BlobObj);

    e.currentTarget.download = "SpeechToText";
    e.currentTarget.href = downloadURL;
  };

  // handles copy to clipboard
  const handleCopy = (text) => {
    if (transcript === "") {
      return toast.error("Nothing to copy", {
        style: { background: "#EA5050", color: "white", height: "40px" },
        hideProgressBar: true,
        closeOnClick: true,
        pauseOnHover: true,
        type: "warning",
      });
    }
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

  if (!browserSupportsSpeechRecognition)
    return <h1>Oops! Your browser is not supported. Please update it!</h1>;
  return (
    <>
      <div className="col-md-12 output_section">
        <ToastContainer />
        <div className={`bg-white p-md-2 p-0 mt-3 ${styles.bod1}`}>
          <div
            className={`d-flex p-3 justify-content-md-between justify-content-center align-items-center flex-wrap ${styles.bod1} pr-3`}
            style={{ pointerEvents: "auto", opacity: 1 }}
          >
            <div className="d-flex justify-content-start justify-content-center align-items-center flex-wrap">
              <select
                className={`${styles.p_item} ${styles.bod1}`}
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
              <div
                id="download_txt"
                className={`${styles.p_item} ${styles.bod1} d-flex align-items-center justify-content-center`}
              >
                <a
                  className="d-flex align-items-center justify-content-center"
                  onClick={(e) => {
                    DownloadtxtFile(transcript, e);
                  }}
                >
                  <img
                    className={`${styles.down_icon} img-fluid`}
                    src="https://smallseotools.com/webimages/ar_download.svg"
                    alt="downloadIcon"
                  />
                  <span className="text-black" style={{ marginTop: "3px" }}>
                    Download
                  </span>
                </a>
              </div>
              <div
                className={`${styles.p_item} ${styles.bod1} p-2 d-flex align-items-center justify-content-center `}
                onClick={() => {
                  handleCopy(transcript);
                }}
              >
                <Tippy
                  content={isCopy ? "Copied" : "Copy to Clipboard"}
                  hideOnClick={false}
                >
                  <span>
                    <img
                      className={`${styles.spt_copy} img-fluid`}
                      src="https://smallseotools.com/webimages/spt_copy.svg"
                      alt="copyText"
                    />
                    <span id="copy-text">Copy to clipboard</span>
                  </span>
                </Tippy>
              </div>
            </div>

            <div className="d-flex justify-content-center align-items-center mt-md-0 mt-3">
              <div
                className={`${styles.p_item} ${styles.bod1} d-flex align-items-center justify-content-center`}
                onClick={() => {
                  setisBold((prev) => !prev);
                }}
              >
                <Tippy content={isBold ? "unbold" : "Bold"} hideOnClick={false}>
                  <img
                    className={`${styles.spt_actionBtn}`}
                    src="https://smallseotools.com/webimages/bold.svg"
                    alt="bold"
                  />
                </Tippy>
              </div>
              <div
                className={`${styles.p_item} ${styles.bod1} d-flex align-items-center justify-content-center`}
                onClick={() => {
                  setisItalic((prev) => !prev);
                }}
              >
                <Tippy
                  content={isItalic ? "unItalic" : "italic"}
                  hideOnClick={false}
                >
                  <img
                    className={`${styles.spt_actionBtn}`}
                    src="https://smallseotools.com/webimages/italic.svg"
                    alt="italic"
                  />
                </Tippy>
              </div>
              <div
                className={`${styles.p_item} ${styles.bod1} d-flex align-items-center justify-content-center`}
                onClick={() => {
                  setisUnderline((prev) => !prev);
                }}
              >
                <Tippy
                  content={isUnderline ? "" : "underline"}
                  hideOnClick={false}
                >
                  <img
                    className={`${styles.spt_actionBtn}`}
                    src="https://smallseotools.com/webimages/underLine.svg"
                    alt="underline"
                  />
                </Tippy>
              </div>
              <div
                className={`${styles.p_item} ${styles.bod1} d-flex align-items-center justify-content-center`}
                onClick={() => {
                  clearTranscript();
                }}
              >
                <Tippy
                  content={isClear ? "Cleared" : "Clear?"}
                  hideOnClick={false}
                >
                  <img
                    className={`${styles.spt_actionBtn}`}
                    src="https://smallseotools.com/webimages/clear_format.svg"
                    alt="bold"
                  />
                </Tippy>
              </div>
            </div>
          </div>

          <hr />

          <div className="row">
            <div className="col-12 d-flex flex-column justify-content-center align-items-center ">
              <div
                name="result"
                // contentEditable="true"
                className={`${styles.result} ${
                  isBold ? "fw-bold" : "fw-normal"
                } ${isItalic ? "fst-italic" : "fst-normal"} ${
                  isUnderline
                    ? "text-decoration-underline"
                    : "text-decoration-normal"
                } form-control textEditor bg-white bod1 spt_result`}
              >
                {transcript}
              </div>

              <div className={`${styles.start_stop_recording} ${styles.bod1}`}>
                <div className="d-flex flex-column align-items-start justify-content-center mx-4">
                  <div
                    id="rec_time"
                    className={`rec_time ${styles.f18} fw-bold`}
                  >
                    {formatTime(timer)}
                  </div>
                  <div id="rec_status" className={`${styles.recording}`}>
                    {isListening ? "Listening..." : "Stopped..."}
                  </div>
                </div>
                <button
                  className={`btn btn-danger ml-4 ${styles.btn_paused} ${styles.ss_recording}`}
                  onClick={() => {
                    handleListening();
                  }}
                >
                  <span className={`${styles.status_icon} `} />
                  <span id="rec_btnText">
                    {isListening ? "Stop Recording" : "Resume Recording"}
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
