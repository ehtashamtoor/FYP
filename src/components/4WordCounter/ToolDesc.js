import React from 'react'
import styles from './WordCounter.module.css'


export const ToolDesc = () => {

    let ToolInfo = {
        heading1: {
            text: "THE ERA OF WORD COUNTER TOOL IS UPON US!",
            heading1Paras: {
                para1: "Whether you are an established writer or just another Internet rambler, we are now all living in the era of word counts.",
                para2: "From social media character limits, to lengthy document requirements in corporate settings, if you’ve been writing words, then you’ve been operating with text counts, whether you are aware of it or not.",
                para3: "See? The era of character count limits is truly upon us!",
                para4: "You need to always stay on point, ensuring your content stays within the limits of these relevant platforms… so that you don’t unwittingly end up having to reduce or increase your count words back and forth just to meet some requirements.",
                para5: "For that to happen, you need a text counter tool.",
                para6: "But using a word calculator does more than helping you count social media post characters.",
            },
            List: {
                li1: "Twitter used to limit us to 140 characters, but later pushed it to 280.",
                li2: "Facebook wouldn’t let you post anything that is longer than 63,206 characters or even let you comment using using more than 8,000 characters.",
                li3: "How about Instagram’s 30 hashtags limit? The limited 2,200 characters they allow in your Instagram captions will even get truncated after just 125.",
                li4: "We even hear that for your blog post to break into a first page ranking on Google, it may have to stay north of 1800 words."
            }
        },
        heading2: {
            text: "WHY USE AN ONLINE WORD COUNT TOOL?",
            heading2Paras: {
                para1: "Well, first off, if you’re wondering why you should be using an online Word Counter Tool, then try character counter of your content manually. Before you get to line #7, you will realize that the exercise is quite difficult, if not practically frustrating.",
                para2: "And besides, who wants to waste precious time counting a lengthy document, when you can easily get help from a tool like ours.",
                para3: "Meet our counter and word finder online tool, Count Number of words with Small SEO Tools. It is a smart count word calculator which delivers results in an eye blink."
            }
        },
        heading3: {
            text: "ABOUT TEXT CHECKER",
            heading3Paras: {
                para1: "Word Finder is a tool we’ve developed to help you in finding and calculating the characters of your written content.",
                para2: "It is built to deliver accurate results and tell how long or short your content is.",
                para3: "But this free text counter is more than just a tool for showing you the number of words and characters in your content. It’s a sophisticated textual content analyzer, as you’d find out in the “HOW TO COUNT MY WORDS BY SMALL SEO TOOLS IS DIFFERENT” section below",
                para4: "This means you can trust our tool to help you in your content related projects, whether you are a professional writer, an online entrepreneur, a student, a teacher, or just a social media explorer.",
            }
        },
        heading4: {
            text: "HOW IT WORKS",
            heading4Paras: {
                para1: "Our free Word Checker tool has a very simple and user-friendly interface. While it is sophisticated enough to deliver excellent results, it is EXTREMELY easy to use.",
                para2: "In fact, all you have to do just click on this link https://smallseotools.com/word-counter/ and paste your text in the text box provided and the tool will automatically run the scan and immediately show you the results.",
                para3: "You also have the option to upload content directly from your hard drive or from your mobile device, depending on what you’re accessing word finder with. Plus, there’s the option to upload content from Google Drive and Dropbox, too.",
            }
        },
    }
    return (
        <div className={`col-md-9 col-12 mt-2 p-4 m-2 bg-white ${styles.ToolInfo}`}>
            <h3>{ToolInfo.heading1.text}</h3>
            <p>{ToolInfo.heading1.heading1Paras.para1}</p>
            <p>{ToolInfo.heading1.heading1Paras.para2}</p>

            <ul>
                <li>{ToolInfo.heading1.List.li1}</li>
                <li>{ToolInfo.heading1.List.li2}</li>
                <li>{ToolInfo.heading1.List.li3}</li>
                <li>{ToolInfo.heading1.List.li4}</li>
            </ul>
            <p>{ToolInfo.heading1.heading1Paras.para3}</p>
            <p>{ToolInfo.heading1.heading1Paras.para4}</p>
            <p>{ToolInfo.heading1.heading1Paras.para5}</p>
            <p>{ToolInfo.heading1.heading1Paras.para6}</p>


            <h3>{ToolInfo.heading2.text}</h3>
            <p>{ToolInfo.heading2.heading2Paras.para1}</p>
            <p>{ToolInfo.heading2.heading2Paras.para2}</p>
            <p>{ToolInfo.heading2.heading2Paras.para3}</p>


            <h3>{ToolInfo.heading3.text}</h3>
            <p>{ToolInfo.heading3.heading3Paras.para1}</p>
            <p>{ToolInfo.heading3.heading3Paras.para2}</p>
            <p>{ToolInfo.heading3.heading3Paras.para3}</p>
            <p>{ToolInfo.heading3.heading3Paras.para4}</p>


            <h3>{ToolInfo.heading4.text}</h3>
            <p>{ToolInfo.heading4.heading4Paras.para1}</p>
            <p>{ToolInfo.heading4.heading4Paras.para2}</p>
            <p>{ToolInfo.heading4.heading4Paras.para3}</p>

            <h3>HOW WORD COUNT CHECKER BY SMALL SEO TOOLS IS DIFFERENT</h3>
            <p>Of course there are numerous text checkers out there but our tool is extremely unique and better.</p>

            <p>Apart from its user-friendly interface and convenience of usage, Text Checker by Small SEO Tools is loaded with features you hardly get from other competing text counter online.</p>

            <p>It doesn’t just tell the number of words, it also does the following:</p>

            <ul>
                <li>It shows you “Basic Count Letter Statistics” including total words, total characters with space, and total characters without space.</li>
                <li>It shows you “Top Word Density” for 1, 2 and 3 words.</li>
                <li>It shows you “Extra Count Letter Statistics” including the number of unique words, number of sentences, average word length, average sentence length, total number of paragraphs, etc.</li>
                <li>It shows you “Length Statistics” including number of short and long words, longest sentences, etc.</li>
                <li>With all these features, this tool is more than just your average word counter; it’s an all-inclusive, sophisticated textual content metrics analyzer.</li>
                <li>Oh, and you get all of those for completely FREE.</li>
            </ul>

            <h3>WE RESPECT OUR USERS’ PRIVACY</h3>
            <p>It’s common for other online Letter Counter Tools to keep a record of your content in their servers when you use them, but we are different.</p>
            <p>We do NOT keep or view your content when you use our tool, or any of our other SEO and content tools for that matter.</p>

            <p>We ensure that your content is 100% safe and only accessible by you. You can also enjoy using our other Free Tools like Reverse Image Search and Keyword Position Checker.</p>

            <p>Other languages: English, русский, 日本語, italiano, français, Português, Español, Deutsche, 中文</p>
        </div>
    )
}
