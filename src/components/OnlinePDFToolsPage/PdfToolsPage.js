import React from 'react'
import { Link, BrowserRouter as Router } from 'react-router-dom'
import styles from './PdfToolsPage.module.css'

export const PdfToolsPage = () => {

    let ToolsPageObject = {
        mainHeading: "Online PDF Tools",
        HeadingPara: "All the tools you need to work with PDF files, at your fingertips. Merge, rotate, unlock, lock, watermark and convert PDFs with just a few clicks.",
    }

    let AllTools = {
        MergePDF: {
            name: "Merge PDF",
            img: "https://smallseotools.com/webimages/merge_pdf.svg",
            componentName: "MergePDF",
        },
        RotatePDF: {
            name: "Rotate PDF",
            img: "https://smallseotools.com/webimages/rotate_pdf.svg",
            componentName: "RotatePDF",
        },
        UnlockPDF: {
            name: "Unlock PDF",
            img: "https://smallseotools.com/webimages/unlock_pdf.svg",
            componentName: "UnlockPDF",
        },
        LockPDF: {
            name: "Lock PDF",
            img: "https://smallseotools.com/webimages/lock_pdf.svg",
            componentName: "LockPDF",
        },
        Watermark: {
            name: "Watermark",
            img: "https://smallseotools.com/webimages/watermark.svg",
            componentName: "Watermark",
        },
        PdfToWord: {
            name: "PDF To Word",
            img: "https://smallseotools.com/webimages/pdf_word.svg",
            componentName: "PdfToWord",
        },
        WordToPdf: {
            name: "Word to PDF",
            img: "https://smallseotools.com/webimages/word_pdf.svg",
            componentName: "WordToPdf",
        },
        PdfToJpg: {
            name: "PDF To JPG",
            img: "https://smallseotools.com/webimages/pdf_jpg.svg",
            componentName: "PdfToJpg",
        },
        JpgToPdf: {
            name: "JPG To PDF",
            img: "https://smallseotools.com/webimages/jpg_pdf.svg",
            componentName: "JpgToPdf",
        },
        PowerpointToPdf: {
            name: "PowerPoint To PDF",
            img: "https://smallseotools.com/webimages/powerpoint_pdf.svg",
            componentName: "PowerpointToPdf",
        },
        CompressPdf: {
            name: "Compress PDF",
            img: "https://smallseotools.com/webimages/compress_pdf.svg",
            componentName: "CompressPdf",
        },
        ExcelToPdf: {
            name: "Excel To PDF",
            img: "https://smallseotools.com/webimages/excel_pdf.svg",
            componentName: "ExcelToPdf",
        },
        SplitPdf: {
            name: "Split PDF",
            img: "https://smallseotools.com/webimages/split_pdf.svg",
            componentName: "SplitPdf",
        },
        CompressPdf100KB: {
            name: "Compress PDF to 100KB",
            img: "https://smallseotools.com/webimages/compress_pdf_to_100kb.svg",
            componentName: "CompressPdf100KB",
        },
        CompressPdf200KB: {
            name: "Compress PDF to 200KB",
            img: "https://smallseotools.com/webimages/compress_pdf_to_200kb.svg",
            componentName: "CompressPdf200KB",
        },
        CompressPdf300KB: {
            name: "Compress PDF to 300KB",
            img: "https://smallseotools.com/webimages/compress_pdf_to_300kb.svg",
            componentName: "CompressPdf300KB",
        },
        CompressPdf500KB: {
            name: "Compress PDF to 500KB",
            img: "https://smallseotools.com/webimages/compress_pdf_to_500kb.svg",
            componentName: "CompressPdf500KB",
        },
        PdfToZip: {
            name: "PDF To ZIp",
            img: "https://smallseotools.com/webimages/pdf_to_zip.svg",
            componentName: "PdfToZip",
        },
        DelPagesFromPdf: {
            name: "Delete Pages From PDF",
            img: "https://smallseotools.com/webimages/delete_pages_from_pdf.svg",
            componentName: "DelPagesFromPdf",
        },
        PdfToBmp: {
            name: "PDF To BMP",
            img: "https://smallseotools.com/webimages/pdf_to_bmp.svg",
            componentName: "PdfToBmp",
        },
        GifToPdf: {
            name: "GIF To PDF",
            img: "https://smallseotools.com/webimages/gif_to_pdf.svg",
            componentName: "GifToPdf",
        },
        PdfToTiff: {
            name: "PDF To TIFF",
            img: "https://smallseotools.com/webimages/pdf_to_tiff.svg",
            componentName: "PdfToTiff",
        },
        TiffToPdf: {
            name: "TIFF To PDF",
            img: "https://smallseotools.com/webimages/tiff_to_pdf.svg",
            componentName: "TiffToPdf",
        },
        PngToPdf: {
            name: "PNG To PDF",
            img: "https://smallseotools.com/webimages/png_to_pdf.svg",
            componentName: "PngToPdf",
        },
    }

    return (
        <>
            <div className={`col-md-9 col-12 m-2 ${styles.ToolsPageWrapper}`}>
                <h4 className='col-12 mb-3 text-center'>
                    {ToolsPageObject.mainHeading}
                </h4>
                <div>
                    <p className='text-center p-md-3 p-2 pt-0 pb-0 mb-0'>
                        {ToolsPageObject.HeadingPara}
                    </p>
                </div>

                <Router>

                    <div className={`row px-md-5 d-flex justify-content-md-start justify-content-center`}>
                        {
                            Object.values(AllTools).map((tool, index) => {
                                return <Link to={`/${tool.componentName}`} className={`col-xsm-12 col-sm-6 col-md-4 col-lg-3 mt-2 mt-md-4 text-center ${styles.Tool}`} key={index} >
                                    <div className={`${styles.toolimgBox}`}>
                                        <img src={tool.img} alt="plgiarism-Checker" className='img-fluid' />
                                    </div>
                                    <span className={`${styles.toolName}`}>{tool.name}</span>
                                </Link>
                            })
                        }
                    </div>
                </Router>
            </div>
        </>
    )
}

