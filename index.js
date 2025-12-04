const fs = require("fs");
const path = require("path");
const { createCanvas } = require("canvas");
const pdfjsLib = require("pdfjs-dist/legacy/build/pdf.js");
const { SVGGraphics } = require("pdfjs-dist/legacy/build/pdf.js");

// Important: set worker
pdfjsLib.GlobalWorkerOptions.workerSrc =
    require("pdfjs-dist/legacy/build/pdf.worker.js");
