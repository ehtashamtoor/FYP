import React from 'react'
import styles from './TextEditor.module.css'
import { ToolDesc } from './ToolDesc'

export const TextEditor = () => {
    return (
        <>
            <div className={`col-md-9 col-12 mt-2 m-2 mb-0 ${styles.toolWrapper}`}>
                <div className={`col-12 p-2 ${styles.Heading} text-center`}>
                    <h4>
                        Online Text Editor
                    </h4>
                </div>

                <div className={`col-12 p-4 ${styles.ToolMain}`}>
                    <p className='text-center'>
                        To edit text online use our online text editor to edit plain text.
                    </p>

                    <div className="input_sections mt-2">
                        <div role="application" className={`${styles.editorWrapper}`} aria-disabled="false" style={{ visibility: "hidden", height: 430 }}>
                            <div className={`${styles.editorContainer}`}>
                                <div data-alloy-vertical-dir="toptobottom" className={`${styles.menusWrapper} tinymecdark_bg_n`}>
                                    <div role="menubar" data-alloy-tabstop="true" className={`${styles.menuBar} tinymecdark_menubar_bg`} >
                                        <button
                                            aria-haspopup="true"
                                            role="menuitem"
                                            type="button"
                                            tabIndex={-1}
                                            data-alloy-tabstop="true"
                                            unselectable="on"
                                            className={`${styles.menuBarBtns} position-relative`}
                                            aria-expanded="false"
                                        >
                                            <span className={`${styles.fileLabel}`}>File</span>
                                        </button>

                                        <button
                                            aria-haspopup="true"
                                            role="menuitem"
                                            type="button"
                                            tabIndex={-1}
                                            data-alloy-tabstop="true"
                                            unselectable="on"
                                            className={`${styles.menuBarBtns} tox-mbtn--select tinymecdark_color`}
                                            aria-expanded="false"
                                            style={{ userSelect: "none" }}
                                        >
                                            <span className="tox-mbtn__select-label">Edit</span>
                                            {/* <div className="tox-mbtn__select-chevron">
                                                <svg width={10} height={10} focusable="false">
                                                    <path
                                                        d="M8.7 2.2c.3-.3.8-.3 1 0 .4.4.4.9 0 1.2L5.7 7.8c-.3.3-.9.3-1.2 0L.2 3.4a.8.8 0 010-1.2c.3-.3.8-.3 1.1 0L5 6l3.7-3.8z"
                                                        fillRule="nonzero"
                                                    />
                                                </svg>
                                            </div> */}
                                        </button>
                                        <button
                                            aria-haspopup="true"
                                            role="menuitem"
                                            type="button"
                                            tabIndex={-1}
                                            data-alloy-tabstop="true"
                                            unselectable="on"
                                            className={`${styles.menuBarBtns} tox-mbtn--select tinymecdark_color`}
                                            aria-expanded="false"
                                            style={{ userSelect: "none" }}
                                        >
                                            <span className="tox-mbtn__select-label">View</span>
                                            {/* <div className="tox-mbtn__select-chevron">
                                                <svg width={10} height={10} focusable="false">
                                                    <path
                                                        d="M8.7 2.2c.3-.3.8-.3 1 0 .4.4.4.9 0 1.2L5.7 7.8c-.3.3-.9.3-1.2 0L.2 3.4a.8.8 0 010-1.2c.3-.3.8-.3 1.1 0L5 6l3.7-3.8z"
                                                        fillRule="nonzero"
                                                    />
                                                </svg>
                                            </div> */}
                                        </button>
                                        <button
                                            aria-haspopup="true"
                                            role="menuitem"
                                            type="button"
                                            tabIndex={-1}
                                            data-alloy-tabstop="true"
                                            unselectable="on"
                                            className={`${styles.menuBarBtns} tox-mbtn--select tinymecdark_color`}
                                            aria-expanded="false"
                                            style={{ userSelect: "none" }}
                                        >
                                            <span className="tox-mbtn__select-label">Insert</span>
                                            {/* <div className="tox-mbtn__select-chevron">
                                                <svg width={10} height={10} focusable="false">
                                                    <path
                                                        d="M8.7 2.2c.3-.3.8-.3 1 0 .4.4.4.9 0 1.2L5.7 7.8c-.3.3-.9.3-1.2 0L.2 3.4a.8.8 0 010-1.2c.3-.3.8-.3 1.1 0L5 6l3.7-3.8z"
                                                        fillRule="nonzero"
                                                    />
                                                </svg>
                                            </div> */}
                                        </button>
                                        <button
                                            aria-haspopup="true"
                                            role="menuitem"
                                            type="button"
                                            tabIndex={-1}
                                            data-alloy-tabstop="true"
                                            unselectable="on"
                                            className={`${styles.menuBarBtns} tox-mbtn--select tinymecdark_color`}
                                            aria-expanded="false"
                                            style={{ userSelect: "none" }}
                                        >
                                            <span className="tox-mbtn__select-label">Format</span>
                                            {/* <div className="tox-mbtn__select-chevron">
                                                <svg width={10} height={10} focusable="false">
                                                    <path
                                                        d="M8.7 2.2c.3-.3.8-.3 1 0 .4.4.4.9 0 1.2L5.7 7.8c-.3.3-.9.3-1.2 0L.2 3.4a.8.8 0 010-1.2c.3-.3.8-.3 1.1 0L5 6l3.7-3.8z"
                                                        fillRule="nonzero"
                                                    />
                                                </svg>
                                            </div> */}
                                        </button>
                                        <button
                                            aria-haspopup="true"
                                            role="menuitem"
                                            type="button"
                                            tabIndex={-1}
                                            data-alloy-tabstop="true"
                                            unselectable="on"
                                            className={`${styles.menuBarBtns} tox-mbtn--select tinymecdark_color`}
                                            aria-expanded="false"
                                            style={{ userSelect: "none" }}
                                        >
                                            <span className="tox-mbtn__select-label">Tools</span>
                                            {/* <div className="tox-mbtn__select-chevron">
                                                <svg width={10} height={10} focusable="false">
                                                    <path
                                                        d="M8.7 2.2c.3-.3.8-.3 1 0 .4.4.4.9 0 1.2L5.7 7.8c-.3.3-.9.3-1.2 0L.2 3.4a.8.8 0 010-1.2c.3-.3.8-.3 1.1 0L5 6l3.7-3.8z"
                                                        fillRule="nonzero"
                                                    />
                                                </svg>
                                            </div> */}
                                        </button>
                                        <button
                                            aria-haspopup="true"
                                            role="menuitem"
                                            type="button"
                                            tabIndex={-1}
                                            data-alloy-tabstop="true"
                                            unselectable="on"
                                            className={`${styles.menuBarBtns} tox-mbtn--select tinymecdark_color`}
                                            aria-expanded="false"
                                            style={{ userSelect: "none" }}
                                        >
                                            <span className="tox-mbtn__select-label">Table</span>
                                            {/* <div className="tox-mbtn__select-chevron">
                                                <svg width={10} height={10} focusable="false">
                                                    <path
                                                        d="M8.7 2.2c.3-.3.8-.3 1 0 .4.4.4.9 0 1.2L5.7 7.8c-.3.3-.9.3-1.2 0L.2 3.4a.8.8 0 010-1.2c.3-.3.8-.3 1.1 0L5 6l3.7-3.8z"
                                                        fillRule="nonzero"
                                                    />
                                                </svg>
                                            </div> */}
                                        </button>
                                    </div>
                                    <div role="group" className="tox-toolbar tinymecdark_bg_n" aria-disabled="false" >
                                        <div
                                            title=""
                                            role="toolbar"
                                            data-alloy-tabstop="true"
                                            tabIndex={-1}
                                            className={`${styles.toolbar}`}
                                        >
                                            <button
                                                aria-label="Undo"
                                                title="Undo"
                                                type="button"
                                                tabIndex={-1}
                                                className={`${styles.btnDisabled} ${styles.menuBarBtns} tinymec_buttons_bg tinymecdark_color`}
                                                aria-disabled="true"
                                                style={{ background: "white", margin: "8px 9px" }}
                                            >
                                                <span className="tox-icon tox-tbtn__icon-wrap">
                                                    <svg width={24} height={24} focusable="false">
                                                        <path
                                                            d="M6.4 8H12c3.7 0 6.2 2 6.8 5.1.6 2.7-.4 5.6-2.3 6.8a1 1 0 01-1-1.8c1.1-.6 1.8-2.7 1.4-4.6-.5-2.1-2.1-3.5-4.9-3.5H6.4l3.3 3.3a1 1 0 11-1.4 1.4l-5-5a1 1 0 010-1.4l5-5a1 1 0 011.4 1.4L6.4 8z"
                                                            fillRule="nonzero"
                                                        />
                                                    </svg>
                                                </span>
                                            </button>
                                            <button
                                                aria-label="Redo"
                                                title="Redo"
                                                type="button"
                                                tabIndex={-1}
                                                className={`${styles.btnDisabled} ${styles.menuBarBtns} tinymec_buttons_bg tinymecdark_color`}
                                                aria-disabled="true"
                                                style={{ background: "white", margin: "8px 9px" }}
                                            >
                                                <span className="tox-icon tox-tbtn__icon-wrap">
                                                    <svg width={24} height={24} focusable="false">
                                                        <path
                                                            d="M17.6 10H12c-2.8 0-4.4 1.4-4.9 3.5-.4 2 .3 4 1.4 4.6a1 1 0 11-1 1.8c-2-1.2-2.9-4.1-2.3-6.8.6-3 3-5.1 6.8-5.1h5.6l-3.3-3.3a1 1 0 111.4-1.4l5 5a1 1 0 010 1.4l-5 5a1 1 0 01-1.4-1.4l3.3-3.3z"
                                                            fillRule="nonzero"
                                                        />
                                                    </svg>
                                                </span>
                                            </button>
                                            <button
                                                aria-label="Source code"
                                                title="Source code"
                                                type="button"
                                                tabIndex={-1}
                                                className={`${styles.menuBarBtns} tinymec_buttons_bg tinymecdark_color`}
                                                aria-disabled="false"
                                                style={{ background: "white", margin: "8px 9px" }}
                                            >
                                                <span className="tox-icon tox-tbtn__icon-wrap">
                                                    <svg width={24} height={24} focusable="false">
                                                        <g fillRule="nonzero">
                                                            <path d="M9.8 15.7c.3.3.3.8 0 1-.3.4-.9.4-1.2 0l-4.4-4.1a.8.8 0 010-1.2l4.4-4.2c.3-.3.9-.3 1.2 0 .3.3.3.8 0 1.1L6 12l3.8 3.7zM14.2 15.7c-.3.3-.3.8 0 1 .4.4.9.4 1.2 0l4.4-4.1c.3-.3.3-.9 0-1.2l-4.4-4.2a.8.8 0 00-1.2 0c-.3.3-.3.8 0 1.1L18 12l-3.8 3.7z" />
                                                        </g>
                                                    </svg>
                                                </span>
                                            </button>
                                            <button
                                                title="Fonts"
                                                aria-label="Fonts"
                                                aria-haspopup="true"
                                                type="button"
                                                tabIndex={-1}
                                                unselectable="on"
                                                className={`${styles.menuBarBtns} d-flex justify-content-between tinymec_buttons_bg tinymecdark_color`} aria-expanded="false"
                                                style={{
                                                    userSelect: "none",
                                                    background: "white",
                                                    margin: "8px 10px",
                                                    fontSize: "14px",
                                                    width: "9em",
                                                }}
                                            >
                                                <span className="tox-tbtn__select-label">System Font</span>
                                                <div className="tox-tbtn__select-chevron">
                                                    <svg width={10} height={10} focusable="false">
                                                        <path
                                                            d="M8.7 2.2c.3-.3.8-.3 1 0 .4.4.4.9 0 1.2L5.7 7.8c-.3.3-.9.3-1.2 0L.2 3.4a.8.8 0 010-1.2c.3-.3.8-.3 1.1 0L5 6l3.7-3.8z"
                                                            fillRule="nonzero"
                                                        />
                                                    </svg>
                                                </div>
                                            </button>
                                            <button
                                                title="Font sizes"
                                                aria-label="Font sizes"
                                                aria-haspopup="true"
                                                type="button"
                                                tabIndex={-1}
                                                unselectable="on"
                                                className={`${styles.menuBarBtns} d-flex justify-content-between tinymec_buttons_bg tinymecdark_color`}
                                                aria-expanded="false"
                                                style={{
                                                    userSelect: "none",
                                                    background: "white",
                                                    margin: "8px 9px",
                                                    fontSize: "14px",
                                                    width: "9em",
                                                }}
                                            >
                                                <span className="tox-tbtn__select-label">12pt</span>
                                                <div className="tox-tbtn__select-chevron">
                                                    <svg width={10} height={10} focusable="false">
                                                        <path
                                                            d="M8.7 2.2c.3-.3.8-.3 1 0 .4.4.4.9 0 1.2L5.7 7.8c-.3.3-.9.3-1.2 0L.2 3.4a.8.8 0 010-1.2c.3-.3.8-.3 1.1 0L5 6l3.7-3.8z"
                                                            fillRule="nonzero"
                                                        />
                                                    </svg>
                                                </div>
                                            </button>
                                            <button
                                                aria-label="Bold"
                                                title="Bold"
                                                type="button"
                                                tabIndex={-1}
                                                className={`${styles.menuBarBtns} tinymec_buttons_bg tinymecdark_color`}
                                                aria-disabled="false"
                                                aria-pressed="false"
                                                style={{ background: "white", margin: "8px 9px" }}
                                            >
                                                <span className="tox-icon tox-tbtn__icon-wrap">
                                                    <svg width={24} height={24} focusable="false">
                                                        <path
                                                            d="M7.8 19c-.3 0-.5 0-.6-.2l-.2-.5V5.7c0-.2 0-.4.2-.5l.6-.2h5c1.5 0 2.7.3 3.5 1 .7.6 1.1 1.4 1.1 2.5a3 3 0 01-.6 1.9c-.4.6-1 1-1.6 1.2.4.1.9.3 1.3.6s.8.7 1 1.2c.4.4.5 1 .5 1.6 0 1.3-.4 2.3-1.3 3-.8.7-2.1 1-3.8 1H7.8zm5-8.3c.6 0 1.2-.1 1.6-.5.4-.3.6-.7.6-1.3 0-1.1-.8-1.7-2.3-1.7H9.3v3.5h3.4zm.5 6c.7 0 1.3-.1 1.7-.4.4-.4.6-.9.6-1.5s-.2-1-.7-1.4c-.4-.3-1-.4-2-.4H9.4v3.8h4z"
                                                            fillRule="evenodd"
                                                        />
                                                    </svg>
                                                </span>
                                            </button>
                                            <button
                                                aria-label="Italic"
                                                title="Italic"
                                                type="button"
                                                tabIndex={-1}
                                                className={`${styles.menuBarBtns} tinymec_buttons_bg tinymecdark_color`}
                                                aria-disabled="false"
                                                aria-pressed="false"
                                                style={{ background: "white", margin: "8px 9px" }}
                                            >
                                                <span className="tox-icon tox-tbtn__icon-wrap">
                                                    <svg width={24} height={24} focusable="false">
                                                        <path
                                                            d="M16.7 4.7l-.1.9h-.3c-.6 0-1 0-1.4.3-.3.3-.4.6-.5 1.1l-2.1 9.8v.6c0 .5.4.8 1.4.8h.2l-.2.8H8l.2-.8h.2c1.1 0 1.8-.5 2-1.5l2-9.8.1-.5c0-.6-.4-.8-1.4-.8h-.3l.2-.9h5.8z"
                                                            fillRule="evenodd"
                                                        />
                                                    </svg>
                                                </span>
                                            </button>
                                            <button
                                                aria-label="Underline"
                                                title="Underline"
                                                type="button"
                                                tabIndex={-1}
                                                className={`${styles.menuBarBtns} tinymec_buttons_bg tinymecdark_color`}
                                                aria-disabled="false"
                                                aria-pressed="false"
                                                style={{ background: "white", margin: "8px 9px" }}
                                            >
                                                <span className="tox-icon tox-tbtn__icon-wrap">
                                                    <svg width={24} height={24} focusable="false">
                                                        <path
                                                            d="M16 5c.6 0 1 .4 1 1v5.5a4 4 0 01-.4 1.8l-1 1.4a5.3 5.3 0 01-5.5 1 5 5 0 01-1.6-1c-.5-.4-.8-.9-1.1-1.4a4 4 0 01-.4-1.8V6c0-.6.4-1 1-1s1 .4 1 1v5.5c0 .3 0 .6.2 1l.6.7a3.3 3.3 0 002.2.8 3.4 3.4 0 002.2-.8c.3-.2.4-.5.6-.8l.2-.9V6c0-.6.4-1 1-1zM8 17h8c.6 0 1 .4 1 1s-.4 1-1 1H8a1 1 0 010-2z"
                                                            fillRule="evenodd"
                                                        />
                                                    </svg>
                                                </span>
                                            </button>
                                            <button
                                                aria-label="Strikethrough"
                                                title="Strikethrough"
                                                type="button"
                                                tabIndex={-1}
                                                className={`${styles.menuBarBtns} tinymec_buttons_bg tinymecdark_color`}
                                                aria-disabled="false"
                                                aria-pressed="false"
                                                style={{ background: "white", margin: "8px 9px" }}
                                            >
                                                <span className="tox-icon tox-tbtn__icon-wrap">
                                                    <svg width={24} height={24} focusable="false">
                                                        <g fillRule="evenodd">
                                                            <path d="M15.6 8.5c-.5-.7-1-1.1-1.3-1.3-.6-.4-1.3-.6-2-.6-2.7 0-2.8 1.7-2.8 2.1 0 1.6 1.8 2 3.2 2.3 4.4.9 4.6 2.8 4.6 3.9 0 1.4-.7 4.1-5 4.1A6.2 6.2 0 017 16.4l1.5-1.1c.4.6 1.6 2 3.7 2 1.6 0 2.5-.4 3-1.2.4-.8.3-2-.8-2.6-.7-.4-1.6-.7-2.9-1-1-.2-3.9-.8-3.9-3.6C7.6 6 10.3 5 12.4 5c2.9 0 4.2 1.6 4.7 2.4l-1.5 1.1z" />
                                                            <path
                                                                d="M5 11h14a1 1 0 010 2H5a1 1 0 010-2z"
                                                                fillRule="nonzero"
                                                            />
                                                        </g>
                                                    </svg>
                                                </span>
                                            </button>
                                            <button
                                                aria-label="Superscript"
                                                title="Superscript"
                                                type="button"
                                                tabIndex={-1}
                                                className={`${styles.menuBarBtns} tinymec_buttons_bg tinymecdark_color`}
                                                aria-disabled="false"
                                                aria-pressed="false"
                                                style={{ background: "white", margin: "8px 9px" }}
                                            >
                                                <span className="tox-icon tox-tbtn__icon-wrap">
                                                    <svg width={24} height={24} focusable="false">
                                                        <path
                                                            d="M15 9.4L10.4 14l4.6 4.6-1.4 1.4L9 15.4 4.4 20 3 18.6 7.6 14 3 9.4 4.4 8 9 12.6 13.6 8 15 9.4zm5.9 1.6h-5v-1l1-.8 1.7-1.6c.3-.5.5-.9.5-1.3 0-.3 0-.5-.2-.7-.2-.2-.5-.3-.9-.3l-.8.2-.7.4-.4-1.2c.2-.2.5-.4 1-.5.3-.2.8-.2 1.2-.2.8 0 1.4.2 1.8.6.4.4.6 1 .6 1.6 0 .5-.2 1-.5 1.5l-1.3 1.4-.6.5h2.6V11z"
                                                            fillRule="nonzero"
                                                        />
                                                    </svg>
                                                </span>
                                            </button>
                                            <button
                                                aria-label="Subscript"
                                                title="Subscript"
                                                type="button"
                                                tabIndex={-1}
                                                className={`${styles.menuBarBtns} tinymec_buttons_bg tinymecdark_color`}
                                                aria-disabled="false"
                                                aria-pressed="false"
                                                style={{ background: "white", margin: "8px 9px" }}
                                            >
                                                <span className="tox-icon tox-tbtn__icon-wrap">
                                                    <svg width={24} height={24} focusable="false">
                                                        <path
                                                            d="M10.4 10l4.6 4.6-1.4 1.4L9 11.4 4.4 16 3 14.6 7.6 10 3 5.4 4.4 4 9 8.6 13.6 4 15 5.4 10.4 10zM21 19h-5v-1l1-.8 1.7-1.6c.3-.4.5-.8.5-1.2 0-.3 0-.6-.2-.7-.2-.2-.5-.3-.9-.3a2 2 0 00-.8.2l-.7.3-.4-1.1 1-.6 1.2-.2c.8 0 1.4.3 1.8.7.4.4.6.9.6 1.5s-.2 1.1-.5 1.6a8 8 0 01-1.3 1.3l-.6.6h2.6V19z"
                                                            fillRule="nonzero"
                                                        />
                                                    </svg>
                                                </span>
                                            </button>
                                            <button
                                                aria-label="Align left"
                                                title="Align left"
                                                type="button"
                                                tabIndex={-1}
                                                className={`${styles.menuBarBtns} tinymec_buttons_bg tinymecdark_color`}
                                                aria-disabled="false"
                                                aria-pressed="false"
                                                style={{ background: "white", margin: "8px 9px" }}
                                            >
                                                <span className="tox-icon tox-tbtn__icon-wrap">
                                                    <svg width={24} height={24} focusable="false">
                                                        <path
                                                            d="M5 5h14c.6 0 1 .4 1 1s-.4 1-1 1H5a1 1 0 110-2zm0 4h8c.6 0 1 .4 1 1s-.4 1-1 1H5a1 1 0 110-2zm0 8h8c.6 0 1 .4 1 1s-.4 1-1 1H5a1 1 0 010-2zm0-4h14c.6 0 1 .4 1 1s-.4 1-1 1H5a1 1 0 010-2z"
                                                            fillRule="evenodd"
                                                        />
                                                    </svg>
                                                </span>
                                            </button>
                                            <button
                                                aria-label="Align center"
                                                title="Align center"
                                                type="button"
                                                tabIndex={-1}
                                                className={`${styles.menuBarBtns} tinymec_buttons_bg tinymecdark_color`}
                                                aria-disabled="false"
                                                aria-pressed="false"
                                                style={{ background: "white", margin: "8px 9px" }}
                                            >
                                                <span className="tox-icon tox-tbtn__icon-wrap">
                                                    <svg width={24} height={24} focusable="false">
                                                        <path
                                                            d="M5 5h14c.6 0 1 .4 1 1s-.4 1-1 1H5a1 1 0 110-2zm3 4h8c.6 0 1 .4 1 1s-.4 1-1 1H8a1 1 0 110-2zm0 8h8c.6 0 1 .4 1 1s-.4 1-1 1H8a1 1 0 010-2zm-3-4h14c.6 0 1 .4 1 1s-.4 1-1 1H5a1 1 0 010-2z"
                                                            fillRule="evenodd"
                                                        />
                                                    </svg>
                                                </span>
                                            </button>
                                            <button
                                                aria-label="Align right"
                                                title="Align right"
                                                type="button"
                                                tabIndex={-1}
                                                className={`${styles.menuBarBtns} tinymec_buttons_bg tinymecdark_color`}
                                                aria-disabled="false"
                                                aria-pressed="false"
                                                style={{ background: "white", margin: "8px 9px" }}
                                            >
                                                <span className="tox-icon tox-tbtn__icon-wrap">
                                                    <svg width={24} height={24} focusable="false">
                                                        <path
                                                            d="M5 5h14c.6 0 1 .4 1 1s-.4 1-1 1H5a1 1 0 110-2zm6 4h8c.6 0 1 .4 1 1s-.4 1-1 1h-8a1 1 0 010-2zm0 8h8c.6 0 1 .4 1 1s-.4 1-1 1h-8a1 1 0 010-2zm-6-4h14c.6 0 1 .4 1 1s-.4 1-1 1H5a1 1 0 010-2z"
                                                            fillRule="evenodd"
                                                        />
                                                    </svg>
                                                </span>
                                            </button>
                                            <button
                                                aria-label="Justify"
                                                title="Justify"
                                                type="button"
                                                tabIndex={-1}
                                                className={`${styles.menuBarBtns} tinymec_buttons_bg tinymecdark_color`}
                                                aria-disabled="false"
                                                aria-pressed="false"
                                                style={{ background: "white", margin: "8px 9px" }}
                                            >
                                                <span className="tox-icon tox-tbtn__icon-wrap">
                                                    <svg width={24} height={24} focusable="false">
                                                        <path
                                                            d="M5 5h14c.6 0 1 .4 1 1s-.4 1-1 1H5a1 1 0 110-2zm0 4h14c.6 0 1 .4 1 1s-.4 1-1 1H5a1 1 0 110-2zm0 4h14c.6 0 1 .4 1 1s-.4 1-1 1H5a1 1 0 010-2zm0 4h14c.6 0 1 .4 1 1s-.4 1-1 1H5a1 1 0 010-2z"
                                                            fillRule="evenodd"
                                                        />
                                                    </svg>
                                                </span>
                                            </button>
                                            <button
                                                aria-label="No alignment"
                                                title="No alignment"
                                                type="button"
                                                tabIndex={-1}
                                                className={`${styles.menuBarBtns} tinymec_buttons_bg tinymecdark_color`}
                                                aria-disabled="false"
                                                style={{ background: "white", margin: "8px 9px" }}
                                            >
                                                <span className="tox-icon tox-tbtn__icon-wrap">
                                                    <svg width={24} height={24} focusable="false">
                                                        <path
                                                            d="M14.2 5L13 7H5a1 1 0 110-2h9.2zm4 0h.8a1 1 0 010 2h-2l1.2-2zm-6.4 4l-1.2 2H5a1 1 0 010-2h6.8zm4 0H19a1 1 0 010 2h-4.4l1.2-2zm-6.4 4l-1.2 2H5a1 1 0 010-2h4.4zm4 0H19a1 1 0 010 2h-6.8l1.2-2zM7 17l-1.2 2H5a1 1 0 010-2h2zm4 0h8a1 1 0 010 2H9.8l1.2-2zm5.2-13.5l1.3.7-9.7 16.3-1.3-.7 9.7-16.3z"
                                                            fillRule="evenodd"
                                                        />
                                                    </svg>
                                                </span>
                                            </button>
                                            <button
                                                aria-label="Increase indent"
                                                title="Increase indent"
                                                type="button"
                                                tabIndex={-1}
                                                className={`${styles.menuBarBtns} tinymec_buttons_bg tinymecdark_color`}
                                                aria-disabled="false"
                                                style={{ background: "white", margin: "8px 9px" }}
                                            >
                                                <span className="tox-icon tox-tbtn__icon-wrap">
                                                    <svg width={24} height={24} focusable="false">
                                                        <path
                                                            d="M7 5h12c.6 0 1 .4 1 1s-.4 1-1 1H7a1 1 0 110-2zm5 4h7c.6 0 1 .4 1 1s-.4 1-1 1h-7a1 1 0 010-2zm0 4h7c.6 0 1 .4 1 1s-.4 1-1 1h-7a1 1 0 010-2zm-5 4h12a1 1 0 010 2H7a1 1 0 010-2zm-2.6-3.8L6.2 12l-1.8-1.2a1 1 0 011.2-1.6l3 2a1 1 0 010 1.6l-3 2a1 1 0 11-1.2-1.6z"
                                                            fillRule="evenodd"
                                                        />
                                                    </svg>
                                                </span>
                                            </button>
                                            <button
                                                aria-label="Decrease indent"
                                                title="Decrease indent"
                                                type="button"
                                                tabIndex={-1}
                                                className={`${styles.menuBarBtns} ${styles.btnDisabled} tinymec_buttons_bg tinymecdark_color`}
                                                aria-disabled="true"
                                                style={{ background: "white", margin: "8px 9px" }}
                                            >
                                                <span className="tox-icon tox-tbtn__icon-wrap">
                                                    <svg width={24} height={24} focusable="false">
                                                        <path
                                                            d="M7 5h12c.6 0 1 .4 1 1s-.4 1-1 1H7a1 1 0 110-2zm5 4h7c.6 0 1 .4 1 1s-.4 1-1 1h-7a1 1 0 010-2zm0 4h7c.6 0 1 .4 1 1s-.4 1-1 1h-7a1 1 0 010-2zm-5 4h12a1 1 0 010 2H7a1 1 0 010-2zm1.6-3.8a1 1 0 01-1.2 1.6l-3-2a1 1 0 010-1.6l3-2a1 1 0 011.2 1.6L6.8 12l1.8 1.2z"
                                                            fillRule="evenodd"
                                                        />
                                                    </svg>
                                                </span>
                                            </button>
                                            <div
                                                aria-pressed="false"
                                                aria-label="Bullet list"
                                                title="Bullet list"
                                                role="button"
                                                aria-haspopup="true"
                                                tabIndex={-1}
                                                unselectable="on"
                                                className="d-flex justify-content-between tox-split-button tinymec_buttons_bg"
                                                aria-disabled="false"
                                                aria-expanded="false"
                                                aria-describedby="aria_5987839811691671981518564"
                                                style={{
                                                    userSelect: "none",
                                                    background: "white",
                                                    margin: "8px 9px",
                                                    padding: "0 3px",
                                                    width: "3em",
                                                }}
                                            >
                                                <span
                                                    role="presentation"
                                                    className="tox-tbtn"
                                                >
                                                    <span className="tox-icon tox-tbtn__icon-wrap">
                                                        <svg width={24} height={24} focusable="false">
                                                            <path
                                                                d="M11 5h8c.6 0 1 .4 1 1s-.4 1-1 1h-8a1 1 0 010-2zm0 6h8c.6 0 1 .4 1 1s-.4 1-1 1h-8a1 1 0 010-2zm0 6h8c.6 0 1 .4 1 1s-.4 1-1 1h-8a1 1 0 010-2zM4.5 6c0-.4.1-.8.4-1 .3-.4.7-.5 1.1-.5.4 0 .8.1 1 .4.4.3.5.7.5 1.1 0 .4-.1.8-.4 1-.3.4-.7.5-1.1.5-.4 0-.8-.1-1-.4-.4-.3-.5-.7-.5-1.1zm0 6c0-.4.1-.8.4-1 .3-.4.7-.5 1.1-.5.4 0 .8.1 1 .4.4.3.5.7.5 1.1 0 .4-.1.8-.4 1-.3.4-.7.5-1.1.5-.4 0-.8-.1-1-.4-.4-.3-.5-.7-.5-1.1zm0 6c0-.4.1-.8.4-1 .3-.4.7-.5 1.1-.5.4 0 .8.1 1 .4.4.3.5.7.5 1.1 0 .4-.1.8-.4 1-.3.4-.7.5-1.1.5-.4 0-.8-.1-1-.4-.4-.3-.5-.7-.5-1.1z"
                                                                fillRule="evenodd"
                                                            />
                                                        </svg>
                                                    </span>
                                                </span>
                                                <span
                                                    role="presentation"
                                                    className="tox-tbtn tox-split-button__chevron"
                                                >
                                                    <svg width={10} height={10} focusable="false">
                                                        <path
                                                            d="M8.7 2.2c.3-.3.8-.3 1 0 .4.4.4.9 0 1.2L5.7 7.8c-.3.3-.9.3-1.2 0L.2 3.4a.8.8 0 010-1.2c.3-.3.8-.3 1.1 0L5 6l3.7-3.8z"
                                                            fillRule="nonzero"
                                                        />
                                                    </svg>
                                                </span>
                                                <span
                                                    aria-hidden="true"
                                                    id="aria_5987839811691671981518564"
                                                    style={{ display: "none" }}
                                                >
                                                    To open the popup, press Shift+Enter
                                                </span>
                                            </div>
                                            <div
                                                aria-pressed="false"
                                                aria-label="Numbered list"
                                                title="Numbered list"
                                                role="button"
                                                aria-haspopup="true"
                                                tabIndex={-1}
                                                unselectable="on"
                                                className={`${styles.menuBarBtns} d-flex justify-content-between tinymec_buttons_bg tinymecdark_color`}
                                                aria-disabled="false"
                                                aria-expanded="false"
                                                aria-describedby="aria_2414341431711671981518575"
                                                style={{
                                                    userSelect: "none",
                                                    background: "white",
                                                    margin: "8px 9px",
                                                    padding: "0 3px",
                                                    width: "3em",
                                                }}
                                            >
                                                <span
                                                    role="presentation"
                                                    className="tox-tbtn"
                                                >
                                                    <span className="tox-icon tox-tbtn__icon-wrap">
                                                        <svg width={24} height={24} focusable="false">
                                                            <path
                                                                d="M10 17h8c.6 0 1 .4 1 1s-.4 1-1 1h-8a1 1 0 010-2zm0-6h8c.6 0 1 .4 1 1s-.4 1-1 1h-8a1 1 0 010-2zm0-6h8c.6 0 1 .4 1 1s-.4 1-1 1h-8a1 1 0 110-2zM6 4v3.5c0 .3-.2.5-.5.5a.5.5 0 01-.5-.5V5h-.5a.5.5 0 010-1H6zm-1 8.8l.2.2h1.3c.3 0 .5.2.5.5s-.2.5-.5.5H4.9a1 1 0 01-.9-1V13c0-.4.3-.8.6-1l1.2-.4.2-.3a.2.2 0 00-.2-.2H4.5a.5.5 0 01-.5-.5c0-.3.2-.5.5-.5h1.6c.5 0 .9.4.9 1v.1c0 .4-.3.8-.6 1l-1.2.4-.2.3zM7 17v2c0 .6-.4 1-1 1H4.5a.5.5 0 010-1h1.2c.2 0 .3-.1.3-.3 0-.2-.1-.3-.3-.3H4.4a.4.4 0 110-.8h1.3c.2 0 .3-.1.3-.3 0-.2-.1-.3-.3-.3H4.5a.5.5 0 110-1H6c.6 0 1 .4 1 1z"
                                                                fillRule="evenodd"
                                                            />
                                                        </svg>
                                                    </span>
                                                </span>
                                                <span
                                                    role="presentation"
                                                    className="tox-tbtn tox-split-button__chevron"
                                                >
                                                    <svg width={10} height={10} focusable="false">
                                                        <path
                                                            d="M8.7 2.2c.3-.3.8-.3 1 0 .4.4.4.9 0 1.2L5.7 7.8c-.3.3-.9.3-1.2 0L.2 3.4a.8.8 0 010-1.2c.3-.3.8-.3 1.1 0L5 6l3.7-3.8z"
                                                            fillRule="nonzero"
                                                        />
                                                    </svg>
                                                </span>
                                                <span
                                                    aria-hidden="true"
                                                    id="aria_2414341431711671981518575"
                                                    style={{ display: "none" }}
                                                >
                                                    To open the popup, press Shift+Enter
                                                </span>
                                            </div>
                                            <button
                                                aria-label="Special character"
                                                title="Special character"
                                                type="button"
                                                tabIndex={-1}
                                                className={`${styles.menuBarBtns} tinymec_buttons_bg tinymecdark_color`}
                                                aria-disabled="false"
                                                style={{ background: "white", margin: "8px 9px" }}
                                            >
                                                <span className="tox-icon tox-tbtn__icon-wrap">
                                                    <svg width={24} height={24} focusable="false">
                                                        <path
                                                            d="M15 18h4l1-2v4h-6v-3.3l1.4-1a6 6 0 001.8-2.9 6.3 6.3 0 00-.1-4.1 5.8 5.8 0 00-3-3.2c-.6-.3-1.3-.5-2.1-.5a5.1 5.1 0 00-3.9 1.8 6.3 6.3 0 00-1.3 6 6.2 6.2 0 001.8 3l1.4.9V20H4v-4l1 2h4v-.5l-2-1L5.4 15A6.5 6.5 0 014 11c0-1 .2-1.9.6-2.7A7 7 0 016.3 6C7.1 5.4 8 5 9 4.5c1-.3 2-.5 3.1-.5a8.8 8.8 0 015.7 2 7 7 0 011.7 2.3 6 6 0 01.2 4.8c-.2.7-.6 1.3-1 1.9a7.6 7.6 0 01-3.6 2.5v.5z"
                                                            fillRule="evenodd"
                                                        />
                                                    </svg>
                                                </span>
                                            </button>
                                            <button
                                                title="Table"
                                                aria-label="Table"
                                                aria-haspopup="true"
                                                type="button"
                                                tabIndex={-1}
                                                data-alloy-tabstop="true"
                                                unselectable="on"
                                                className={`${styles.menuBarBtns} d-flex justify-content-between tinymec_buttons_bg tinymecdark_color`}
                                                aria-expanded="false"
                                                style={{
                                                    userSelect: "none",
                                                    background: "white",
                                                    margin: "8px 9px",
                                                    padding: "0 5px",
                                                    width: "3rem"
                                                }}
                                            >
                                                <span className="tox-icon tox-tbtn__icon-wrap">
                                                    <svg width={24} height={24} focusable="false">
                                                        <path
                                                            fillRule="nonzero"
                                                            d="M19 4a2 2 0 012 2v12a2 2 0 01-2 2H5a2 2 0 01-2-2V6c0-1.1.9-2 2-2h14zM5 14v4h6v-4H5zm14 0h-6v4h6v-4zm0-6h-6v4h6V8zM5 12h6V8H5v4z"
                                                        />
                                                    </svg>
                                                </span>
                                                <div className="tox-tbtn__select-chevron">
                                                    <svg width={10} height={10} focusable="false">
                                                        <path
                                                            d="M8.7 2.2c.3-.3.8-.3 1 0 .4.4.4.9 0 1.2L5.7 7.8c-.3.3-.9.3-1.2 0L.2 3.4a.8.8 0 010-1.2c.3-.3.8-.3 1.1 0L5 6l3.7-3.8z"
                                                            fillRule="nonzero"
                                                        />
                                                    </svg>
                                                </div>
                                            </button>
                                            <button
                                                aria-label="Emoticons"
                                                title="Emoticons"
                                                type="button"
                                                tabIndex={-1}
                                                className={`${styles.menuBarBtns} tinymec_buttons_bg tinymecdark_color`}
                                                aria-disabled="false"
                                                style={{ background: "white", margin: "8px 9px" }}
                                            >
                                                <span className="tox-icon tox-tbtn__icon-wrap">
                                                    <svg width={24} height={24} focusable="false">
                                                        <path
                                                            d="M9 11c.6 0 1-.4 1-1s-.4-1-1-1a1 1 0 00-1 1c0 .6.4 1 1 1zm6 0c.6 0 1-.4 1-1s-.4-1-1-1a1 1 0 00-1 1c0 .6.4 1 1 1zm-3 5.5c2.1 0 4-1.5 4.4-3.5H7.6c.5 2 2.3 3.5 4.4 3.5zM12 4a8 8 0 100 16 8 8 0 000-16zm0 14.5a6.5 6.5 0 110-13 6.5 6.5 0 010 13z"
                                                            fillRule="nonzero"
                                                        />
                                                    </svg>
                                                </span>
                                            </button>
                                            <button
                                                aria-label="Insert/edit image"
                                                title="Insert/edit image"
                                                type="button"
                                                tabIndex={-1}
                                                className={`${styles.menuBarBtns} tinymec_buttons_bg tinymecdark_color`}
                                                aria-disabled="false"
                                                aria-pressed="false"
                                                style={{ background: "white", margin: "8px 9px" }}
                                            >
                                                <span className="tox-icon tox-tbtn__icon-wrap">
                                                    <svg width={24} height={24} focusable="false">
                                                        <path
                                                            d="M5 15.7l3.3-3.2c.3-.3.7-.3 1 0L12 15l4.1-4c.3-.4.8-.4 1 0l2 1.9V5H5v10.7zM5 18V19h3l2.8-2.9-2-2L5 17.9zm14-3l-2.5-2.4-6.4 6.5H19v-4zM4 3h16c.6 0 1 .4 1 1v16c0 .6-.4 1-1 1H4a1 1 0 01-1-1V4c0-.6.4-1 1-1zm6 8a2 2 0 100-4 2 2 0 000 4z"
                                                            fillRule="nonzero"
                                                        />
                                                    </svg>
                                                </span>
                                            </button>
                                            <button
                                                aria-label="Fullscreen"
                                                title="Fullscreen"
                                                type="button"
                                                tabIndex={-1}
                                                className={`${styles.menuBarBtns} tinymec_buttons_bg tinymecdark_color`}
                                                aria-disabled="false"
                                                aria-pressed="false"
                                                style={{ background: "white", margin: "8px 9px" }}
                                            >
                                                <span className="tox-icon tox-tbtn__icon-wrap">
                                                    <svg width={24} height={24} focusable="false">
                                                        <path
                                                            d="M15.3 10l-1.2-1.3 2.9-3h-2.3a.9.9 0 110-1.7H19c.5 0 .9.4.9.9v4.4a.9.9 0 11-1.8 0V7l-2.9 3zm0 4l3 3v-2.3a.9.9 0 111.7 0V19c0 .5-.4.9-.9.9h-4.4a.9.9 0 110-1.8H17l-3-2.9 1.3-1.2zM10 15.4l-2.9 3h2.3a.9.9 0 110 1.7H5a.9.9 0 01-.9-.9v-4.4a.9.9 0 111.8 0V17l2.9-3 1.2 1.3zM8.7 10L5.7 7v2.3a.9.9 0 01-1.7 0V5c0-.5.4-.9.9-.9h4.4a.9.9 0 010 1.8H7l3 2.9-1.3 1.2z"
                                                            fillRule="nonzero"
                                                        />
                                                    </svg>
                                                </span>
                                            </button>
                                        </div>
                                    </div>
                                </div>

                                <div className={`${styles.tox_sidebar_wrap}`}>
                                    <div className={`${styles.tox_edit_area}`}>
                                        <iframe
                                            id="onlineTeditor_ifr"
                                            allowTransparency="true"
                                            title="Rich Text Area"
                                            className="tox-edit-area__iframe tinymecdark_bg_n"
                                        />
                                    </div>
                                </div>
                            </div>


                            <div className={`${styles.statusBar}`}>
                                <div className={`${styles.statusBarContainer}`}>
                                    <div
                                        role="navigation"
                                        data-alloy-tabstop="true"
                                        className={`${styles.statusBarPath}`}
                                    >
                                        <div
                                            role="button"
                                            data-index={0}
                                            tab-index={-1}
                                            tabIndex={-1}
                                            className="tox-statusbar__path-item"
                                        >
                                            p
                                        </div>
                                    </div>
                                    <button
                                        type="button"
                                        tabIndex={-1}
                                        data-alloy-tabstop="true"
                                        className={`${styles.statusBar_wordcount}`}
                                    >
                                        0 words
                                    </button>
                                </div>

                                <div
                                    title="Resize"
                                    data-alloy-tabstop="true"
                                    tabIndex={-1}
                                    className={`${styles.statusBar_Resize}`}
                                >
                                    <svg width={10} height={10} focusable="false">
                                        <g fillRule="nonzero">
                                            <path d="M8.1 1.1A.5.5 0 119 2l-7 7A.5.5 0 111 8l7-7zM8.1 5.1A.5.5 0 119 6l-3 3A.5.5 0 115 8l3-3z" />
                                        </g>
                                    </svg>
                                </div>
                            </div>
                        </div>

                        <div className="row">
                            <div className={`col-12 text-center mt-5 ${styles.countBtns}`}>
                                <button>Check Plagiarism</button>
                                <button>Check Grammar</button>

                                <button>
                                    Check Paraphrase
                                </button>
                                <button >Download</button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <ToolDesc />
        </>
    )
}
