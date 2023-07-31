import React, { useState, useEffect, useRef } from "react";
import { Result } from "./Result";
import { ToolDesc } from "./ToolDesc";
import styles from "./WordCombiner.module.css";

import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export const WordCombiner = () => {
  let resultRef = useRef();
  let MainTool = useRef();
  const scrollToMain = (MainToolRef) => {
    setTimeout(() => {
      if (!MainToolRef.current) return;

      MainToolRef.current.scrollIntoView({ behaviour: "smooth" });
      setshowResult(false);
      setSeparator(" ");
      setWrappIn(" ");
      setPrePhase("");
      setPostPhase("");
      settoggleBtn();
      setTextarea1("");
      setTextarea2("");
      setTextarea3("");

      setCustomSeparator(false);
    }, 300);
  };

  let [Separator, setSeparator] = useState(" ");
  let [WrappIn, setWrappIn] = useState(" ");
  let [PrePhase, setPrePhase] = useState("");
  let [PostPhase, setPostPhase] = useState("");

  let [toggleBtn, settoggleBtn] = useState(0);
  let [Textarea1, setTextarea1] = useState("");
  let [Textarea2, setTextarea2] = useState("");
  let [Textarea3, setTextarea3] = useState("");

  // individual arrays
  let [textArr1, settextArr1] = useState([]);
  let [textArr2, settextArr2] = useState([]);
  let [textArr3, settextArr3] = useState([]);

  // double word array
  let [twoWords12, settwoWords12] = useState([]);
  let [twoWords13, settwoWords13] = useState([]);
  let [twoWords23, settwoWords23] = useState([]);
  let [twoWords, settwoWords] = useState([]);

  // Three words Array
  let [threeWords, setthreeWords] = useState([]);

  // Final combinations array
  let [combinations, setcombinations] = useState([]);

  let [extraOpDiv, setExtraOpDiv] = useState(true);
  let [CustomSeparator, setCustomSeparator] = useState(false);
  let [CustomSepValue, setCustomSepValue] = useState();
  let [showResult, setshowResult] = useState(false);

  const loadSampleData = (index) => {
    if (index === 1) {
      setTextarea1("ladies\nwomen\ndesigner\nfashion");
      setTextarea2("shoes\nboots\nsandals\nstiletto heels");
      setTextarea3("New York\nNew Jersey\nLong Island City\nManhattan");
    } else if (index === 2) {
      setTextarea1("iphone\nipad\nipod\nimac\nmacbook");
      setTextarea2(
        "world\nlife\nweb\nplanet\nhub\ncenter\nclub\ncentral\nspot\nbase\nstuff"
      );
      setTextarea3(".com\n.net\n.org");
    } else if (index === 3) {
      setTextarea1("mountaineering\nclimbing\nhiking\ntrekking");
      setTextarea2('websites\nlinks\nadd url\n"suggest a site"');
      setTextarea3(
        'intitle:list\nin url:resources\nOR "suggest URL"\nOR resources'
      );
    }
    toggle(index);
  };
  const toggle = (index) => {
    settoggleBtn(index);
  };

  const MergeWords = () => {
    // if (PrePhase) {
    //     PrePhase[PrePhase.length] = "ok";
    // }
    // console.log(PrePhase)
    // combine left and middle textarea
    combineLeftMiddle();

    //combine left and right textarea
    combineLeftRight();

    // combine middle and right textarea
    combineMiddleRight();

    // making final two words array
    twoWords = [...twoWords12, ...twoWords13, ...twoWords23];

    // console.log(twoWords)

    // making combination of three words
    combineThreeWords();

    // console.log(threeWords);

    // final combinations
    if (Textarea3 === "") {
      textArr3 = [];
      settextArr3(textArr3);
    } else if (Textarea1 === "") {
      textArr1 = [];
      settextArr1(textArr1);
    } else if (Textarea2 === "") {
      textArr2 = [];
      settextArr2(textArr2);
    }

    // function to wrap single words
    SingleWordWrapper(textArr1, textArr2, textArr3);

    combinations = [
      ...textArr1,
      ...textArr2,
      ...textArr3,
      ...twoWords,
      ...threeWords,
    ];
    // console.log(combinations);
    setcombinations(combinations);
    setshowResult(true);
    scrollToResult(resultRef);
  };

  const SingleWordWrapper = (text1, text2, text3) => {
    for (let i = 0; i < text1.length; i++) {
      text1[i] =
        WrappIn.charAt(0) +
        PrePhase +
        " " +
        text1[i] +
        " " +
        PostPhase +
        WrappIn.charAt(1);
    }
    for (let i = 0; i < text2.length; i++) {
      text2[i] =
        WrappIn.charAt(0) +
        PrePhase +
        " " +
        text2[i] +
        " " +
        PostPhase +
        WrappIn.charAt(1);
    }
    for (let i = 0; i < text3.length; i++) {
      text3[i] =
        WrappIn.charAt(0) +
        PrePhase +
        " " +
        text3[i] +
        " " +
        PostPhase +
        WrappIn.charAt(1);
    }

    textArr1 = text1;
    settextArr1(textArr1);
    textArr2 = text2;
    settextArr2(textArr2);
    textArr3 = text3;
    settextArr3(textArr3);
  };

  const combineLeftMiddle = () => {
    if (Textarea1 !== "" && Textarea2 !== "") {
      textArr1 = Textarea1.split(/\n/g);
      textArr1.forEach((word, i) => {
        if (word === "") {
          textArr1.splice(i, 1);
        }
      });

      textArr2 = Textarea2.split(/\n/g);
      textArr2.forEach((word, i) => {
        if (word === "") {
          textArr2.splice(i, 1);
        }
      });

      twoWords12 = [];

      textArr1.forEach((arr1Word) => {
        textArr2.forEach((arr2Word) => {
          twoWords12.push(
            WrappIn.charAt(0) +
              PrePhase +
              " " +
              arr1Word +
              Separator +
              arr2Word +
              " " +
              PostPhase +
              WrappIn.charAt(1)
          );
        });
      });
      // console.log(twoWords12);
    } else {
      twoWords12 = [];
    }
  };

  const combineLeftRight = () => {
    if (Textarea1 !== "" && Textarea3 !== "") {
      textArr1 = Textarea1.split(/\n/g);
      textArr1.forEach((word, i) => {
        if (word === "") {
          textArr1.splice(i, 1);
        }
      });
      settextArr1(textArr1);

      textArr3 = Textarea3.split(/\n/g);
      textArr3.forEach((word, i) => {
        if (word === "") {
          textArr3.splice(i, 1);
        }
      });
      settextArr3(textArr3);

      twoWords13 = [];
      textArr1.forEach((arr1Word) => {
        textArr3.forEach((arr3Word) => {
          twoWords13.push(
            WrappIn.charAt(0) +
              PrePhase +
              " " +
              arr1Word +
              Separator +
              arr3Word +
              " " +
              PostPhase +
              WrappIn.charAt(1)
          );
        });
      });
    } else {
      twoWords13 = [];
    }
  };
  const combineMiddleRight = () => {
    if (Textarea2 !== "" && Textarea3 !== "") {
      textArr2 = Textarea2.split(/\n/g);
      textArr2.forEach((word, i) => {
        if (word === "") {
          textArr2.splice(i, 1);
        }
      });
      settextArr1(textArr1);

      textArr3 = Textarea3.split(/\n/g);
      textArr3.forEach((word, i) => {
        if (word === "") {
          textArr3.splice(i, 1);
        }
      });
      settextArr3(textArr3);

      twoWords23 = [];
      textArr2.forEach((arr2Word) => {
        textArr3.forEach((arr3Word) => {
          twoWords23.push(
            WrappIn.charAt(0) +
              PrePhase +
              " " +
              arr2Word +
              Separator +
              arr3Word +
              " " +
              PostPhase +
              WrappIn.charAt(1)
          );
        });
      });
    } else {
      twoWords23 = [];
    }
  };

  const combineThreeWords = () => {
    threeWords = [];
    if (Textarea1 !== "" && Textarea3 !== "" && Textarea3 !== "") {
      textArr1 = Textarea1.split(/\n/g);
      textArr1.forEach((word, i) => {
        if (word === "") {
          textArr1.splice(i, 1);
        }
      });

      textArr2 = Textarea2.split(/\n/g);
      textArr2.forEach((word, i) => {
        if (word === "") {
          textArr2.splice(i, 1);
        }
      });

      textArr3 = Textarea3.split(/\n/g);
      textArr3.forEach((word, i) => {
        if (word === "") {
          textArr3.splice(i, 1);
        }
      });

      textArr1.forEach((arr1Word) => {
        textArr2.forEach((arr2Word) => {
          textArr3.forEach((arr3word) => {
            threeWords.push(
              WrappIn.charAt(0) +
                PrePhase +
                " " +
                arr1Word +
                Separator +
                arr2Word +
                " " +
                PostPhase +
                Separator +
                arr3word +
                WrappIn.charAt(1)
            );
          });
        });
      });
    } else {
      threeWords = [];
    }
  };

  const scrollToResult = (resultRef) => {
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
      <ToastContainer
        hideProgressBar={true}
        closeOnClick={true}
        pauseOnHover={true}
        type={"warning"}
      />
      <div
        className={`col-md-9 col-12 mt-2 m-2 ${styles.toolWrapper}`}
        ref={MainTool}
      >
        <div className={`col-12 p-2 ${styles.Heading} text-center`}>
          <h4>MERGE WORDS ONLINE TOOL</h4>
        </div>

        <div className={`col-12 text-center ${styles.ToolMain}`}>
          <p>
            Merge words in a quick and easy way for Google AdWords, link
            building, domain registrations, and database development. Enter the
            words below and click ‘Merge Words’ button.
          </p>

          <div className={`col-12 m-auto p-2 ${styles.ToolMain}`}>
            <div className={`col-12 m-auto p-3 text-center ${styles.Box}`}>
              <div className="fw-bold">
                Type your keywords in the 3 boxes and press Merge!
              </div>
              <div className="fw-bold mt-2 mb-2">Or</div>
              <div className="fw-bold mb-2">Load some sample data</div>

              <div className={`col-6 m-auto ${styles.sampleDataBtns}`}>
                <button
                  className={`${toggleBtn === 1 ? styles.active : ""} `}
                  onClick={() => {
                    loadSampleData(1);
                  }}
                >
                  Adwords
                </button>
                <button
                  className={`${toggleBtn === 2 ? styles.active : ""} `}
                  onClick={() => {
                    loadSampleData(2);
                  }}
                >
                  Domaining
                </button>
                <button
                  className={`${toggleBtn === 3 ? styles.active : ""} `}
                  onClick={() => {
                    loadSampleData(3);
                  }}
                >
                  LinkBuilding
                </button>
              </div>

              <div
                className={`col-12 ${styles.textareaWrapper} d-flex justify-content-around mb-1 flex-wrap`}
              >
                <textarea
                  cols="30"
                  rows="10"
                  name="text1"
                  placeholder="Type Some Words"
                  value={Textarea1}
                  onChange={(e) => {
                    setTextarea1(e.target.value);
                  }}
                ></textarea>

                <textarea
                  cols="30"
                  rows="10"
                  name="text2"
                  placeholder="Type Some Words"
                  value={Textarea2}
                  onChange={(e) => {
                    setTextarea2(e.target.value);
                  }}
                ></textarea>
                <textarea
                  cols="30"
                  rows="10"
                  name="text3"
                  placeholder="Type Some Words"
                  value={Textarea3}
                  onChange={(e) => {
                    setTextarea3(e.target.value);
                  }}
                ></textarea>
              </div>

              <div className={`d-flex flex-wrap ${styles.extraOptionsWrapper}`}>
                <button
                  className={styles.extraOptionBtn}
                  onClick={() => {
                    if (extraOpDiv) {
                      setExtraOpDiv(false);
                      setSeparator("");
                      setWrappIn(" ");
                      setCustomSepValue("");
                    } else {
                      setExtraOpDiv(true);
                    }
                  }}
                >
                  Extra Option
                  <span className={styles.plusMinus}>
                    {extraOpDiv ? "-" : "+"}
                  </span>
                </button>

                <div className={`col-md-6 col-12 ${styles.prePostBox}`}>
                  <div className="d-inline-block">Pre-Phase</div>
                  <input
                    type="text"
                    placeholder="Pre-Phrase"
                    maxLength={5}
                    value={PrePhase}
                    onChange={(e) => {
                      setPrePhase(e.target.value);
                    }}
                  />
                  <div className="d-inline-block">Post-Phase</div>
                  <input
                    type="text"
                    placeholder="Post-Phrase"
                    maxLength={5}
                    value={PostPhase}
                    onChange={(e) => {
                      setPostPhase(e.target.value);
                    }}
                  />
                </div>
              </div>

              {extraOpDiv ? (
                <div className={styles.extraOptionsDiv}>
                  <div className="col-md-5 col-12 m-2">
                    <div className="text-left">Separator:-</div>
                    <select
                      name=""
                      className="w-100"
                      value={Separator}
                      defaultValue=" "
                      onChange={(e) => {
                        e.target.value === "Custom"
                          ? setCustomSeparator(true)
                          : setCustomSeparator(false);
                        setSeparator(e.target.value);
                      }}
                    >
                      <option value="">Nothing</option>
                      <option value=" ">Space</option>
                      <option value="+">+</option>
                      <option value=",">,</option>
                      <option value=".">.</option>
                      <option value={CustomSepValue}>Custom</option>
                    </select>
                    {CustomSeparator ? (
                      <span className="col-md-5 col-12">
                        <div>Custom</div>
                        <input
                          type="text"
                          maxLength="5"
                          required
                          value={CustomSepValue}
                          onChange={(e) => {
                            setSeparator(e.target.value);
                          }}
                        />
                      </span>
                    ) : (
                      ""
                    )}
                  </div>
                  <div className="col-md-5 col-12 m-2">
                    <div>Wrap in:-</div>
                    <select
                      name=""
                      className="w-100"
                      value={WrappIn}
                      onChange={(e) => {
                        setWrappIn(e.target.value);
                      }}
                    >
                      <option value="">Nothing</option>
                      <option value="()">()</option>
                      <option value='""'>" "</option>
                      <option value="''">' '</option>
                      <option value="[]">[ ]</option>
                    </select>
                  </div>
                </div>
              ) : (
                ""
              )}
            </div>
          </div>
        </div>

        <div className="row m-2">
          <div className={`col-12 text-center ${styles.mainBtns}`}>
            <button
              onClick={(e) => {
                e.preventDefault();
                if (
                  (Textarea1 === "" && Textarea3 === "") ||
                  Textarea2 === ""
                ) {
                  toast("No words found to merge", {
                    style: {
                      background: "#EA5050",
                      color: "white",
                      height: "40px",
                    },
                  });
                } else if (
                  (textArr1 === [] && textArr2 === []) ||
                  textArr3 === []
                ) {
                  toast("No words found to merge", {
                    style: {
                      background: "#EA5050",
                      color: "white",
                      height: "40px",
                    },
                  });
                } else {
                  MergeWords();
                }
              }}
            >
              Merge Words
            </button>

            <button
              onClick={() => {
                scrollToMain(MainTool);
              }}
            >
              Reset
            </button>
          </div>
        </div>
      </div>
      {showResult ? (
        <div ref={resultRef}>
          <Result combinations={combinations} />
        </div>
      ) : (
        ""
      )}
      <ToolDesc />
    </>
  );
};
