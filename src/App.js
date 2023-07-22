
import './App.css';
// import { SplitPdf } from './components/31SplitPdf/SplitPdf';
// import { DelPagesFromPdf } from './components/37DelPagesFromPdf/DelPagesFromPdf';
// import { PdfToTiff } from './components/40PdfToTiff/PdfToTiff';
// import { PdfToBmp } from './components/38PdfToBmp/PdfToBmp';
// import { PngToPdf } from './components/42PngToPdf/PngToPdf';
// import { TiffToPdf } from './components/41TiffToPdf/TiffToPdf';
// import { GifToPdf } from './components/39GifToPdf/GifToPdf';
// import { PdfToZip } from './components/36PdfToZip/PdfToZip';
// import { CompressPdf500KB } from './components/35CompressPdf500KB/CompressPdf500KB';
// import { CompressPdf300KB } from './components/34CompressPdf300KB/CompressPdf300KB';
// import { CompressPdf200KB } from './components/33CompressPdf200KB/CompressPdf200KB';
// import { CompressPdf100KB } from './components/32CompressPdf100KB/CompressPdf100KB';
// import { ExcelToPdf } from './components/30ExcelToPdf/ExcelToPdf';
// import { CompressPdf } from './components/29CompressPdf/CompressPdf';
// import { PowerpointToPdf } from './components/28PowerpointToPdf/PowerpointToPdf';
// import { JpgToPdf } from './components/27JpgToPdf/JpgToPdf';
// import { PdfToJpg } from './components/26PdfToJpg/PdfToJpg';
// import { WordToPdf } from './components/25WordToPdf/WordToPdf';
// import { PdfToWord } from './components/24PdfToWord/PdfToWord';
// import { Watermark } from './components/23Watermark/Watermark';
// import { LockPDF } from './components/22LockPDF/LockPDF';
// import { UnlockPDF } from './components/21UnlockPDF/UnlockPDF';
// import { RotatePDF } from './components/20RotatePDF/RotatePDF';
// import { MergePDF } from './components/19MergePDF/MergePDF';
// import { PdfToolsPage } from './components/OnlinePDFToolsPage/PdfToolsPage'



import { PlagiarismChecker } from './components/1PlagiarismChecker/PlagiarismChecker';
import { ArticleRewritter } from './components/2ArticleRewritter/ArticleRewritter';
import { GrammarCheck } from './components/3GrammarCheck/GrammarCheck';
import { WordCounter } from './components/4WordCounter/WordCounter';
import { SpellChecker } from './components/5SpellChecker/SpellChecker';
import { ParaphrasingTool } from './components/6ParaphrasingTool/Paraphrasing';
import { MD5Generator } from './components/7MD5Generator/MD5Generator';
import { UpperLower } from './components/8UppertoLower/UpperLower';
import { WordCombiner } from './components/9WordCombiner/WordCombiner';
import { ImgtoText } from './components/10ImgtoText/ImgtoText';
import { EngtoEng } from './components/11EnglishtoEnglish/EngtoEng';
import { TxttoImage } from './components/12TxttoImage/TxttoImage';
import { TexttoSpeech } from './components/13TexttoSpeech/TexttoSpeech';
import { JpgToWord } from './components/14JpgToWord/jpg-word';
import { SmallTextGen } from './components/15SmallTextGen/SmallTextGen';
import { TextEditor } from './components/16TextEditor/TextEditor';
import { ReverseTextGen } from './components/17ReverseTextGen/ReverseTextGen'
import { SpeechtoText } from './components/18SpeechtoText/SpeechtoText';
import { ToolsPage } from './components/TextAnalysisTools/ToolsPage';

import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

function App() {
  return (
    <>
      <Router>
        <div className="App">

          <Routes>

            {/* ----------------------Text Analysis ------------------------- */}
            <Route path='/' element={<ToolsPage />} />
            <Route path='/PlagiarismChecker' element={<PlagiarismChecker />} />
            <Route path='/ArticleRewritter' element={<ArticleRewritter />} />
            <Route path='/GrammarCheck' element={<GrammarCheck />} />
            <Route path='/WordCounter' element={<WordCounter />} />
            <Route path='/SpellChecker' element={<SpellChecker />} />
            <Route path='/ParaphrasingTool' element={<ParaphrasingTool />} />
            <Route path='/md5' element={<MD5Generator />} />
            <Route path='/UpperLower' element={<UpperLower />} />
            <Route path='/WordCombiner' element={<WordCombiner />} />
            <Route path='/ImgtoText' element={<ImgtoText />} />
            <Route path='/EngtoEng' element={<EngtoEng />} />
            <Route path='/TxttoImage' element={<TxttoImage />} />
            <Route path='/TexttoSpeech' element={<TexttoSpeech />} />
            <Route path='/JpgToWord' element={<JpgToWord />} />
            <Route path='/SmallTextGen' element={<SmallTextGen />} />
            <Route path='/TextEditor' element={<TextEditor />} />
            <Route path='/ReverseTextGen' element={<ReverseTextGen />} />
            <Route path='/SpeechtoText' element={<SpeechtoText />} />

          </Routes>

          {/* --------------------------------------- PDF TOOLS -------------------------------------------------- */}

          {/* <PdfToolsPage /> */}
          {/* <MergePDF /> */}
          {/* <RotatePDF /> */}
          {/* <UnlockPDF /> */}
          {/* <LockPDF /> */}
          {/* <Watermark /> */}
          {/* <PdfToWord /> */}
          {/* <WordToPdf /> */}
          {/* <PdfToJpg /> */}
          {/* <JpgToPdf /> */}
          {/* <PowerpointToPdf /> */}
          {/* <CompressPdf /> */}
          {/* <ExcelToPdf /> */}
          {/* <SplitPdf /> */}
          {/* <CompressPdf100KB /> */}
          {/* <CompressPdf200KB /> */}
          {/* <CompressPdf300KB /> */}
          {/* <CompressPdf500KB /> */}
          {/* <PdfToZip /> */}
          {/* <DelPagesFromPdf /> */}
          {/* <PdfToBmp /> */}
          {/* <GifToPdf /> */}
          {/* <PdfToTiff /> */}
          {/* <TiffToPdf /> */}
          {/* <PngToPdf /> */}

        </div>
      </Router>
    </>
  );
}

export default App;