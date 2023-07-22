import React from 'react'
import styles from './SpeechtoText.module.css'

export const Result = () => {
    return (
        <>
            <div className="col-md-12 output_section d-none">
                <div className={`bg-white p-md-2 p-0 mt-3 ${styles.bod1}`}>
                    <div className={`d-flex p-3 justify-content-md-between justify-content-center align-items-center flex-wrap ${styles.bod1} pr-3`} style={{ pointerEvents: 'auto', opacity: 1 }}>
                        <div className="d-flex justify-content-start justify-content-center align-items-center flex-wrap">

                            <select className={`speaking_lang ${styles.p_item} ${styles.bod1}`} id="select_language" name="speaking_lang">
                                <option value={0}>Afrikaans</option><option value="am-ET">አማርኛ</option><option value="az-AZ">Azərbaycanca</option><option value="bn-BD">বাংলা</option><option value="id-ID">Bahasa Indonesia</option><option value="ms-MY">Bahasa Melayu</option><option value="ca-ES">Català</option><option value="cs-CZ">Čeština</option><option value="da-DK">Dansk</option><option value="de-DE">Deutsch</option><option value="en-US" selected="selected">English (US)</option><option value="es-AR">Español</option><option value="eu-ES">Euskara</option><option value="fil-PH">Filipino</option><option value="fr-FR">Français</option><option value="jv-ID">Basa Jawa</option><option value="gl-ES">Galego</option><option value="gu-IN">ગુજરાતી</option><option value="hr-HR">Hrvatski</option><option value="zu-ZA">IsiZulu</option><option value="is-IS">Íslenska</option><option value="it-IT">Italiano</option><option value="kn-IN">ಕನ್ನಡ</option><option value="km-KH">ភាសាខ្មែរ</option><option value="lv-LV">Latviešu</option><option value="lt-LT">Lietuvių</option><option value="ml-IN">മലയാളം</option><option value="mr-IN">मराठी</option><option value="hu-HU">Magyar</option><option value="lo-LA">ລາວ</option><option value="nl-NL">Nederlands</option><option value="ne-NP">नेपाली भाषा</option><option value="nb-NO">Norsk bokmål</option><option value="pl-PL">Polski</option><option value="pt-PT">Português</option><option value="ro-RO">Română</option><option value="si-LK">සිංහල</option><option value="sl-SI">Slovenščina</option><option value="su-ID">Basa Sunda</option><option value="sk-SK">Slovenčina</option><option value="fi-FI">Suomi</option><option value="sv-SE">Svenska</option><option value="sw-KE">Kiswahili</option><option value="ka-GE">ქართული</option><option value="hy-AM">Հայերեն</option><option value="ta-IN">தமிழ்</option><option value="te-IN">తెలుగు</option><option value="vi-VN">Tiếng Việt</option><option value="tr-TR">Türkçe</option><option value="ur-PK">اُردُو</option><option value="el-GR">Ελληνικά</option><option value="bg-BG">български</option><option value="ru-RU">Pусский</option><option value="sr-RS">Српски</option><option value="uk-UA">Українська</option><option value="ko-KR">한국어</option><option value="cmn-Hans-CN">中文</option><option value="ja-JP">日本語</option><option value="hi-IN">हिन्दी</option><option value="th-TH">ภาษาไทย</option>
                            </select>

                            <div id="download_txt" className={`${styles.p_item} ${styles.bod1} d-flex align-items-center justify-content-center`}>
                                <img className={`${styles.down_icon} img-fluid`} src="https://smallseotools.com/webimages/ar_download.svg" alt="downloadIcon" />
                                <span id="download-text" style={{ marginTop: '3px' }}>Download</span>
                            </div>

                            <div className={`${styles.p_item} ${styles.bod1} p-2 d-flex align-items-center justify-content-center `}>
                                <img className={`${styles.spt_copy} img-fluid`} src="https://smallseotools.com/webimages/spt_copy.svg" alt="download-icon" />
                                <span id="copy-text">Copy to clipboard</span>
                            </div>
                        </div>

                        <div className="d-flex justify-content-center align-items-center mt-md-0 mt-3">
                            <div className={`${styles.p_item} ${styles.bod1} d-flex align-items-center justify-content-center`}>
                                <img className={`${styles.spt_actionBtn}`} src="https://smallseotools.com/webimages/bold.svg" alt="bold" />
                            </div>
                            <div className={`${styles.p_item} ${styles.bod1} d-flex align-items-center justify-content-center`}>
                                <img className={`${styles.spt_actionBtn}`} src="https://smallseotools.com/webimages/italic.svg" alt="bold" />
                            </div>
                            <div className={`${styles.p_item} ${styles.bod1} d-flex align-items-center justify-content-center`}>
                                <img className={`${styles.spt_actionBtn}`} src="https://smallseotools.com/webimages/underLine.svg" alt="bold" />
                            </div>
                            <div className={`${styles.p_item} ${styles.bod1} d-flex align-items-center justify-content-center`}>
                                <img className={`${styles.spt_actionBtn}`} src="https://smallseotools.com/webimages/clear_format.svg" alt="bold" />
                            </div>
                        </div>
                    </div>

                    <hr />

                    <div className="row">
                        <div className="col-12 d-flex flex-column justify-content-center align-items-center ">
                            <div name="result" contentEditable="true" className={`${styles.result} form-control textEditor bg-white bod1 spt_result`}>Hello how are you hello </div>

                            <div className={`${styles.start_stop_recording} ${styles.bod1}`} >
                                <div className="d-flex flex-column align-items-start justify-content-center mx-4">
                                    <div id="rec_time" className={`rec_time ${styles.f18} fw-bold`}>00:05</div>
                                    <div id="rec_status" className={`${styles.recording}`}>Stopped...</div>
                                </div>
                                <button className={`btn btn-danger ml-4 ${styles.btn_paused} ${styles.ss_recording}`}>
                                    <span className={`${styles.status_icon} ${styles.paused_icon}`} />
                                    <span id="rec_btnText">Resume Recording</span>
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

        </>
    )
}
