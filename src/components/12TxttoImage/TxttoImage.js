import React, { useState } from 'react'
import styles from './TxttoImage.module.css'
import { ToolDesc } from './ToolDesc';

import Tippy from '@tippyjs/react';
import 'tippy.js/dist/tippy.css';

import { Result } from './Result';

export const TxttoImage = () => {
    let [textareaVal, setTextareaVal] = useState("");
    const [showResult, setShowResult] = useState(false);

    return (
        <>
            <div className={`col-md-9 col-12 mt-2 m-2 ${styles.toolWrapper}`}>
                <div className={`col-12 p-2 ${styles.Heading} text-center`}>
                    <h4>
                        CONVERT TEXT TO IMAGE
                    </h4>
                </div>

                <div className={`col-12 p-4 ${styles.ToolMain}`}>

                    <form action="" className={`${styles.form}`}>

                        <div className={`form-outline m-auto ${styles.textarea}`}>
                            <textarea className={`form-control ${styles.text}`} rows="12" cols="50" placeholder='Type your text to put in Image here'
                                value={textareaVal}
                                onChange={(e) => { setTextareaVal(e.target.value) }}>
                            </textarea>
                        </div>

                        <div className={`d-flex align-items-center justify-content-between p-1 ${styles.btnsWrapper}`}>

                            <span></span>
                            <button className={`text-white ${styles.addTxtBtn}`} onClick={(e) => {
                                e.preventDefault()
                                setShowResult(true)
                            }}>
                                Add text
                            </button>

                            <div>
                                <button className='border-0' onClick={() => { setTextareaVal("") }}>
                                    <Tippy content="Clear?">
                                        <img src="https://smallseotools.com/webimages/clear_txt.svg" alt="clearAll" />
                                    </Tippy>
                                </button>
                            </div>
                        </div>

                        <div className={`d-flex justify-content-between my-1 ${styles.wordInfoBox}`}>
                            <div>
                                Total Word Count: <span id="display_count">0</span>
                            </div>
                            <div>
                                Words Left: <span id="word_left">200</span>
                            </div>
                        </div>

                        <div className={`row m-0 ${styles.formatFont}`}>
                            <div className="col-md-4 col-sm-4 col-12 pl-0 mp_r">
                                <div className="fw_700 text-left">
                                    <b>Font</b>
                                </div>
                                <div>
                                    <select
                                        className=" w-100 p-2 border-0  bg_202223"
                                        name="wrap_in"
                                    >
                                        <option value="Arial">Arial</option>
                                        <option value="Tahoma">Tahoma</option>
                                        <option value="Times new roman">Times new roman</option>
                                        <option value="cursive">Cursive</option>
                                        <option value="fantasy">Fantasy</option>
                                        <option value="monospace">Monospace</option>
                                        <option value="sans-serif">Sans-Serif</option>
                                    </select>
                                </div>
                            </div>
                            <div className="col-md-2 col-sm-2 col-12 pl-0 mp_r">
                                <div className="fw_700 text-left mt-2 mt-md-0">
                                    <b>Font Size</b>
                                </div>
                                <div >
                                    <select
                                        className="w-100 p-2  border-0 bg_202223"
                                        name="wrap_in"
                                    >
                                        <option value={10}>10</option>
                                        <option value={11}>11</option>
                                        <option value={12}>12</option>
                                        <option value={13}>13</option>
                                        <option value={14} selected="selected">
                                            14
                                        </option>
                                        <option value={15}>15</option>
                                        <option value={16}>16</option>
                                        <option value={17}>17</option>
                                        <option value={18}>18</option>
                                        <option value={19}>19</option>
                                        <option value={20}>20</option>
                                        <option value={21}>21</option>
                                        <option value={22}>22</option>
                                        <option value={23}>23</option>
                                        <option value={24}>24</option>
                                        <option value={25}>25</option>
                                        <option value={26}>26</option>
                                        <option value={27}>27</option>
                                        <option value={28}>28</option>
                                        <option value={29}>29</option>
                                        <option value={30}>30</option>
                                        <option value={31}>31</option>
                                        <option value={32}>32</option>
                                        <option value={33}>33</option>
                                        <option value={34}>34</option>
                                        <option value={35}>35</option>
                                        <option value={36}>36</option>
                                        <option value={37}>37</option>
                                        <option value={38}>38</option>
                                        <option value={39}>39</option>
                                        <option value={40}>40</option>
                                        <option value={41}>41</option>
                                        <option value={42}>42</option>
                                        <option value={43}>43</option>
                                        <option value={44}>44</option>
                                        <option value={45}>45</option>
                                        <option value={46}>46</option>
                                        <option value={47}>47</option>
                                        <option value={48}>48</option>
                                        <option value={49}>49</option>
                                        <option value={50}>50</option>
                                        <option value={51}>51</option>
                                        <option value={52}>52</option>
                                        <option value={53}>53</option>
                                        <option value={54}>54</option>
                                        <option value={55}>55</option>
                                        <option value={56}>56</option>
                                        <option value={57}>57</option>
                                        <option value={58}>58</option>
                                        <option value={59}>59</option>
                                        <option value={60}>60</option>
                                        <option value={61}>61</option>
                                        <option value={62}>62</option>
                                        <option value={63}>63</option>
                                        <option value={64}>64</option>
                                        <option value={65}>65</option>
                                        <option value={66}>66</option>
                                        <option value={67}>67</option>
                                        <option value={68}>68</option>
                                        <option value={69}>69</option>
                                        <option value={70}>70</option>
                                        <option value={71}>71</option>
                                        <option value={72}>72</option>
                                        <option value={73}>73</option>
                                        <option value={74}>74</option>
                                        <option value={75}>75</option>
                                        <option value={76}>76</option>
                                        <option value={77}>77</option>
                                        <option value={78}>78</option>
                                        <option value={79}>79</option>
                                        <option value={80}>80</option>
                                        <option value={81}>81</option>
                                        <option value={82}>82</option>
                                        <option value={83}>83</option>
                                        <option value={84}>84</option>
                                        <option value={85}>85</option>
                                        <option value={86}>86</option>
                                        <option value={87}>87</option>
                                        <option value={88}>88</option>
                                        <option value={89}>89</option>
                                        <option value={90}>90</option>
                                        <option value={91}>91</option>
                                        <option value={92}>92</option>
                                        <option value={93}>93</option>
                                        <option value={94}>94</option>
                                        <option value={95}>95</option>
                                        <option value={96}>96</option>
                                        <option value={97}>97</option>
                                        <option value={98}>98</option>
                                        <option value={99}>99</option>
                                        <option value={100}>100</option>
                                        <option value={101}>101</option>
                                        <option value={102}>102</option>
                                        <option value={103}>103</option>
                                        <option value={104}>104</option>
                                        <option value={105}>105</option>
                                        <option value={106}>106</option>
                                        <option value={107}>107</option>
                                        <option value={108}>108</option>
                                        <option value={109}>109</option>
                                        <option value={110}>110</option>
                                        <option value={111}>111</option>
                                        <option value={112}>112</option>
                                        <option value={113}>113</option>
                                        <option value={114}>114</option>
                                        <option value={115}>115</option>
                                        <option value={116}>116</option>
                                        <option value={117}>117</option>
                                        <option value={118}>118</option>
                                        <option value={119}>119</option>
                                        <option value={120}>120</option>
                                    </select>
                                </div>
                            </div>
                        </div>


                        <div className="row m-0">
                            <div className="col-md-7 p-0">
                                <div className="row m-0">

                                    <div className="col-lg-4 col-md-6 col-12 pl-0 mp_r my-3">
                                        <div className="tog_765">
                                            <div className={`${styles.menuTitle}`}>Text</div>
                                            <div className={`border1 d-flex align-items-center ${styles.colorBox}`}>
                                                <input
                                                    className={`p-0 border-0 bg-white mr-2 ${styles.colInput}`}
                                                    name="blue"
                                                    type="color"
                                                />
                                                <span className="fs14 fw_600">
                                                    Select Color
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="col-lg-4 col-md-6 col-12 pl-0 mp_r my-3">
                                        <div className="tog_765">
                                            <div className={`${styles.menuTitle}`}>Background</div>
                                            <div className={`border1 d-flex align-items-center ${styles.colorBox}`}>
                                                <input
                                                    className={`p-0 border-0 bg-white mr-2 ${styles.colInput}`}
                                                    name="blue"
                                                    type="color"
                                                    defaultValue="#ffffff"
                                                />
                                                <span className="fs14 fw_600">
                                                    Select Color
                                                </span>
                                            </div>

                                        </div>
                                    </div>
                                    <div className="col-lg-4 col-md-6 col-12 pl-0 mp_r my-3">
                                        <div className="tog_765">
                                            <div className={`${styles.menuTitle}`}>Text Background</div>
                                            <div className={`border1 d-flex align-items-center ${styles.colorBox}`}>
                                                <input
                                                    className={`p-0 border-0 bg-white mr-2 ${styles.colInput}`}
                                                    name="blue"
                                                    type="color"
                                                    defaultValue="#ffffff"
                                                />
                                                <span className="fs14 fw_600">
                                                    Select Color
                                                </span>
                                            </div>
                                        </div>
                                    </div>

                                </div>
                            </div>
                            <div className="col-md-5 p-0 my-3">
                                <div className="menu_heading fw_700 text-left">
                                    <strong>Change Zoom Level</strong>
                                </div>
                                <input
                                    className={`${styles.customRange}`}
                                    step=".1"
                                    max="2.05"
                                    min=".05"
                                    name="blue"
                                    type="range"
                                    defaultValue=""
                                />
                            </div>
                        </div>
                    </form>

                </div>

            </div>

            {
                showResult ? <Result /> : ""
            }
            <ToolDesc />
        </>
    )
}
