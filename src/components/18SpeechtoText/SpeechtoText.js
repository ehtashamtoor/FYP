import React, { useState } from 'react'
import { Result } from './Result'
import styles from './SpeechtoText.module.css'
import { ToolDesc } from './ToolDesc'


export const SpeechtoText = () => {
    const [showResult, setShowResult] = useState(false);

    return (
        <>
            <div className={`col-md-9 col-12 mt-2 m-2 ${styles.toolWrapper}`}>
                <div className={`col-12 p-2 ${styles.Heading} text-center`}>
                    <h4>
                        Speech to Text
                    </h4>
                </div>

                <div className={`col-12 pb-1 p-3 ${styles.ToolMain}`}>
                    <p className='text-center'>
                        Our speech to text or voice recognition tool lets you convert your audio or speech to text in one click.
                    </p>


                    <Result />
                    <div className={`p-3 ${styles.mainArea}`}>
                        <div className='bg-white p-5'>
                            <div className="col-12 p-5  d-flex flex-column justify-content-center align-items-center">
                                <div className="text-center" style={{ cursor: "pointer" }}>
                                    <img
                                        className="mb-2"
                                        src="https://smallseotools.com/webimages/spt-mic.svg"
                                        alt="Speaking microtime"
                                    />
                                    <div className="f18 font-weight-bold mt-1 mb-2"><b>Record Audio</b></div>
                                </div>
                                <div className="text-center mt-2 fs-6">
                                    Click on the microphone icon and begin speaking for as long as you like.
                                </div>
                                <select
                                    className={`mt-4 ${styles.select}`}
                                    id="speaking_lang"
                                    name="speaking_lang"
                                >
                                    <option value={0}>Afrikaans</option>
                                    <option value="am-ET">አማርኛ</option>
                                    <option value="az-AZ">Azərbaycanca</option>
                                    <option value="bn-BD">বাংলা</option>
                                    <option value="id-ID">Bahasa Indonesia</option>
                                    <option value="ms-MY">Bahasa Melayu</option>
                                    <option value="ca-ES">Català</option>
                                    <option value="cs-CZ">Čeština</option>
                                    <option value="da-DK">Dansk</option>
                                    <option value="de-DE">Deutsch</option>
                                    <option value="en-US" selected="selected">
                                        English (US)
                                    </option>
                                    <option value="es-AR">Español</option>
                                    <option value="eu-ES">Euskara</option>
                                    <option value="fil-PH">Filipino</option>
                                    <option value="fr-FR">Français</option>
                                    <option value="jv-ID">Basa Jawa</option>
                                    <option value="gl-ES">Galego</option>
                                    <option value="gu-IN">ગુજરાતી</option>
                                    <option value="hr-HR">Hrvatski</option>
                                    <option value="zu-ZA">IsiZulu</option>
                                    <option value="is-IS">Íslenska</option>
                                    <option value="it-IT">Italiano</option>
                                    <option value="kn-IN">ಕನ್ನಡ</option>
                                    <option value="km-KH">ភាសាខ្មែរ</option>
                                    <option value="lv-LV">Latviešu</option>
                                    <option value="lt-LT">Lietuvių</option>
                                    <option value="ml-IN">മലയാളം</option>
                                    <option value="mr-IN">मराठी</option>
                                    <option value="hu-HU">Magyar</option>
                                    <option value="lo-LA">ລາວ</option>
                                    <option value="nl-NL">Nederlands</option>
                                    <option value="ne-NP">नेपाली भाषा</option>
                                    <option value="nb-NO">Norsk bokmål</option>
                                    <option value="pl-PL">Polski</option>
                                    <option value="pt-PT">Português</option>
                                    <option value="ro-RO">Română</option>
                                    <option value="si-LK">සිංහල</option>
                                    <option value="sl-SI">Slovenščina</option>
                                    <option value="su-ID">Basa Sunda</option>
                                    <option value="sk-SK">Slovenčina</option>
                                    <option value="fi-FI">Suomi</option>
                                    <option value="sv-SE">Svenska</option>
                                    <option value="sw-KE">Kiswahili</option>
                                    <option value="ka-GE">ქართული</option>
                                    <option value="hy-AM">Հայերեն</option>
                                    <option value="ta-IN">தமிழ்</option>
                                    <option value="te-IN">తెలుగు</option>
                                    <option value="vi-VN">Tiếng Việt</option>
                                    <option value="tr-TR">Türkçe</option>
                                    <option value="ur-PK">اُردُو</option>
                                    <option value="el-GR">Ελληνικά</option>
                                    <option value="bg-BG">български</option>
                                    <option value="ru-RU">Pусский</option>
                                    <option value="sr-RS">Српски</option>
                                    <option value="uk-UA">Українська</option>
                                    <option value="ko-KR">한국어</option>
                                    <option value="cmn-Hans-CN">中文</option>
                                    <option value="ja-JP">日本語</option>
                                    <option value="hi-IN">हिन्दी</option>
                                    <option value="th-TH">ภาษาไทย</option>
                                </select>
                            </div>
                        </div>


                    </div>
                    <div className="row m-2">
                        <div className={`col-12 text-center ${styles.mainBtns}`}>
                            <button>Reset</button>
                        </div>
                    </div>
                </div>
            </div>
            <ToolDesc />
        </>
    )
}
