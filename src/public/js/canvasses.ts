import { CanvassViewerWidget } from "web-widgets";
import { addStyleSheet } from "./utils/addStyle";
import { setNavBar } from "./utils/nav";

document.addEventListener("DOMContentLoaded", () => {
    addStyleSheet()
    setNavBar(1)

    const viewer = document.getElementById("canvass-viewer") as CanvassViewerWidget
    viewer.getCanvasses()
});

