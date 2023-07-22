import React, { useState, useEffect, useRef } from 'react'
import styles from './WordCounter.module.css'

import wordify from 'wordify'
import _ from 'lodash'

export const Result = ({ Counter, textareaVal, setshowResult, mainTool, resetField }) => {

    const [AllWords, setAllWords] = useState([])
    const [Words, setWords] = useState(0)
    const [Charc, setCharc] = useState(0)
    const [Syllable, setSyllable] = useState(0)
    const [Sentence, setSentence] = useState(0)
    const [ReadTime, setReadTime] = useState(0)
    const [CharcWithSpace, setCharcWithSpace] = useState(0) // all
    const [CharcWithoutSpace, setCharcWithoutSpace] = useState(0) // charc



    const [top1Words, settop1Words] = useState([]) // top1words
    const [top2Words, settop2Words] = useState([]) // top2words
    const [topWordNum, settopWordNum] = useState(5) // topwordsnum

    const [LongSen, setLongSen] = useState([])
    const [LongWords, setLongWords] = useState([])
    const [ShortWords, setShortWords] = useState([])
    const [MaxLongWords, setMaxLongWords] = useState([])

    useEffect(() => {

        // console.log(Counter)
        setWords(Counter.words)
        setCharc(Counter.characters)
        setSyllable(Counter.syllables)
        setReadTime(Counter.ReadTime)
        setSentence(Counter.sentences)
        setCharcWithSpace(Counter.all)
        setCharcWithoutSpace(Counter.characters)

        // console.log(textareaVal)

        settop1Words(get1TopWords(textareaVal, topWordNum))
        // console.log(top1Words);

        // getting longest sentence, its words, its characters
        let Longsen = getLongSen(textareaVal)
        setLongSen(Longsen)

        // getting long words length
        let longwords = getLongWords(textareaVal)
        setLongWords(longwords)

        // getting short words length
        let shortwords = getShortWords(textareaVal)
        setShortWords(shortwords)

        // getting maximum long words
        let maxLongWords = getMaxLongWords(textareaVal);
        setMaxLongWords(maxLongWords)




        // let removedPunctuation = textareaVal.replace(/[.,\/#!$%\^&\*;:{}=\-_`~()]/g, "");
        // setAllWords(removedPunctuation.split(/\s+/));

        // for (let i = 0; i < AllWords.length - 1; i++) {
        //     top2Words.push(AllWords[i] + " " + AllWords[i + 1])
        // }

        // settop2Words(top2Words);
        // console.log(top2Words)

        // const count = []

        // top2Words.forEach(word => {
        //     if (count[word]) {
        //         count[word] += 1
        //     } else {
        //         count[word] = 1
        //     }
        // });
        // console.log(count)

        // let words2countFreq = frequency.map((word) => {
        //     let pieces = word.split(":");
        //     return { word: pieces[0], count: parseInt(pieces[1]) }
        // })
        // console.log(words2countFreq)
        // console.log(count)

    }, [Counter, topWordNum])

    const get1TopWords = (textareaVal, num) => {

        let word1density = wordify.stats(textareaVal);

        let wordFreqArr = Object.entries(word1density);

        let sortedTopWords = wordFreqArr.sort((a, b) => b[1].count - a[1].count);
        let top1Words = sortedTopWords.slice(0, num);
        return top1Words;
    }

    const getLongSen = (textareaVal) => {
        // get longest sentence
        const sentences = textareaVal.split(/[.!?]+/);

        const longestSen = _.maxBy(sentences, sentence => sentence.length)
        let charsInLongSen = longestSen.split("")
        let wordsInLongSen = longestSen.split(" ");
        return [longestSen, charsInLongSen.length, wordsInLongSen.length]
    }
    const getLongWords = (textareaVal) => {
        let removePunctuation = textareaVal.replace(/[.,\/#!$%\^&\*;:{}=\-_`~()]/g, "");
        let words = removePunctuation.split(/\s+/);
        const longWords = _.filter(words, word => word.length >= 7)

        return longWords
    }
    const getShortWords = (textareaVal) => {
        let removePunctuation = textareaVal.replace(/[.,\/#!$%\^&\*;:{}=\-_`~()]/g, "");
        let words = removePunctuation.split(/\s+/);
        const shortWords = _.filter(words, word => word.length <= 3)

        return shortWords
    }

    const getMaxLongWords = (textareaVal) => {
        let longWords = getLongWords(textareaVal);
        let longestWord = longWords.sort((a, b) => b.length - a.length)[0];
        let maxLongWords = []
        longWords.forEach(word => {
            if (word.length === longestWord.length && !maxLongWords.includes(word)) {
                maxLongWords.push(word)
            }
        })

        return maxLongWords
    }

    // scroll to Main Tool
    const scrollToMain = (MainToolRef) => {

        setTimeout(() => {
            if (!MainToolRef.current) return

            resetField('textareaValue');
            MainToolRef.current.scrollIntoView({ behaviour: "smooth" });
            setshowResult(false);
        }, 300);
    }

    return (
        <>
            <div className="col-md-9 col-12 m-2" >
                <p className='col-12 text-center fw-bold fs-5 my-3'>Result</p>

                <div className="col-11 m-auto d-flex justify-content-between">
                    <div className={`${styles.stat_count} bg-white d-flex align-items-center justify-content-center`}>
                        <div className='text-center'>
                            <span className={`text-white d-inline-block fw-bold px-2 text-center ${styles.span_green}`} id="num_word">
                                {Words}
                            </span>
                            <div className="fw_600" id="put_words" data-min="Word" data-mins="Words">Words</div>
                        </div>
                    </div>
                    <div className={`${styles.stat_count} bg-white d-flex align-items-center justify-content-center`}>
                        <div className='text-center'>
                            <span className={`text-white d-inline-block fw-bold px-2 text-center ${styles.span_blue}`} id="num_character">{CharcWithSpace}
                            </span>
                            <div className="fw_600">Characters</div>
                        </div>
                    </div>
                    <div className={`${styles.stat_count} bg-white d-flex align-items-center justify-content-center`}>
                        <div className='text-center'>
                            <span className={`text-white d-inline-block fw-bold px-2 text-center ${styles.span_red}`} id="num_syllable">
                                {Syllable}
                            </span>
                            <div className="fw_600">Syllables</div>
                        </div>
                    </div>
                    <div className={`${styles.stat_count} bg-white d-flex align-items-center justify-content-center`}>
                        <div className='text-center'>
                            <span className={`text-white d-inline-block fw-bold px-2 text-center ${styles.span_green}`} id="num_sentence">
                                {Sentence}
                            </span>
                            <div className="fw_600" id="put_sentence" data-min="Sentence" data-mins="Sentences">Sentence</div>
                        </div>
                    </div>
                    <div className={`${styles.stat_count} bg-white d-flex align-items-center justify-content-center`}>
                        <div className='text-center'>
                            <span className={`text-white d-inline-block fw-bold px-2 text-center ${styles.span_red}`} id="estimate_reading_time2">
                                {
                                    ReadTime.minutes === 0 ? 1 : ReadTime.minutes
                                } Min
                            </span>
                            <div className="fw_600">Read Time</div>
                        </div>
                    </div>
                </div>

                <div className='row justify-content-between'>

                    <div className='w-50 col-12 my-2'>
                        <div className={`${styles.ex_word_count} my-2 bg-white p-4`}>
                            <div className={`${styles.res_inn_heading} text-center`}>BASIC WORDS COUNT STATISTICS</div>
                            <div className="row">
                                <div className="col-md-12">
                                    <div className={`col p-1 d-flex justify-content-between ${styles.ewcs_info} align-items-center`}>
                                        <div>Total Words</div>
                                        <div className={`${styles.ewcs_stats} text-white`} id="num_syllable">
                                            {Words}
                                        </div>
                                    </div>
                                    <div className={`col p-1 d-flex justify-content-between ${styles.ewcs_info} align-items-center`}>
                                        <div>Total Characters (with space)</div>
                                        <div className={`${styles.ewcs_stats} text-white`} id="num_sentence">
                                            {CharcWithSpace}
                                        </div>
                                    </div>
                                    <div className={`col p-1 d-flex justify-content-between ${styles.ewcs_info} align-items-center`}>
                                        <div>Total Characters (without space)</div>
                                        <div className={`${styles.ewcs_stats} text-white`} id="num_unique_word">
                                            {CharcWithoutSpace}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className={`${styles.ex_word_count} my-2 bg-white p-4`}>
                            <div className={`${styles.res_inn_heading} text-center`}>READING TIME</div>
                            <div className="row fw_700">
                                <div className="col-md-12">
                                    <div className={`col p-1 d-flex justify-content-between ${styles.ewcs_info} align-items-center`}>
                                        <div>Estimated Reading Time</div>
                                        <div className={`${styles.ewcs_statsRed} text-white`} id="num_syllable">
                                            {
                                                ReadTime.minutes === 0 ? 1 : ReadTime.minutes
                                            } Min
                                        </div>
                                    </div>
                                    <div className={`col p-1 d-flex justify-content-between ${styles.ewcs_info} align-items-center`}>
                                        <div>Estimated Speaking Time</div>
                                        <div className={`${styles.ewcs_statsRed} text-white`} id="num_sentence">
                                            1 Min
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className={`w-50 col-12 my-3 ${styles.word_tabs}`}>

                        <div className="bg-white p-4">
                            <div className={`${styles.res_inn_heading} text-center mb-3`}>TOP WORDS DENSITY</div>
                            <div className="row m-0 mb-4">
                                <div className="col-4 p-0 d-flex align-items-center">
                                    <div className="length_stat">Top</div>
                                    <input className={`${styles.topWords_input} p-2`} type="number" min={1} size={4} value={topWordNum} onChange={(e) => { settopWordNum(e.target.value) }} />
                                </div>
                                <div className="col-8 p-0 d-flex align-items-center">
                                    <div className="length_stat fs-6 mx-2" id="Exclude">Exclude Grammar Words</div>
                                    <div className="slideThree">
                                        <label className={`${styles.switch} m-0`} htmlFor="slideThree">
                                            <input type="checkbox" id="slideThree" name="exclude-grammar-word-switcher" style={{ display: 'none' }} defaultValue="None" defaultChecked />
                                            <span className={`${styles.slider}`}>
                                                <span className="on mx-1">ON</span>
                                                <span className="off">OFF</span>
                                            </span>
                                        </label>
                                    </div>
                                </div>
                            </div>
                            <div className="col p-0">
                                <ul className={`${styles.nav} nav-pills`} role="tablist">
                                    <li className={`${styles.nav_itemm}`}>
                                        <button className={`${styles.nav_linkk} ${styles.active} rounded-0 mb-1 `}>1 Word</button>
                                    </li>
                                    <li className={`${styles.nav_itemm}`}>
                                        <button className={`${styles.nav_linkk} rounded-0 mb-1`}>2 Words</button>
                                    </li>
                                    <li className={`${styles.nav_itemm}`}>
                                        <button className={`${styles.nav_linkk} rounded-0 mb-1`}>3 Words</button>
                                    </li>
                                </ul>

                                <div className="tab-content text-left">
                                    <div id="tab-1" className="tab-pane p-0 active">
                                        <div className={`text-left ${styles.words_density} ${styles.cus_scrollbar}`}>
                                            <div id="keyword_density-tab-1-table">

                                                {
                                                    top1Words.map((word, index) => {
                                                        return <div key={index} className={`row m-0 ${styles.densityRow} ${index % 2 !== 0 ? styles.densityRowGray : ""} ${styles.bod1} ${styles.length_stat}`}>
                                                            <div className="col-md-9 col-sm-8 col-8 d-flex align-items-center border1 p-2 text-left">
                                                                {++index}. {word[0]}
                                                            </div>
                                                            <div className={`col-md-3 col-sm-4 col-4 d-flex align-items-center justify-content-center ${styles.bod1} p-2 border-left-0 border-bottom-0 border-top-0`}>
                                                                {word[1].count} (6.3%)
                                                            </div>
                                                        </div>
                                                    })
                                                }
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="col-md-12 mx-2">
                    <div className="col-md-12 p-0">
                        <div className="border1 bg-white p-4 mt-3">
                            <div className={`${styles.res_inn_heading} text-center mb-3`}>LENGTH STATISTICS</div>
                            <div className={`row m-0 text-left ${styles.length_stat} fw-bold`}>
                                <div className={`col-sm-4 col-6 p-2 ${styles.bg_white}`}>Short Words</div>
                                <div className={`col-sm-8 col-6 p-2 ${styles.bg_white} fw-normal`} id="num_short_word">
                                    {ShortWords.length}
                                    <span className="stat_percentage"> (34%) </span></div>
                                <div className={`col-sm-4 col-6 p-2 ${styles.bg_gray}`}>Long Words</div>
                                <div className={`col-sm-8 col-6 p-2 ${styles.bg_gray} fw-normal`} id="num_long_word">
                                    {LongWords.length}
                                    <span className="stat_percentage"> (9%) </span></div>
                                <div className={`col-sm-4 col-6 p-2 ${styles.bg_white}`}>Longest Sentence (by number of characters)</div>
                                <div className={`col-sm-8 col-6 p-2 ${styles.bg_white} fw-normal`}>

                                    {LongSen[1]} characters, {LongSen[2]} words : {LongSen[0]}

                                </div>
                                <div className={`col-sm-4 col-6 p-2 ${styles.bg_gray}`}>Longest Word(s) (by number of characters)</div>
                                <div className={`col-sm-8 col-6 p-2 ${styles.bg_gray} fw-normal`}>
                                    {MaxLongWords[0] ? MaxLongWords[0].length : ""} characters: {
                                        MaxLongWords.map((word, i) => {
                                            return <span key={i}>
                                                &nbsp;{word} {i === MaxLongWords.length - 1 ? "" : ","}
                                            </span>
                                        })
                                    }
                                </div>
                            </div>
                            <div className="col p-0 mt-3 text-center">
                                <button className={`${styles.tool_btn} px-3 text-white border-0 m-1`} type="button" onClick={() => {
                                    scrollToMain(mainTool);
                                    // window.location.reload(false)
                                }}>
                                    Count Words Again
                                </button>
                                <span className="d-inline-flex m-1 ar_tryagain" data-toggle="tooltip" data-name="Try New" data-original-title="Try New" />
                            </div>
                        </div>
                    </div>

                </div>

            </div>
        </>
    )
}
