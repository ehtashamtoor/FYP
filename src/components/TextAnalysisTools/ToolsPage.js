import React from 'react'
import styles from './Toolstyles.module.css'
import { Link } from 'react-router-dom'

export const ToolsPage = () => {

    let ToolsPageObject = {
        mainHeading: "Text Analysis Tools",
        HeadingPara: "A complete set of text tools is now at your fingertips. Check plagiarism, rewrite an article, run a spell checker, count words or change text case.",
    }

    let AllTools = {
        PlagiarismChecker: {
            name: "Plagiarism Checker",
            img: "https://smallseotools.com/webimages/plagiarism_checker.svg",
            componentName: "PlagiarismChecker",
        },
        ArticleRewritter: {
            name: "Article Rewriter",
            img: "https://smallseotools.com/webimages/article_rewriter.svg",
            componentName: "ArticleRewritter",
        },
        GrammarCheck: {
            name: "Grammar Check",
            img: "https://smallseotools.com/webimages/grammar_checker.svg",
            componentName: "GrammarCheck",
        },
        WordCounter: {
            name: "Word Counter",
            img: "https://smallseotools.com/webimages/word_counter.svg",
            componentName: "WordCounter",
        },
        SpellChecker: {
            name: "Spell Checker",
            img: "https://smallseotools.com/webimages/spell_checker.svg",
            componentName: "SpellChecker",
        },
        ParaphrasingTool: {
            name: "Paraphrasing Tool",
            img: "https://smallseotools.com/webimages/paraphrasing.svg",
            componentName: "ParaphrasingTool",
        },
        MD5Generator: {
            name: "MD5 Generator",
            img: "https://smallseotools.com/webimages/md5_generator.svg",
            componentName: "md5",
        },
        UpperLower: {
            name: "Uppercase to Lowercase",
            img: "https://smallseotools.com/webimages/uppercase.svg",
            componentName: "UpperLower",
        },
        WordCombiner: {
            name: "Word Combiner",
            img: "https://smallseotools.com/webimages/word_combiner.svg",
            componentName: "WordCombiner",
        },
        ImgtoText: {
            name: "Image To Text Converter",
            img: "https://smallseotools.com/webimages/img_text.svg",
            componentName: "ImgtoText",
        },
        EngtoEng: {
            name: "Translate English To English",
            img: "https://smallseotools.com/webimages/translate_english.svg",
            componentName: "EngtoEng",
        },
        TxttoImage: {
            name: "Text To Image",
            img: "https://smallseotools.com/webimages/text_img.svg",
            componentName: "TxttoImage",
        },
        TexttoSpeech: {
            name: "Text To Speech",
            img: "https://smallseotools.com/webimages/text_to_speech.svg",
            componentName: "TexttoSpeech",
        },
        JpgToWord: {
            name: "JPG To Word",
            img: "https://smallseotools.com/webimages/jpg_to_word.svg",
            componentName: "JpgToWord",
        },
        SmallTextGen: {
            name: "Small Text Generator",
            img: "https://smallseotools.com/webimages/small_text_generator.svg",
            componentName: "SmallTextGen",
        },
        TextEditor: {
            name: "Online Text Editor",
            img: "https://smallseotools.com/webimages/online_text_editor.svg",
            componentName: "TextEditor",
        },
        ReverseTextGen: {
            name: "Reverse Text Generator",
            img: "https://smallseotools.com/webimages/reverse_text_generator.svg",
            componentName: "ReverseTextGen",
        },
        SpeechtoText: {
            name: "Speech To Text",
            img: "https://smallseotools.com/webimages/speech_to_text.svg",
            componentName: "SpeechtoText",
        },
    }

    return (
        <>
            <div className={`col-md-9 col-12 m-2 ${styles.ToolsPageWrapper}`}>
                <h4 className='col-12 mb-3 text-center'>
                    {ToolsPageObject.mainHeading}
                </h4>
                <div>
                    <p className='text-center p-md-3 p-2 pt-0 pb-0 mb-0'>{ToolsPageObject.HeadingPara}</p>
                </div>

                <div className={`row px-md-5 d-flex justify-content-md-start justify-content-center`}>
                    {
                        Object.values(AllTools).map((tool, index) => {
                            return <Link to={`/${tool.componentName}`} className={`col-xsm-12 col-sm-6 col-md-4 col-lg-3 mt-md-4 text-center ${styles.Tool}`} key={index} >
                                <div className={`${styles.toolimgBox}`}>
                                    <img src={tool.img} alt={tool.name} className='img-fluid' />
                                </div>
                                
                                <span className={`${styles.toolName}`}>{tool.name}</span>
                            </Link >
                            
                        })
                    }
                </div>
            </div>
        </>
    )
}
